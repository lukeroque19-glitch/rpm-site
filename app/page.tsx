import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import Problems from "@/components/home/Problems";
import HowItWorks from "@/components/home/HowItWorks";
import Services from "@/components/home/Services";
import Benefits from "@/components/home/Benefits";
import Results from "@/components/home/Results";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Problems />
      <HowItWorks />
      <Services />
      <Benefits />
      <Results />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
