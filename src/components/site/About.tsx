import { MessageCircle } from "lucide-react";
import doctorConsult from "@/assets/about-doctor-2.png.asset.json";
import doctorHero from "@/assets/about-doctor-1.png.asset.json";

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "13K+", label: "Consultations" },
  { value: "9K+", label: "Treatments" },
  { value: "13K+", label: "Women's Health Cases" },
];

export function About() {
  return (
    <section id="about" className="pt-16 lg:pt-24 pb-8 lg:pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
              <div className="text-5xl font-black text-primary">{s.value}</div>
              <div className="mt-2 text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img src={doctorHero.url} alt="Doctor portrait" className="rounded-2xl object-cover w-full h-[480px]" loading="lazy" width={768} height={1024} />
            <img src={doctorConsult.url} alt="Doctor with patient" className="rounded-2xl object-cover w-full h-[480px] mt-10" loading="lazy" width={1024} height={768} />
          </div>
          <div>
            <div className="text-accent uppercase tracking-widest text-sm font-bold">Providing Trusted Gynecology Care in Hyderabad</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-black leading-tight">
              Meet Dr. Samhitha Alukur — Gynecologist in Hyderabad
            </h2>
            <p className="mt-5 text-muted-foreground">
              A highly skilled Consultant Obstetrician and Gynecologist dedicated to comprehensive
              and compassionate care for women. Trained at leading Indian institutions, she brings
              advanced clinical expertise in managing routine gynecological concerns and complete
              pregnancy care.
            </p>
            <p className="mt-4 text-muted-foreground">
              Her focus areas include minimally invasive gynecological procedures, pregnancy care,
              and reproductive health — ensuring safe, effective, and modern treatment for every patient.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#about" className="rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold">About the Doctor</a>
              <a href="https://wa.me/919550001640" className="inline-flex items-center gap-2 rounded-full border border-accent text-accent px-6 py-3 font-semibold">
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
