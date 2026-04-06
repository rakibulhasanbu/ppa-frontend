import Navbar from "@/components/landing/Navbar"
import HeroSection from "@/components/landing/HeroSection"
import PainPointsSection from "@/components/landing/PainPointsSection"
import BenefitsSection from "@/components/landing/BenefitsSection"
import CurriculumSection from "@/components/landing/CurriculumSection"
import TestimonialsSection from "@/components/landing/TestimonialsSection"
import CTASection from "@/components/landing/CTASection"
import Footer from "@/components/landing/Footer"

export default function Page() {
  return (
    <>
      {/*
        Keep Navbar outside <main>: overflow or clipping on an ancestor breaks
        position:sticky on the nav. Avoid overflow-x on html/body/main — that breaks
        GSAP ScrollTrigger (it needs normal document scroll).
      */}
      <Navbar />
      <main
        className="min-h-screen w-full min-w-0"
        style={{ backgroundColor: "#08090a" }}
      >
        <HeroSection />
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <PainPointsSection />
          <BenefitsSection />
          <CurriculumSection />
          <TestimonialsSection />
          <CTASection />
        </div>
        <Footer />
      </main>
    </>
  )
}
