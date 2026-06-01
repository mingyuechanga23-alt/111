import { Header } from "@/components/voxmate/header"
import { HeroSection } from "@/components/voxmate/hero-section"
import { ElevateSection } from "@/components/voxmate/elevate-section"
import { TurnShowingsSection } from "@/components/voxmate/turn-showings-section"
import { NeverForgetSection } from "@/components/voxmate/never-forget-section"
import { AutomatedIntelSection } from "@/components/voxmate/automated-intel-section"
import { TryVoxmateSection } from "@/components/voxmate/try-voxmate-section"
import { SecuritySection } from "@/components/voxmate/security-section"
import { PromiseSection } from "@/components/voxmate/promise-section"
import { Footer } from "@/components/voxmate/footer"

export default function VoxmateLandingPage() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <ElevateSection />
      <TurnShowingsSection />
      <NeverForgetSection />
      <AutomatedIntelSection />
      <TryVoxmateSection />
      <SecuritySection />
      <PromiseSection />
      <Footer />
    </main>
  )
}
