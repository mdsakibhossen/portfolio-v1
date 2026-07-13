import AboutPreview from "@/components/sections/AboutPreview";
import CtaBanner from "@/components/sections/CTABanner";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import SkillsMarquee from "@/components/sections/SkillsMarquee";

export default function Home() {
  return (
    <>
      <Hero />
      <SkillsMarquee />
      <AboutPreview />
      <Services />
      <FeaturedProjects />
      <CtaBanner />
    </>
  );
}
