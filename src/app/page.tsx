import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import SupportWidget from "@/components/sections/SupportWidget";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        <Hero />
        <TrustedBy />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <SupportWidget />
        <Contact />
        <Footer />
      </main>
    </>
  );
}