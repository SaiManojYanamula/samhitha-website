import { Users, FlaskConical, CalendarCheck, Heart, Baby, HeartHandshake } from "lucide-react";
import doctorImg from "@/assets/about-doctor-1.png.asset.json";

const services = [
  { icon: Users, label: "Fertility Evaluation" },
  { icon: FlaskConical, label: "Hormonal Assessment" },
  { icon: CalendarCheck, label: "Ovulation Monitoring" },
  { icon: Heart, label: "Treatment for PCOS / PCOD" },
  { icon: Baby, label: "IUI / IVF Consultation" },
  { icon: HeartHandshake, label: "Emotional Support" },
];

export function InfertilityCare() {
  return (
    <section id="infertility" className="py-16 lg:py-24 bg-surface/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="text-accent uppercase tracking-widest text-sm font-bold">— Specialized Care</div>
            <h2 className="mt-4 text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground">
              Infertility Care
            </h2>
            <div className="mt-3 h-px w-24 bg-accent/40" />
            <p className="mt-5 text-muted-foreground max-w-lg">
              Advanced fertility evaluations and personalized treatments to help you on your journey to parenthood.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {services.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-4 rounded-2xl bg-card border border-border p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary/70 flex items-center justify-center text-accent">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="font-semibold text-sm text-foreground">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden border border-border shadow-lg bg-card">
              <img
                src={doctorImg.url}
                alt="Dr. Samhitha Alukur discussing fertility care"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden lg:block rounded-2xl bg-card border border-border shadow-lg p-5 max-w-xs">
              <div className="text-accent uppercase tracking-widest text-xs font-bold">Understanding Infertility</div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Ovulation Disorders</li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Blocked Fallopian Tubes</li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Hormonal Imbalances</li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Low Sperm Count</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
