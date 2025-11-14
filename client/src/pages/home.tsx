import Hero from "@/components/Hero";
import ProjectTabs from "@/components/ProjectTabs";
import JoinTeam from "@/components/JoinTeam";
import UniversityBenefits from "@/components/UniversityBenefits";
import Partners from "@/components/Partners";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen">
      <ThemeToggle />
      <Hero />
      <ProjectTabs />
      <JoinTeam />
      <UniversityBenefits />
      <Partners />
      <Newsletter />
      <Footer />
    </div>
  );
}
