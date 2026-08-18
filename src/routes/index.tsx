import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { InfertilityCare } from "@/components/site/InfertilityCare";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Appointment } from "@/components/site/Appointment";
import { Gallery } from "@/components/site/Gallery";
import { Faqs } from "@/components/site/Faqs";
import { Testimonials } from "@/components/site/Testimonials";
import { CtaBlogs } from "@/components/site/CtaBlogs";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";

const TITLE = "Kimaya Gynec and Fertility Centre";
const DESCRIPTION =
  "Kimaya Gynec and Fertility Centre in Hyderabad — Dr. Samhitha Alukur offers fertility, laparoscopic, PCOS and women's health care.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gentle-web-sparkle.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://gentle-web-sparkle.lovable.app/" }],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <InfertilityCare />
        <WhyChoose />
        <Appointment />
        <Gallery />
        <Faqs />
        <Testimonials />
        <CtaBlogs />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
