# Appointment enquiry backend: setup

```
Browser ──JSON──► /api/appointments (website server) ──HMAC-signed──► Apps Script doPost ──► Google Sheet
```

- Website half: `src/routes/api/appointments.ts` + `src/lib/server/appointment-api.ts`
  (validation shared with the form: `src/lib/appointment-validation.ts`).
- Google half: `apps-script/Code.gs`.

The browser never talks to Google and cannot choose the sheet or the mode.
Until the server variables below are set, the form sends nothing and tells the
visitor that their details have not been sent.

## 1. Spreadsheet

Spreadsheet name, exactly: **Samhitha - Appointment Enquiries**. The script
refuses any other spreadsheet.

Two tabs, `Enquiries` and `Test_Enquiries`. Each has these nine headers in A1:I1,
exactly:

| A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|
| Submission ID | Submitted At (IST) | Status | Full Name | Phone Number | Email | Message | Source Page | Duplicate Of |

## 2. Generate a new secret (Samhitha only)

Generate it on your own computer. Never reuse another project's secret (for
example, Juhul's). Never paste it into chat, email or a ticket, and never commit it.

```
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

The output is 43 characters. You'll paste the same value into Apps Script (step 3)
and Vercel (step 6).

## 3. Apps Script code and Script Properties

1. Open the spreadsheet, then **Extensions › Apps Script**.
2. Replace the contents of `Code.gs` with `apps-script/Code.gs` from this repo, then save.
   This must be a Samhitha-only Apps Script project.
3. Go to **Project Settings › Script Properties** and add these three properties:

| Property | Value |
|---|---|
| `API_MODE` | `TEST` (switch to `PRODUCTION` only at go-live). Missing means `TEST`. |
| `API_SECRET` | The secret from step 2 |
| `SPREADSHEET_ID` | The ID in the sheet URL: `docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit` |

Sheet names are fixed in the code: TEST writes only to `Test_Enquiries`, and
PRODUCTION writes only to `Enquiries`.

## 4. Verify the setup (writes nothing)

1. In the editor, choose **verifyAppointmentApiSetup**, then **Run**.
2. The first time, approve the permissions prompt (Sheets access for your account).
3. The log should show:

```
{"evt":"samhitha_appointment_api_setup_ok","mode":"TEST","target_sheet":"Test_Enquiries","headers":9,"key_id":"xxxxxxxx"}
```

An error means a property, the spreadsheet name or a header needs fixing.
Nothing is written until this check passes.

Optional end-to-end check inside Google: run **runTestModeSelfCheck**. It works
only in TEST mode. It writes **one** synthetic row to `Test_Enquiries` (name
"Synthetic Test Patient"), retries it, and replays it. Expect
`"first":"created"`, `"retry":"replayed"` and `"replay":"replay"`. Delete that
row afterwards if you like.

## 5. Deploy the web app

1. Go to **Deploy › New deployment** and choose type **Web app**.
2. Set the description to `Samhitha appointment API v1`.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**. This is required so the website server
   can call it without a Google login. Requests without a valid HMAC signature are
   rejected before anything is read or written.
5. Click **Deploy**, then copy the **Web app URL** ending in `/exec`. Do not use the
   `/dev` URL.

After later code changes, go to **Manage deployments**, edit the deployment
(pencil icon), and set **Version** to **New version**. This keeps the same
`/exec` URL.

## 6. Vercel environment variables (server-only)

Set these in **Vercel › Project › Settings › Environment Variables**. They are not
`VITE_` variables and never reach the browser.

| Variable | Preview | Production |
|---|---|---|
| `APPS_SCRIPT_URL` | the `/exec` URL | the `/exec` URL |
| `APPS_SCRIPT_API_SECRET` | the secret (mark **Sensitive**) | same |
| `APPOINTMENT_API_MODE` | `TEST` | `TEST` for go-live checks, then `PRODUCTION` |

- `PRODUCTION` is refused unless the deployment is a Vercel **Production**
  deployment.
- If the variable is missing, the mode is `TEST`.
- Variable changes only apply to deployments built **after** the change, so
  redeploy afterwards.

**Checking that the secrets match without revealing them:**
- Apps Script logs `key_id` in step 4.
- If a website submission is rejected for authentication, the Vercel runtime log
  line `upstream_unauthorized` shows the website's `key_id`.

Different key IDs mean different secrets.

## 7. Test on the protected Preview (synthetic data only)

1. Submit the form on the preview with synthetic data, for example name
   `Synthetic Tester`, phone `99999 00001`, no email, message `test`.
2. Expect a green "received (Ref: SAM-…)" message. One row should appear in
   **Test_Enquiries** only, with Status `New` and phone `+919999900001`.
3. Submit the same phone again. The new row should have Status `Duplicate`, with
   Duplicate Of set to the first ID.
4. **Apps Script › Executions** and the Vercel logs should show result codes only
   (`created`, …), never form contents.

## 8. Go live (only after approval)

1. Apps Script: set the Script Property `API_MODE` to `PRODUCTION`.
2. Vercel **Production**: set `APPOINTMENT_API_MODE` to `PRODUCTION`, then redeploy.
3. Make one real-format test with a staff member's own number, then mark or delete
   that row in `Enquiries`.

If only one side is switched, the modes don't match. Every request is then refused
and nothing is written; the form shows "temporarily unavailable … not been sent".

## Protections

| Protection | Details |
|---|---|
| Request authentication | HMAC-SHA256 signature tagged `samhitha-appt-v1`, ±5-minute timestamp window, one-time nonce (replays rejected) |
| Response authentication | Responses are signed, so the website shows success only for a genuine "row written" reply |
| Fail closed | Wrong mode, properties, spreadsheet name or headers mean no write |
| Concurrency | LockService wraps the idempotency check, rate limits, duplicate check and write |
| Idempotency | A retry with the same key returns the original row and never creates a second one |
| Duplicates | Same phone, or the same non-empty email, within 30 days: stored with Status `Duplicate` and `Duplicate Of` set to the original ID |
| Rate limits | 5 per 10 minutes and 20 per 6 hours per client (hashed IP; the IP is never sent); 3 per 6 hours per phone; 60 per 10 minutes overall; plus 8 per 10 minutes per server instance |
| Formula injection | Every cell is written as text, so `=`, `+`, `-` and `@` can't run as formulas |
| Confirmed writes | Success only after the row is written, flushed and read back |
| Logging | Result codes and timings only, never names, phone numbers, emails, messages, IPs or secrets |
