import doctorConsult from "@/assets/doctor-consult.jpg";
import newbornCare from "@/assets/newborn-care.jpg";
import doctorHero from "@/assets/doctor-hero.jpg";

const items = [
  { n: "01", img: doctorConsult, title: "AIIMS-Trained Expertise", desc: "Highly qualified specialist with strong clinical training and experience in advanced care." },
  { n: "02", img: doctorHero, title: "Advanced Laparoscopic Care", desc: "Minimally invasive treatments ensuring less pain, faster recovery and better outcomes." },
  { n: "03", img: doctorConsult, title: "Patient-First Approach", desc: "Compassionate care with clear guidance, comfort and complete support at every step." },
];

export function WhyChoose() {
  return (
    <section id="why" className="py-16 lg:py-24">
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
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                "Infertility",
                "Cosmetic care",
                "Laparoscopic",
                "PCOS and hormonal disorder",
                "Gynaecological consultation",
                "Menstrual and menopausal",
                "Preventive women's health check up",
                "Normal and caesarean pregnancy",
              ].map((item, index) => (
                <div
                  key={item}
                  className="rounded-xl bg-primary/10 border border-primary/20 px-3 py-2 text-sm font-semibold text-foreground text-center"
                >
                  {index + 1}. {item}
                </div>
              ))}
            </div>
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
