// Server-side appointment enquiry handler (used by src/routes/api/appointments.ts).
// It lives under a `server/` directory, so TanStack Start import protection keeps
// it out of the browser bundle.
//
// Browser ──(same-origin JSON)──► /api/appointments ──(HMAC-signed)──► Apps Script doPost ──► Google Sheet
//
// - Secrets live only in server environment variables (never VITE_*) and in
//   Apps Script Script Properties.
// - The browser cannot choose the sheet or the mode: unknown keys are rejected,
//   the mode comes from APPOINTMENT_API_MODE (default TEST; PRODUCTION is refused
//   outside a Vercel Production deployment) and Apps Script picks the sheet from
//   its own properties.
// - Success (200 {ok:true}) is returned only after Apps Script returns a validly
//   signed "row written" response.
// - Logs contain result codes and timings only: no names, phone numbers, emails,
//   messages, IP addresses or secrets.

import crypto from "node:crypto";
import { APPOINTMENT_FIELDS, validateAppointment } from "../appointment-validation.ts";

export type Mode = "TEST" | "PRODUCTION";
type Env = Record<string, string | undefined>;
type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;
type Logger = { info: (msg: string) => void };

// Domain-separated protocol tag: a signature made for any other project
// (e.g. another website's backend) can never verify here, even with the same key.
const PROTOCOL = "samhitha-appt-v1";
const MAX_BODY_BYTES = 8 * 1024;
const MAX_UPSTREAM_BYTES = 64 * 1024;
const UPSTREAM_TIMEOUT_MS = 25_000;
const MAX_SKEW_MS = 5 * 60 * 1000;
const MIN_FILL_MS = 2500;
const SOURCE_PAGES = new Map([["/", "/"]]);
// Per-instance first-line rate limit (the persistent limits live in Apps Script).
const LOCAL_LIMIT = { windowMs: 10 * 60 * 1000, max: 8 };
// Apps Script web app /exec URL (consumer or Google Workspace form).
const APPS_SCRIPT_URL =
  /^https:\/\/script\.google\.com\/(?:a\/macros\/[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+|macros)\/s\/[A-Za-z0-9_-]{20,}\/exec$/;
const REDIRECT_HOST = "script.googleusercontent.com";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

// ── Helpers ──────────────────────────────────────────────────────────────────
const hmac = (secret: string, msg: string) =>
  crypto.createHmac("sha256", secret).update(msg, "utf8").digest("hex");
const sha256 = (msg: string) => crypto.createHash("sha256").update(msg, "utf8").digest("hex");
/** Non-secret key ID (identical to the Apps Script keyId()); safe to log. */
export const secretKeyId = (secret: string) => hmac(secret, `kid|${PROTOCOL}`).slice(0, 8);

function safeEqualHex(a: unknown, b: unknown): boolean {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
}
function base32(buf: Buffer, len: number): string {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5 && out.length < len) {
      out += B32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  return out;
}
function json(status: number, body: unknown, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}
const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  v !== null &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  Object.getPrototypeOf(v) === Object.prototype;

// ── Configuration (fails closed; mode defaults to TEST) ─────────────────────
export type ServerConfig = { url: string; secret: string; mode: Mode } | { error: string };

export function loadServerConfig(env: Env): ServerConfig {
  const url = String(env.APPS_SCRIPT_URL || "").trim();
  const secret = String(env.APPS_SCRIPT_API_SECRET || "").trim();
  const rawMode = String(env.APPOINTMENT_API_MODE || "")
    .trim()
    .toUpperCase();
  const mode = rawMode === "" ? "TEST" : rawMode; // safe default
  if (!url && !secret) return { error: "config_not_configured" };
  if (!APPS_SCRIPT_URL.test(url)) return { error: "config_url" };
  if (secret.length < 32) return { error: "config_secret" };
  if (mode !== "TEST" && mode !== "PRODUCTION") return { error: "config_mode" };
  // Only a Vercel Production deployment may write to the production sheet.
  if (mode === "PRODUCTION" && env.VERCEL_ENV !== "production")
    return { error: "config_production_outside_vercel_production" };
  return { url, secret, mode };
}

// ── Request checks ───────────────────────────────────────────────────────────
function requestHosts(request: Request): Set<string> {
  const hosts = new Set<string>([new URL(request.url).host.toLowerCase()]);
  const fwd = request.headers.get("x-forwarded-host");
  if (fwd) hosts.add(fwd.split(",")[0].trim().toLowerCase());
  return hosts;
}
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  let o: URL;
  try {
    o = new URL(origin);
  } catch {
    return false;
  }
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  const local = o.hostname === "localhost" || o.hostname === "127.0.0.1";
  return requestHosts(request).has(o.host.toLowerCase()) && (o.protocol === "https:" || local);
}
function sourcePage(request: Request): string {
  const ref = request.headers.get("referer");
  if (!ref) return "unknown";
  try {
    const u = new URL(ref);
    if (!requestHosts(request).has(u.host.toLowerCase())) return "unknown";
    return SOURCE_PAGES.get(u.pathname) || "unknown"; // path only, never the query string
  } catch {
    return "unknown";
  }
}
function clientIp(request: Request): string {
  // On Vercel these are set by the platform edge (client-supplied values are overwritten).
  return (
    request.headers.get("x-real-ip") ||
    (request.headers.get("x-forwarded-for") || "").split(",")[0] ||
    "unknown"
  ).trim();
}
function checkShape(body: unknown): string | null {
  if (!isPlainObject(body)) return "not_object";
  const keys = Object.keys(body);
  if (
    keys.length !== APPOINTMENT_FIELDS.length ||
    !APPOINTMENT_FIELDS.every((k) => Object.prototype.hasOwnProperty.call(body, k))
  )
    return "unexpected_fields";
  for (const k of APPOINTMENT_FIELDS) if (typeof body[k] !== "string") return "type";
  return null;
}

