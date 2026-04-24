import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import FloatingWhatsApp from "./components/layout/FloatingWhatsApp";
import Curb from "./components/ui/Curb";

import Hero from "./sections/Hero/Hero";
import DeskBriefing from "./sections/DeskBriefing/DeskBriefing";
import VisaSpectrum from "./sections/VisaSpectrum/VisaSpectrum";
import Services from "./sections/Services/Services";
import Process from "./sections/Process/Process";
import Pricing from "./sections/Pricing/Pricing";
import Trust from "./sections/Trust/Trust";
import SuccessStories from "./sections/SuccessStories/SuccessStories";
import Reviews from "./sections/Reviews/Reviews";
import FAQ from "./sections/FAQ/FAQ";
import Contact from "./sections/Contact/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Curb fill="obsidian" shadow="strong" />
        <DeskBriefing />
        <Curb fill="alabaster" shadow="soft" />
        <VisaSpectrum />
        <Services />
        <Curb fill="obsidian" shadow="strong" />
        <Process />
        <Curb fill="surface" />
        <Pricing />
        <Trust />
        <Curb fill="obsidian" shadow="strong" />
        <SuccessStories />
        <Curb fill="surface" shadow="soft" />
        <Reviews />
        <FAQ />
        <Curb fill="obsidian" shadow="strong" />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
