import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

const faqs = [
  { q: "1. When should I visit a gynecologist?", a: "Visit if you have irregular periods, pain, pregnancy concerns, or for routine health checkups." },
  { q: "2. What treatments are available for PCOS?", a: "Treatment includes lifestyle guidance, medications, and personalized care plans." },
  { q: "3. Is laparoscopic surgery safe?", a: "Yes, it is minimally invasive and safe with faster recovery and less pain." },
  { q: "4. Do you provide fertility treatments?", a: "Fertility evaluation and counseling are provided to help improve chances of conception." },
  { q: "5. How often should I go for a gynecological checkup?", a: "It is recommended to visit at least once a year for preventive care." },
  { q: "6. What services are included in pregnancy care?", a: "Regular checkups, scans, diet guidance, and monitoring for a healthy delivery." },
  { q: "7. How can I book an appointment?", a: "Book through the website form, phone call, or WhatsApp for quick scheduling." },
];

export function Faqs() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faqs" className="py-16 lg:py-24 bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 grid lg:grid-cols-[1fr_1.4fr] gap-12">
        <div>
          <div className="text-accent uppercase tracking-widest text-sm font-bold">FAQs</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-black">Frequently Asked Questions</h2>
          <p className="mt-4 text-muted-foreground">
            Answers to common queries about gynecological care, pregnancy, and treatments.
          </p>
          <a href="https://wa.me/919550001640" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold">
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const active = open === i;
            return (
              <div key={i} className="rounded-xl bg-card border border-border overflow-hidden">
                <button onClick={() => setOpen(active ? null : i)} className="w-full flex items-center justify-between text-left px-6 py-4 font-semibold">
                  <span>{f.q}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground shrink-0">
                    {active ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {active && <div className="px-6 pb-5 text-muted-foreground">{f.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
