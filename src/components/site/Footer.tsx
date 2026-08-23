import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/kimaya-logo-clean.png.asset.json";

export function Footer() {
  return (
  <footer id="contact" className="bg-foreground text-background/90">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16 grid md:grid-cols-3 gap-10 lg:gap-16 text-left md:text-left">
        <div className="flex flex-col items-start">
          <img src={logo.url} alt="Kimaya Gynec and Fertility Center" className="h-14 w-auto" />
          <p className="mt-4 text-sm opacity-80 max-w-xs">
            Compassionate, expert gynecology and pregnancy care in Hyderabad — from routine
            checkups to advanced laparoscopic treatments.
          </p>
          <div className="mt-5 flex gap-3 justify-start">
            <a href="#" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-foreground hover:brightness-95 transition"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-foreground hover:brightness-95 transition"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-foreground hover:brightness-95 transition"><Linkedin className="h-4 w-4" /></a>
          </div>
        </div>

        <div className="flex flex-col items-start">
          <h3 className="font-bold text-lg text-background">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {["Home", "About Us", "Gallery", "Testimonials", "Blogs", "Contact"].map((l) => (
              <li key={l}><a href={`#${l.toLowerCase().replace(/\s+/g, "")}`} className="hover:text-primary">{l}</a></li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start">
          <h3 className="font-bold text-lg text-background">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3 justify-start text-left"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> 102, Prajana Elite, Anjaneya Nagar Main Rd, Anjaneya Nagar, Moosapet, Kukatpally, Hyderabad, Telangana 500018</li>
            <li className="flex gap-3 justify-start text-left"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /> +91-95500 01640</li>
            <li className="flex gap-3 justify-start text-left"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" /> kimayagynecfertility@gmail.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10 py-5 px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs opacity-70">
        <span>© {new Date().getFullYear()} Kimaya Gynec and Fertility Centre. All rights reserved.</span>
        <span className="opacity-80">Made by NarrativeX</span>
      </div>
    </footer>
  );
}