// ── Apps Script call (manual redirect handling, timeout, size limit) ─────────
async function readLimited(res: Response): Promise<string> {
  const len = Number(res.headers.get("content-length") || 0);
  if (len > MAX_UPSTREAM_BYTES) throw new Error("upstream_too_large");
  const text = await res.text();
  if (Buffer.byteLength(text, "utf8") > MAX_UPSTREAM_BYTES) throw new Error("upstream_too_large");
  return text;
}
async function callAppsScript(
  url: string,
  envelope: unknown,
  fetchImpl: FetchLike,
  timeoutMs: number,
): Promise<unknown> {
  const signal = AbortSignal.timeout(timeoutMs);
  let res = await fetchImpl(url, {
    method: "POST",
    redirect: "manual",
    signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(envelope),
  });
  // Apps Script answers a POST with a 302 to script.googleusercontent.com, where
  // the result is read with GET. Only that host is followed.
  if ([301, 302, 303, 307, 308].includes(res.status)) {
    let next: URL;
    try {
      next = new URL(res.headers.get("location") || "");
    } catch {
      throw new Error("upstream_bad_redirect");
    }
    if (next.protocol !== "https:" || next.hostname !== REDIRECT_HOST)
      throw new Error("upstream_bad_redirect");
    res = await fetchImpl(next.href, { method: "GET", redirect: "manual", signal });
  }
  if (res.status !== 200) throw new Error("upstream_status");
  const text = await readLimited(res);
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("upstream_not_json");
  }
}

