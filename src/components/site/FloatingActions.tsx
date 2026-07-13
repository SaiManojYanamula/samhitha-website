import { MessageCircle, Phone } from "lucide-react";

export function FloatingActions() {
  return (
    <div className="fixed left-4 bottom-4 z-50 flex flex-col gap-3">
      <a href="tel:+919550001640" aria-label="Call" className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-105 transition">
        <Phone className="h-5 w-5" />
      </a>
      <a href="https://wa.me/919550001640" aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg hover:scale-105 transition">
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
