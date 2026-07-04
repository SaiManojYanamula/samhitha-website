import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/kimaya-logo.jpeg.asset.json";

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background/90">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground font-black">PS</div>
            <div>
              <div className="font-black">PS CLINIC</div>
              <div className="text-[10px] uppercase tracking-widest opacity-70">Obstetrics & Gynecology</div>
            </div>
          </div>
          <p className="mt-4 text-sm opacity-80">
            Compassionate, expert gynecology and pregnancy care in Hyderabad — from routine
            checkups to advanced laparoscopic treatments.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-primary"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-primary"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full bg-primary"><Linkedin className="h-4 w-4" /></a>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg text-background">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {["Home", "About Us", "Our Services", "Gallery", "Testimonials", "Blogs", "Contact"].map((l) => (
              <li key={l}><a href={`#${l.toLowerCase().replace(/\s+/g, "")}`} className="hover:text-primary">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg text-background">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {["Pregnancy Care", "High-Risk Pregnancy", "Laparoscopic Surgery", "PCOS Treatment", "Fertility Counseling", "Menopause Care"].map((l) => (
              <li key={l}><a href="#services" className="hover:text-primary">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg text-background">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> Hyderabad, Telangana, India</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /> +91-7386429595</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" /> psclinic.care@example.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10 py-5 text-center text-xs opacity-70">
        © {new Date().getFullYear()} PS Clinic. All rights reserved.
      </div>
    </footer>
  );
}
