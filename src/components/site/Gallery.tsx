import g1 from "@/assets/gallery-1-4.png.asset.json";
import g2 from "@/assets/gallery-2-3.png.asset.json";
import g3 from "@/assets/gallery-3.png.asset.json";
import g4 from "@/assets/gallery-4.png.asset.json";
import g5 from "@/assets/gallery-5.png.asset.json";
import g6 from "@/assets/gallery-6.png.asset.json";
import g7 from "@/assets/gallery-7.png.asset.json";
import g8 from "@/assets/gallery-8.png.asset.json";
import g9 from "@/assets/gallery-9.png.asset.json";

const imgs = [g1, g2, g3, g4, g5, g6, g7, g8, g9];

export function Gallery() {
  return (
    <section id="gallery" className="py-16 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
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
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-4 w-max animate-gallery-scroll hover:[animation-play-state:paused]">
          {[...imgs, ...imgs].map((a, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-72 sm:w-80 md:w-96 h-56 sm:h-60 md:h-72 overflow-hidden rounded-3xl shadow-sm border-4 border-transparent hover:border-accent hover:shadow-lg hover:brightness-105 transition-all duration-300 cursor-pointer"
            >
              <img
                src={a.url}
                alt={`Clinic moment ${(i % imgs.length) + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
