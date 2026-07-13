import { Baby, HeartPulse, Stethoscope, Sparkles, Flower2, Scissors, Moon, ShieldCheck, Sparkle } from "lucide-react";

const services = [
  { icon: Flower2, title: "Infertility", desc: "Comprehensive evaluation and fertility guidance to support your journey toward successful conception." },
  { icon: Sparkle, title: "Cosmetic Care", desc: "Aesthetic and wellness treatments designed to enhance confidence and feminine health." },
  { icon: Scissors, title: "Laparoscopic", desc: "Advanced minimally invasive procedures with quicker recovery and less discomfort." },
  { icon: Sparkles, title: "PCOS & Hormonal Disorder", desc: "Personalized care plans to manage PCOS, irregular periods and hormonal issues effectively." },
  { icon: Stethoscope, title: "Gynaecological Consultation", desc: "Expert diagnosis and treatment for menstrual issues, infections and hormonal imbalances." },
  { icon: Moon, title: "Menstrual and Menopausal", desc: "Comprehensive care for period issues and a smooth transition through menopause." },
  { icon: ShieldCheck, title: "Preventive Women's Health Check Up", desc: "Regular screenings for early detection and long-term wellness." },
  { icon: Baby, title: "Normal & Caesarean Pregnancy", desc: "Safe and expertly managed deliveries with advanced medical care and comfort." },
];

const marqueeItems = [
  "Advanced Gynecology Care",
  
  "Personalized Women's Care",
  "Modern Laparoscopic Surgery",
  "Safe & Comfortable Delivery",
  "PCOS & Hormonal Specialist",
  "Fertility & Conception Support",
  "Compassionate Patient Care",
];

export function Services() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="max-w-3xl">
          <div className="text-accent uppercase tracking-widest text-sm font-bold">— Our Services</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-black leading-tight">
            Complete Gynecology Solutions for Women in Hyderabad
          </h2>
          <p className="mt-4 text-muted-foreground">
            A complete range of gynecological and obstetric services tailored to every stage of a
            woman's life — from routine checkups to advanced laparoscopic treatments.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <article key={s.title} className="group rounded-2xl bg-card p-8 border border-border hover:border-primary transition-colors shadow-sm hover:shadow-md">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-3xl font-black text-primary/20">{String(i + 1).padStart(2, "0")}.</span>
                </div>
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground text-sm">{s.desc}</p>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-16 bg-primary text-primary-foreground py-6 overflow-hidden">
        <div className="flex marquee-track w-max whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-6 px-6 text-xl font-bold">
              {item} <span className="text-accent">❋</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
