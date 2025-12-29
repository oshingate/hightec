import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { OnboardingSection } from "@/components/sections/OnboardingSection";
import { ProjectSamplesSection } from "@/components/sections/ProjectSamplesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SchemesSection } from "@/components/sections/SchemesSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <SiteHeader />

      <main id="top">
        <HeroSection />
        <AboutSection />
        <MissionSection />
        <ServicesSection />
        <SchemesSection />
        <ProjectsSection />
        <ProjectSamplesSection />
        <OnboardingSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
