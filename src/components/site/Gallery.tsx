import doctorConsult from "@/assets/doctor-consult.jpg";
import newbornCare from "@/assets/newborn-care.jpg";
import doctorHero from "@/assets/doctor-hero.jpg";

const imgs = [doctorConsult, newbornCare, doctorHero, newbornCare, doctorHero, doctorConsult];

export function Gallery() {
  return (
    <section id="gallery" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto">
          <div className="text-accent uppercase tracking-widest text-sm font-bold">Our Gallery</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-black">A Glimpse of Care & Excellence in Women's Health</h2>
          <p className="mt-4 text-muted-foreground">
            Explore the clinic environment, advanced facilities, and patient care moments that
            reflect trust and professionalism.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
          {imgs.map((src, i) => (
            <div key={i} className={`overflow-hidden rounded-2xl ${i % 5 === 0 ? "md:row-span-2 md:col-span-1" : ""}`}>
              <img src={src} alt={`Clinic ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
