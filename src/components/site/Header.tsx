import { useState } from "react";
import { Menu, X, Phone, Mail, Calendar, Facebook, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/kimaya-logo.jpeg.asset.json";

const links = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blogs", href: "#blogs" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="hidden md:flex items-center justify-between px-6 lg:px-12 py-2 text-sm border-b border-border">
        <div className="flex items-center gap-6 text-muted-foreground">
          <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /> +91-7386429595</span>
          <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /> psclinic.care@example.com</span>
        </div>
        <div className="flex items-center gap-3">
          <a aria-label="Facebook" href="#" className="grid h-7 w-7 place-items-center rounded-full bg-accent text-accent-foreground"><Facebook className="h-3.5 w-3.5" /></a>
          <a aria-label="Instagram" href="#" className="grid h-7 w-7 place-items-center rounded-full bg-accent text-accent-foreground"><Instagram className="h-3.5 w-3.5" /></a>
          <a aria-label="LinkedIn" href="#" className="grid h-7 w-7 place-items-center rounded-full bg-accent text-accent-foreground"><Linkedin className="h-3.5 w-3.5" /></a>
        </div>
      </div>

      {/* Main nav */}
      <div className="relative flex items-center justify-between px-6 lg:px-12 py-4">
        <a href="#home" className="flex items-center gap-2">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground font-black">PS</div>
          <div className="leading-tight">
            <div className="font-black text-primary">PS CLINIC</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Obstetrics & Gynecology</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary transition-colors">{l.label}</a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 rounded-l-full bg-primary text-primary-foreground pl-4 pr-6 py-3 -mr-12">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-accent">
            <Calendar className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-[11px] uppercase tracking-widest opacity-90">Book an Appointment</div>
            <div className="font-bold">+91-7386429595</div>
          </div>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-primary" aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>

        {open && (
          <div className="absolute top-full inset-x-0 z-40 lg:hidden bg-background border-t border-border shadow-lg">
            <nav className="flex flex-col p-4 gap-1">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-muted">{l.label}</a>
              ))}
              <a href="tel:+917386429595" className="mt-2 rounded-full bg-primary text-primary-foreground text-center py-3 font-semibold">Call +91-7386429595</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
