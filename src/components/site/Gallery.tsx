import g1 from "@/assets/gallery-1-4.png.asset.json";
import g2 from "@/assets/gallery-2-3.png.asset.json";
import g3 from "@/assets/gallery-3.png.asset.json";
import g4 from "@/assets/gallery-4.png.asset.json";
import g5 from "@/assets/gallery-5.png.asset.json";
import g6 from "@/assets/gallery-6.png.asset.json";
import g7 from "@/assets/gallery-7.png.asset.json";
import g8 from "@/assets/gallery-8.png.asset.json";
import g9 from "@/assets/gallery-9.png.asset.json";

const captions = [
  "Compassionate Consultation",
  "Modern Clinic Facilities",
  "Advanced Diagnostics",
  "Warm Patient Care",
  "Newborn Wellness",
  "Expert Gynecological Care",
  "Trusted Fertility Guidance",
  "Comfortable Environment",
  "Excellence in Women's Health",
];

const imgs = [g1, g2, g3, g4, g5, g6, g7, g8, g9];

export function Gallery() {
  return (
    <section id="gallery" className="relative py-16 lg:py-24 overflow-hidden">
      {/* Decorative side elements */}
      <div aria-hidden className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24 opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, var(--color-accent) 1.2px, transparent 1.2px)",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(to right, black, transparent)",
          WebkitMaskImage: "linear-gradient(to right, black, transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24 opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, var(--color-accent) 1.2px, transparent 1.2px)",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(to left, black, transparent)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto">
          <div className="text-accent uppercase tracking-widest text-sm font-bold">Our Gallery</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-black">A Glimpse of Care & Excellence in Women's Health</h2>
          <p className="mt-4 text-muted-foreground">
            Explore the clinic environment, advanced facilities, and patient care moments that
            reflect trust and professionalism.
          </p>
        </div>
      </div>

      <div className="mt-12 relative w-full overflow-hidden">
        <div className="flex gap-4 w-max animate-gallery-scroll hover:[animation-play-state:paused]">
          {[...imgs, ...imgs].map((a, i) => {
            const caption = captions[i % imgs.length];
            return (
              <div
                key={i}
                className="group relative flex-shrink-0 w-72 sm:w-80 md:w-96 h-56 sm:h-60 md:h-72 overflow-hidden rounded-3xl shadow-sm border-4 border-transparent hover:border-accent hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <img
                  src={a.url}
                  alt={caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-x-0 bottom-0 p-5 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="inline-flex items-center gap-2 rounded-full bg-background/95 backdrop-blur px-4 py-2 shadow-md">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <span className="text-sm font-semibold text-foreground">{caption}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

