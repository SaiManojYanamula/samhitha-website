import { CalendarCheck, ClipboardList, HeartHandshake, Repeat } from "lucide-react";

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

        <form
          // Online submissions are not connected yet: nothing is sent or stored.
          // Tell the visitor honestly and point them to the existing phone/WhatsApp
          // booking channel until a hospital-owned form integration is configured.
          onSubmit={(e) => { e.preventDefault(); alert("Online booking is not available yet — your details have not been sent. Please call or WhatsApp +91-95500 01640 to book an appointment."); }}
          className="rounded-2xl bg-card p-8 shadow-lg border border-border space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="Name" className="rounded-lg border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/30" />
            <input required placeholder="Phone No." className="rounded-lg border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <input type="email" placeholder="Email" className="w-full rounded-lg border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/30" />
          <textarea rows={5} placeholder="Message" className="w-full rounded-lg border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/30" />
          <button className="w-full rounded-full bg-primary text-primary-foreground py-3 font-semibold hover:opacity-95">Send</button>
        </form>
      </div>
    </section>
  );
}
