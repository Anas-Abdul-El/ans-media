import Features from "@/components/features/Features";
import { Footer } from "@/components/footer/Footer";
import HeroSection from "@/components/home/HeroSection";
import Services from "@/components/services/Services";
import { Stats } from "@/components/stats/Stats";

export default function Home() {
  return (
    <main className="relative z-10 overflow-hidden bg-linear-to-br from-black via-gray-950 to-black ">
      <HeroSection />

      <Services />

      <Features />

      <Stats />

      <Footer />
    </main>
  );
}
