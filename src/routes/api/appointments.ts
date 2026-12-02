import { createFileRoute } from "@tanstack/react-router";
import { createAppointmentHandler } from "@/lib/server/appointment-api";

// Same-origin appointment enquiry API. Server-only: TanStack Start removes
// `server.handlers` from the client bundle. Only POST is accepted; every other
// method gets 405 from the shared handler.
let handler: ReturnType<typeof createAppointmentHandler> | undefined;
const handle = (request: Request) => (handler ??= createAppointmentHandler())(request);

export const Route = createFileRoute("/api/appointments")({
  server: {
    handlers: {
      POST: ({ request }) => handle(request),
      ANY: ({ request }) => handle(request),
    },
  },
});
