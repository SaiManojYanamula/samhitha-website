import doctorConsult from "@/assets/doctor-consult.jpg";
import newbornCare from "@/assets/newborn-care.jpg";
import doctorHero from "@/assets/doctor-hero.jpg";

const items = [
  { n: "01", img: doctorConsult, title: "Infertility", desc: "Advanced evaluation and personalized treatment plans to support your journey to parenthood." },
  { n: "02", img: doctorHero, title: "Cosmetic care", desc: "Aesthetic gynecology procedures to enhance confidence, comfort and feminine wellness." },
  { n: "03", img: newbornCare, title: "Laparoscopic", desc: "Minimally invasive keyhole surgeries for faster recovery, less pain and smaller scars." },
  { n: "04", img: doctorConsult, title: "PCOS and hormonal disorder", desc: "Specialized diagnosis and management of PCOS, thyroid and hormonal imbalances." },
  { n: "05", img: doctorHero, title: "Gynaecological consultation", desc: "Comprehensive consultations for routine checkups, infections and women’s health concerns." },
  { n: "06", img: newbornCare, title: "Menstrual and menopausal", desc: "Expert care for irregular periods, painful cycles and menopause-related symptoms." },
  { n: "07", img: doctorConsult, title: "Preventive women's health check up", desc: "Regular screenings and wellness exams to detect issues early and stay healthy." },
  { n: "08", img: doctorHero, title: "Normal and caesarean pregnancy", desc: "Complete pregnancy care including safe normal delivery and planned C-section support." },
];

export function WhyChoose() {
  return (
    <section id="why" className="pt-8 lg:pt-10 pb-16 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <div className="text-accent uppercase tracking-widest text-sm font-bold">— Why Choose Us</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-black leading-tight max-w-2xl">
              Why Choose Dr. Samhitha Alukur for Gynecology Care?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              Compassionate, expert care tailored to every stage of a woman's life — from routine wellness to advanced gynecology treatments.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="rounded-2xl bg-primary text-primary-foreground px-6 py-4 text-center">
              <div className="text-3xl font-black">98%</div>
              <div className="text-xs uppercase tracking-widest opacity-90">Patient Satisfaction</div>
            </div>
            <div className="rounded-2xl bg-accent text-accent-foreground px-6 py-4 text-center">
              <div className="text-3xl font-black">100+</div>
              <div className="text-xs uppercase tracking-widest opacity-90">Successful Treatments</div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it) => (
            <article key={it.n} className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm">
              <img src={it.img} alt={it.title} className="h-48 w-full object-cover" loading="lazy" />
              <div className="p-6">
                <div className="text-3xl font-black text-primary/40">{it.n}</div>
                <h3 className="mt-2 font-bold text-lg">{it.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
