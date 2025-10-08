import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Lightbulb, Users, TrendingUp, Zap, ArrowRight, Sparkles, Shield, Rocket } from "lucide-react"
import { GridBackground } from "@/components/animated/grid-background"
import { Spotlight } from "@/components/animated/spotlight"
import { FloatingCard } from "@/components/animated/floating-card"
import { TextShimmer } from "@/components/animated/text-shimmer"
import { FadeIn } from "@/components/animated/fade-in"
import { BentoGrid, BentoCard } from "@/components/animated/bento-grid"
import { Particles } from "@/components/animated/particles"
import Footer from "@/components/Footer"
import CTA from "@/components/CTA"
import Social from "@/components/Social"
import Features from "@/components/Features"
import Hero from "@/components/Hero"
import Header from "@/components/Header"

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Particles />
      <Spotlight />
      <Header />
      <Hero />
      <Features />
      <Social />
      <CTA />
      <Footer />
    </div>
  )
}
