import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import CareersSection from "@/components/CareersSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import ProjectSection from "@/components/ProjectSection";
import WeCareSection from "@/components/WeCareSection";
import SubscribeSection from "@/components/SubscribeSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutSection />
      <ProjectSection />
      <CareersSection />
      <ExpertiseSection />
      <WeCareSection />
      <SubscribeSection />
      <Footer />
    </>
  );
}
