import { CalendarCheck, ClipboardList, HeartHandshake, Repeat } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  LIMITS,
  validateAppointment,
  type AppointmentField,
  type AppointmentInput,
} from "@/lib/appointment-validation";

const ENDPOINT = "/api/appointments";
const CLIENT_TIMEOUT_MS = 30_000;
const CONTACT = "call or WhatsApp +91-95500 01640";
const EMPTY: AppointmentInput = { full_name: "", phone: "", email: "", message: "" };
const INPUT_CLASS =
  "rounded-lg border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/30";

type Status = { kind: "success" | "error"; text: string } | null;

function newIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function")
    return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

// What the visitor sees for each server result. Success is shown only after the
// server has confirmed that the row was written to the spreadsheet.
function errorText(code: string): string {
  switch (code) {
    case "invalid":
      return "Please check your details and try again.";
    case "rate_limited":
      return `Too many requests from this device. Please wait a few minutes, or ${CONTACT}.`;
    case "service_unavailable":
    case "busy":
      return `Online appointment requests are temporarily unavailable. Your details have not been sent — please try again later or ${CONTACT}.`;
    case "rejected":
    case "forbidden":
    case "bad_request":
      return `Your request could not be sent. Please try again in a moment, or ${CONTACT}.`;
    default:
      // timeout, network or upstream errors: the outcome is unknown.
      return `We couldn't confirm that your request was received. Your details are still in the form — please try again (you won't be registered twice), or ${CONTACT}.`;
  }
}

function AppointmentForm() {
  const [values, setValues] = useState<AppointmentInput>(EMPTY);
  const [invalid, setInvalid] = useState<Partial<Record<AppointmentField, boolean>>>({});
  const [status, setStatus] = useState<Status>(null);
  const [submitting, setSubmitting] = useState(false);
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  // Same key for retries of the same content, so a retry can never create a second row.
  const idem = useRef<{ key: string; payload: string } | null>(null);
  const fieldRefs = useRef<
    Partial<Record<AppointmentField, HTMLInputElement | HTMLTextAreaElement | null>>
  >({});

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const update = (field: AppointmentField) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (invalid[field]) setInvalid((i) => ({ ...i, [field]: false }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setStatus(null);

    const result = validateAppointment(values);
    if (!result.valid) {
      const fields = Object.keys(result.errors) as AppointmentField[];
      setInvalid(Object.fromEntries(fields.map((f) => [f, true])));
      setStatus({ kind: "error", text: result.errors[fields[0]] as string });
      fieldRefs.current[fields[0]]?.focus();
      return;
    }
    setInvalid({});

    const payload = JSON.stringify(values);
    if (!idem.current || idem.current.payload !== payload)
      idem.current = { key: newIdempotencyKey(), payload };

    setSubmitting(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        credentials: "same-origin",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idem.current.key,
          "X-Form-Hp": honeypot.current?.value ?? "",
          "X-Form-Elapsed": String(Date.now() - startedAt.current),
        },
        body: payload,
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: true; submission_id: string }
        | { ok: false; error: string; fields?: AppointmentField[] }
        | null;
      if (res.ok && data && data.ok === true) {
        setValues(EMPTY);
        idem.current = null;
        setStatus({
          kind: "success",
          text: `Thank you! Your appointment request has been received (Ref: ${data.submission_id}). Our team will contact you to confirm a time.`,
        });
        return;
      }
      const code = data && data.ok === false ? data.error : "upstream_error";
      if (data && data.ok === false && data.fields?.length) {
        setInvalid(Object.fromEntries(data.fields.map((f) => [f, true])));
      }
      setStatus({ kind: "error", text: errorText(code) });
    } catch {
      setStatus({ kind: "error", text: errorText("timeout") });
    } finally {
      clearTimeout(timer);
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl bg-card p-8 shadow-lg border border-border space-y-4"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <input
          required
          name="full_name"
          autoComplete="name"
          maxLength={LIMITS.nameMax}
          placeholder="Name"
          aria-label="Name"
          aria-invalid={invalid.full_name || undefined}
          value={values.full_name}
          onChange={update("full_name")}
          ref={(el) => {
            fieldRefs.current.full_name = el;
          }}
          className={INPUT_CLASS}
        />
        <input
          required
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={20}
          placeholder="Phone No."
          aria-label="Phone number"
          aria-invalid={invalid.phone || undefined}
          value={values.phone}
          onChange={update("phone")}
          ref={(el) => {
            fieldRefs.current.phone = el;
          }}
          className={INPUT_CLASS}
        />
      </div>
      <input
        type="email"
        name="email"
        autoComplete="email"
        maxLength={LIMITS.emailMax}
        placeholder="Email"
        aria-label="Email (optional)"
        aria-invalid={invalid.email || undefined}
        value={values.email}
        onChange={update("email")}
        ref={(el) => {
          fieldRefs.current.email = el;
        }}
        className={`w-full ${INPUT_CLASS}`}
      />
      <textarea
        rows={5}
        name="message"
        maxLength={LIMITS.messageMax}
        placeholder="Message"
        aria-label="Message (optional)"
        aria-invalid={invalid.message || undefined}
        value={values.message}
        onChange={update("message")}
        ref={(el) => {
          fieldRefs.current.message = el;
        }}
        className={`w-full ${INPUT_CLASS}`}
      />
      {/* Honeypot: invisible to people, left empty by them; bots tend to fill it. */}
      <input
        ref={honeypot}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        defaultValue=""
        style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
      />
      {/* Button stays the form's last child so the existing spacing is unchanged. */}
      <div>
        <button
          disabled={submitting}
          aria-busy={submitting}
          className="w-full rounded-full bg-primary text-primary-foreground py-3 font-semibold hover:opacity-95 disabled:opacity-70"
        >
          {submitting ? "Sending…" : "Send"}
        </button>
        <p
          role="status"
          aria-live="polite"
          className={
            status
              ? `mt-4 text-sm ${status.kind === "success" ? "text-emerald-800" : "text-red-700"}`
              : "sr-only"
          }
        >
          {status?.text ?? ""}
        </p>
      </div>
    </form>
  );
}

const steps = [
  { icon: CalendarCheck, title: "1. Book Consultation", desc: "Schedule your visit with Dr. Samhitha Alukur for expert gyne care." },
  { icon: ClipboardList, title: "2. Doctor Evaluation", desc: "Comprehensive checkup for accurate diagnosis and understanding of your concern." },
  { icon: HeartHandshake, title: "3. Personalized Treatment", desc: "Customized care plan for pregnancy, gyne issues, or fertility needs." },
  { icon: Repeat, title: "4. Follow-Up Care", desc: "Regular follow-ups and guidance for a safe and healthy recovery journey." },
];

export function Appointment() {
  return (
    <section id="appointment" className="py-16 lg:py-24 bg-surface-alt">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="text-accent uppercase tracking-widest text-sm font-bold">— Fill The Form</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-black">Make an Appointment</h2>
          <div className="mt-8 space-y-5">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <AppointmentForm />
      </div>
    </section>
  );
}
