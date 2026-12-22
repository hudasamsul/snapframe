import { Features } from "@/components/landing/features";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Navbar } from "@/components/landing/navbar";
import { Privacy } from "@/components/landing/privacy";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050505]">
      <Navbar />

      <Hero />

      <HowItWorks />

      <Features />

      <Privacy />

      <Footer />
    </main>
  );
}
