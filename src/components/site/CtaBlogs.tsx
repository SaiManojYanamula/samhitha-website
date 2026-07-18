import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import blogPcos from "@/assets/blog-pcos.jpg.asset.json";
import blogGynecologist from "@/assets/blog-gynecologist.jpg.asset.json";

const posts = [
  { img: blogPcos.url, title: "Understanding PCOS: Symptoms, Causes, and Treatment Options", date: "April 3, 2026", excerpt: "PCOS is a common hormonal condition. Learn about symptoms, causes and effective treatment options." },
  { img: blogGynecologist.url, title: "When to Visit a Gynecologist: Signs You Shouldn't Ignore", date: "April 3, 2026", excerpt: "Understand the key signs that indicate it's time to consult a specialist." },
];

export function CtaBlogs() {
  return (
    <>
      <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 lg:px-12 text-center">
          <div className="text-accent-foreground/90 uppercase tracking-widest text-sm font-bold">— Book Your Appointment Now!</div>
          <h2 className="mt-3 text-3xl md:text-5xl font-black leading-tight max-w-3xl mx-auto">
            Get Expert Gynecology Care in Hyderabad – Book Now!
          </h2>
          <p className="mt-4 opacity-90 max-w-2xl mx-auto">
            Schedule your consultation for expert gynecology and pregnancy care. Receive
            personalized, compassionate treatment designed for your comfort and well-being.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#appointment" className="inline-flex items-center gap-3 rounded-full bg-accent text-accent-foreground pl-2 pr-6 py-2 font-semibold">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground text-primary">
                <ArrowRight className="h-5 w-5" />
              </span>
              Make an Appointment
            </a>
            <a href="tel:+919550001640" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold">
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a href="https://wa.me/919550001640" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="blogs" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="max-w-3xl">
            <div className="text-accent uppercase tracking-widest text-sm font-bold">— Blogs</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-black">Latest Insights on Pregnancy and Gynecology Care!</h2>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {posts.map((p) => (
              <article key={p.title} className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm group">
                <div className="aspect-[16/9] overflow-hidden bg-secondary/40">
                  <img src={p.img} alt={p.title} className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6">
                  <div className="text-xs text-accent uppercase tracking-widest">{p.date}</div>
                  <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                  <a href="#" className="mt-4 inline-flex items-center gap-2 text-primary font-semibold">
                    Read more <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
