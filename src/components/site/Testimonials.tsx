import { Star } from "lucide-react";

const reviews = [
  { name: "Rama K.", when: "3 months ago", text: "Very supportive and helpful for her patients. I recommend her to everyone." },
  { name: "Rajni S.", when: "3 months ago", text: "The doctor is very humble and skilful. Highly recommended." },
  { name: "Sayyam J.", when: "3 months ago", text: "Such a great experience. Great recommendation to friends and family." },
  { name: "Neha V.", when: "3 months ago", text: "Very skillful and cares a lot for patient recovery and wellness." },
  { name: "Sumithra S.", when: "3 months ago", text: "After consulting, I finally got the right treatment. Friendly and made me feel comfortable discussing my concerns." },
  { name: "Druva B.", when: "3 months ago", text: "Excellent doctor with a caring approach. My experience was very positive." },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto">
          <div className="text-accent uppercase tracking-widest text-sm font-bold">— Testimonials</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-black">What Our Patients Say About Their Care!</h2>
          <p className="mt-4 text-muted-foreground">
            Stories from patients who have experienced compassionate care and successful treatment outcomes.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center items-center gap-6 text-center">
          <div className="rounded-2xl bg-surface px-8 py-5">
            <div className="text-4xl font-black text-primary">5.0</div>
            <div className="flex justify-center gap-1 mt-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Based on 10+ reviews</div>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <article key={r.name} className="rounded-2xl bg-card border border-border p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.when}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />)}
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">"{r.text}"</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