type Upstream = {
  v: number;
  ok: boolean;
  code: string;
  submission_id: string;
  duplicate: boolean;
  replayed: boolean;
  mode: string;
  nonce: string;
  ts: number;
  sig?: string;
};
function verifyUpstream(
  cfg: { secret: string; mode: Mode },
  data: unknown,
  nonce: string,
): string | null {
  if (!isPlainObject(data) || data.v !== 1) return "upstream_shape";
  const d = data as unknown as Upstream;
  if (d.ok === false && d.code === "unauthorized") return "upstream_unauthorized";
  if (d.ok === false && d.code === "server_config" && !d.sig) return "upstream_config";
  if (typeof d.sig !== "string" || d.nonce !== nonce || typeof d.ts !== "number")
    return "upstream_unsigned";
  const expected = hmac(
    cfg.secret,
    [
      PROTOCOL,
      "resp",
      d.nonce,
      d.ok,
      d.code,
      d.submission_id,
      d.duplicate,
      d.replayed,
      d.mode,
      d.ts,
    ].join("|"),
  );
  if (!safeEqualHex(expected, d.sig)) return "upstream_bad_signature";
  if (Math.abs(Date.now() - d.ts) > MAX_SKEW_MS) return "upstream_stale";
  if (d.mode !== cfg.mode) return "upstream_mode";
  return null;
}

// What the browser is told for each Apps Script result code.
const UPSTREAM_ERRORS: Record<string, [number, string]> = {
  invalid: [400, "invalid"],
  rate_limited: [429, "rate_limited"],
  idempotency_conflict: [409, "idempotency_conflict"],
  busy: [503, "busy"],
  mode_mismatch: [503, "service_unavailable"],
  server_config: [503, "service_unavailable"],
  replay: [502, "upstream_error"],
  write_unconfirmed: [502, "upstream_error"],
  server_error: [502, "upstream_error"],
};

