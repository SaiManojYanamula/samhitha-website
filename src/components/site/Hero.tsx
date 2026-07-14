import { ArrowRight, PhoneCall, Stethoscope } from "lucide-react";
import doctorHero from "@/assets/hero-doctor.png.asset.json";
import newbornCare from "@/assets/hero-newborn.png.asset.json";

export function Hero() {
  return (
    <section id="home" className="bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-12 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-primary px-4 py-2 text-sm font-semibold uppercase tracking-widest text-primary-foreground shadow-sm">
            <Stethoscope className="h-4 w-4" /> Gynecologist Specialist in Hyderabad
          </div>
          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-foreground">
            Expert Gynecological & Pregnancy Care You Can Trust
          </h1>
          <p className="mt-6 text-muted-foreground text-lg max-w-xl">
            Trusted gynecology care in Hyderabad with advanced treatment for pregnancy,
            fertility, and women's health. Personalized, compassionate care using modern
            techniques for your comfort and well-being.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a href="#appointment" className="group inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground pl-2 pr-6 py-2 font-semibold shadow-lg shadow-primary/20 hover:opacity-95">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent">
                <ArrowRight className="h-5 w-5" />
              </span>
              Make An Appointment
            </a>
            <a href="tel:+919550001640" className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground">
                <PhoneCall className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-primary font-bold">Call Now</span>
                <span className="text-muted-foreground text-sm">+91-95500 01640</span>
              </span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative rounded-2xl overflow-hidden bg-card shadow-md">
            <img src={doctorHero.url} alt="Dr. Samhitha Alukur" className="w-full h-[420px] object-cover" width={768} height={1024} />
            <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-background/90 backdrop-blur px-4 py-2 text-center font-bold text-accent tracking-wide">
              DR. SAMHITHA ALUKUR
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <a href="#contact" className="rounded-2xl bg-card p-6 shadow-md flex items-center justify-between">
              <span className="font-bold text-lg leading-tight">Accurate<br/>Diagnosis</span>
              <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-primary text-primary">
                <ArrowRight className="h-5 w-5" />
              </span>
            </a>
            <div className="rounded-2xl overflow-hidden bg-card shadow-md flex-1">
              <img src={newbornCare.url} alt="Newborn care" className="w-full h-full object-cover" loading="lazy" width={768} height={1024} />
            </div>
          </div>
        </div>
      </div>

      {/* Feature strip */}
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 py-8 grid md:grid-cols-3 gap-6">
          {[
            { color: "bg-primary", text: "text-primary-foreground", title: "Advanced Expertise", desc: "Highly qualified specialist with modern laparoscopic training and techniques.", accent: "text-foreground" },
            { color: "bg-accent", text: "text-accent-foreground", title: "Personalized Care", desc: "Every patient receives customized treatment with compassion and attention.", accent: "text-accent-foreground" },
            { color: "bg-primary", text: "text-primary-foreground", title: "Comprehensive Women's Health", desc: "Complete care from adolescence to pregnancy and beyond, all in one place.", accent: "text-foreground" },
          ].map((f, i) => (
            <div key={i} className="flex gap-4 items-start p-5 rounded-2xl bg-background">
              <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl ${f.color} ${f.text}`}>
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h3 className={`font-bold text-lg ${f.accent}`}>{f.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
