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

export const Route = createFileRoute("/")({
  component: Index,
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