// ── Handler ──────────────────────────────────────────────────────────────────
export function createAppointmentHandler({
  env = process.env as Env,
  fetchImpl = fetch as FetchLike,
  logger = console as Logger,
  now = () => Date.now(),
  upstreamTimeoutMs = UPSTREAM_TIMEOUT_MS,
}: {
  env?: Env;
  fetchImpl?: FetchLike;
  logger?: Logger;
  now?: () => number;
  upstreamTimeoutMs?: number;
} = {}) {
  const localHits = new Map<string, { start: number; count: number }>();

  function localRateLimited(client: string, t: number): boolean {
    if (localHits.size > 5000) localHits.clear(); // bounded memory
    const e = localHits.get(client);
    if (!e || t - e.start > LOCAL_LIMIT.windowMs) {
      localHits.set(client, { start: t, count: 1 });
      return false;
    }
    e.count += 1;
    return e.count > LOCAL_LIMIT.max;
  }

  return async function handle(request: Request): Promise<Response> {
    const startedAt = Date.now();
    const done = (
      status: number,
      body: unknown,
      result: string,
      extraHeaders?: Record<string, string>,
      logExtra?: Record<string, unknown>,
    ) => {
      logger.info(
        JSON.stringify({
          evt: "appointment_submit",
          result,
          status,
          ms: Date.now() - startedAt,
          ...logExtra,
        }),
      );
      return json(status, body, extraHeaders);
    };

    try {
      if (request.method !== "POST")
        return done(405, { ok: false, error: "method_not_allowed" }, "method", { Allow: "POST" });
      if (!sameOrigin(request)) return done(403, { ok: false, error: "forbidden" }, "cross_origin");
      if (!/^application\/json(\s*;|$)/i.test(request.headers.get("content-type") || ""))
        return done(415, { ok: false, error: "unsupported_media_type" }, "content_type");

      const cfg = loadServerConfig(env);
      if ("error" in cfg) return done(503, { ok: false, error: "service_unavailable" }, cfg.error);

      if (Number(request.headers.get("content-length") || 0) > MAX_BODY_BYTES)
        return done(413, { ok: false, error: "too_large" }, "too_large");
      const raw = await request.text();
      if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES)
        return done(413, { ok: false, error: "too_large" }, "too_large");

      // Spam signals from the form: hidden honeypot must be empty, and the form
      // must have been open for a human-plausible time.
      const hp = request.headers.get("x-form-hp");
      const elapsed = Number(request.headers.get("x-form-elapsed"));
      if (hp === null || hp !== "" || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS)
        return done(400, { ok: false, error: "rejected" }, "spam_signal");

      const idemKey = request.headers.get("idempotency-key") || "";
      if (!UUID.test(idemKey))
        return done(400, { ok: false, error: "bad_request" }, "idempotency_key");

      let body: unknown;
      try {
        body = JSON.parse(raw);
      } catch {
        return done(400, { ok: false, error: "bad_request" }, "bad_json");
      }
      const shape = checkShape(body);
      if (shape) return done(400, { ok: false, error: "invalid" }, "shape_" + shape);

      const result = validateAppointment(body as Record<string, string>);
      if (!result.valid)
        return done(
          400,
          { ok: false, error: "invalid", fields: Object.keys(result.errors) },
          "validation",
        );

      const client = hmac(cfg.secret, "client|" + clientIp(request)).slice(0, 32);
      if (localRateLimited(client, now()))
        return done(429, { ok: false, error: "rate_limited" }, "local_rate_limited", {
          "Retry-After": "600",
        });

      const enquiry = { ...result.payload, source_page: sourcePage(request) };
      const enquiryJson = JSON.stringify(enquiry);
      const submissionId =
        "SAM-" +
        base32(
          crypto
            .createHmac("sha256", cfg.secret)
            .update("idem|" + idemKey.toLowerCase())
            .digest(),
          16,
        );
      const nonce = crypto.randomBytes(16).toString("hex");
      const ts = now();
      const sig = hmac(
        cfg.secret,
        [PROTOCOL, "req", ts, nonce, cfg.mode, submissionId, client, sha256(enquiryJson)].join("|"),
      );
      const envelope = {
        v: 1,
        ts,
        nonce,
        mode: cfg.mode,
        submission_id: submissionId,
        client,
        enquiry_json: enquiryJson,
        sig,
      };

      let data: unknown;
      try {
        data = await callAppsScript(cfg.url, envelope, fetchImpl, upstreamTimeoutMs);
      } catch (err) {
        const e = err as Error;
        const timedOut = e && (e.name === "TimeoutError" || e.name === "AbortError");
        // Outcome unknown: the browser keeps the same Idempotency-Key, so a retry
        // can never create a second row.
        return done(
          timedOut ? 504 : 502,
          { ok: false, error: timedOut ? "timeout" : "upstream_error" },
          timedOut
            ? "upstream_timeout"
            : e && /^upstream_/.test(e.message)
              ? e.message
              : "upstream_network",
        );
      }

      const bad = verifyUpstream(cfg, data, nonce);
      if (bad) {
        const unavailable =
          bad === "upstream_unauthorized" || bad === "upstream_config" || bad === "upstream_mode";
        return done(
          unavailable ? 503 : 502,
          { ok: false, error: unavailable ? "service_unavailable" : "upstream_error" },
          bad,
          undefined,
          bad === "upstream_unauthorized" ? { key_id: secretKeyId(cfg.secret) } : undefined,
        );
      }

      const d = data as Upstream;
      if (
        d.ok === true &&
        (d.code === "created" || d.code === "replayed") &&
        d.submission_id === submissionId
      ) {
        return done(
          200,
          { ok: true, submission_id: submissionId, test: d.mode === "TEST" },
          d.code + (d.duplicate ? "_duplicate" : ""),
          undefined,
          { mode: d.mode },
        );
      }
      const [status, error] = UPSTREAM_ERRORS[d.code] || [502, "upstream_error"];
      return done(
        status,
        { ok: false, error },
        "upstream_" + d.code,
        status === 429 ? { "Retry-After": "600" } : undefined,
      );
    } catch {
      // Never echo or log the request contents.
      return done(500, { ok: false, error: "server_error" }, "unhandled");
    }
  };
}
