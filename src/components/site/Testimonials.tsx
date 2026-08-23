import { Star } from "lucide-react";

const reviews = [
  {
    name: "Kunapuri Renuka",
    title: "I could walk on day 2 of my surgery",
    text: "Dr. Samhitha Alukur is the safest hands to be in. I underwent myomectomy for fibroids, I could walk on day 2 of my surgery with a fast recovery. Mam gives all the time you need for consultation, listens very patiently. At Lux hospital, all the staff is very friendly and caring and cleanliness maintained 24/7.",
  },
  {
    name: "Sirigiri Prashanthi Prashanthi",
    title: "Uterine fibroid and went on with a myomectomy",
    text: "I was diagnosed with large uterine fibroid and went on with a myomectomy to get it removed at Lux Speciality Hospital. The treatment which I received at Lux was very satisfactory. Dr. Samhitha Alukur is very friendly and caring, thank you very much for that.",
  },
  {
    name: "Divya S",
    title: "She gave me sufficient time and correct advice",
    text: "Dr. Samhitha Alukur is such wonderful doctor. She is very friendly and intelligent Dr. She make me very comfortable. After I got operated for hysterectomy I am doing very well after that. At every appointment she gave me sufficient time and correct advice. God Bless you Dr.",
  },
  {
    name: "Vandu Nana (Vandu)",
    title: "Good laparoscopic Gynecologist",
    text: "Dr. Samhitha Alukur is an exceptional laparoscopic surgeon. The surgery was done with quick recovery time. I felt reassured throughout the entire process. The entire OT staff and anaesthesia team was extremely good. The support staff was also professional and caring, which made the experience even better. I highly recommend Dr. Samhitha Alukur to anyone seeking a good laparoscopic Gynecologist. I am very happy with the care I received.",
  },
  {
    name: "Ananya K",
    title: "Best gynecologist experience",
    text: "From the first visit, Dr. Samhitha Alukur made me feel comfortable and heard. She explained every step of my treatment clearly and was always available to answer my questions. The staff is warm and the hospital is very clean. I am truly grateful for the care I received.",
  },
  {
    name: "Priya Reddy",
    title: "Highly recommend for PCOS care",
    text: "I visited Dr. Samhitha Alukur for PCOS and hormonal concerns. She created a personalized plan that actually worked for me. Her calm approach and detailed guidance gave me confidence throughout the journey. I would definitely recommend her to anyone looking for genuine women's health care.",
  },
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
                  <div className="text-xs text-accent font-semibold">{r.title}</div>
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
