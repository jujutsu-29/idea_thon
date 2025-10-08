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

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Particles />
      <Spotlight />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Lightbulb className="h-6 w-6 text-primary" />
              <div className="absolute inset-0 blur-md bg-primary/50 -z-10" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              The Idea Board
            </span>
          </div>
          <Link href="/app">
            <Button variant="outline" className="group bg-transparent">
              Launch App
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <GridBackground>
        <section className="container mx-auto px-4 pt-32 pb-20 md:pt-40 md:pb-32">
          <div className="max-w-5xl mx-auto text-center">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-6">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Trusted by innovative teams worldwide</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
                Where Great Ideas <TextShimmer>Come to Life</TextShimmer>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 text-pretty leading-relaxed max-w-3xl mx-auto">
                A collaborative platform for teams to share, discover, and upvote ideas anonymously. Foster creativity,
                encourage participation, and let the best ideas rise to the top.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/app">
                  <Button size="lg" className="w-full sm:w-auto group relative overflow-hidden">
                    <span className="relative z-10 flex items-center">
                      Get Started Free
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-background/50 backdrop-blur-sm">
                  Watch Demo
                </Button>
              </div>
            </FadeIn>

            {/* Stats */}
            <FadeIn delay={0.5}>
              <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground mt-1">Ideas Shared</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground mt-1">Teams</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground mt-1">Satisfaction</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </GridBackground>

      {/* Features Section - Bento Grid */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-4">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Powerful Features</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything you need to <span className="text-primary">innovate</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Simple, powerful features designed to unlock your team's creative potential
            </p>
          </div>
        </FadeIn>

        <BentoGrid>
          <FloatingCard delay={0.1}>
            <BentoCard className="md:col-span-2">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3">Anonymous Sharing</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Share ideas without fear of judgment. Anonymity encourages honest, creative thinking from everyone
                    on your team. Break down barriers and unlock true innovation.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      No Bias
                    </span>
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      Safe Space
                    </span>
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      Equal Voice
                    </span>
                  </div>
                </div>
              </div>
            </BentoCard>
          </FloatingCard>

          <FloatingCard delay={0.2}>
            <BentoCard>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Democratic Voting</h3>
              <p className="text-muted-foreground leading-relaxed">
                Let the community decide. Upvote the best ideas and watch them rise to the top organically.
              </p>
            </BentoCard>
          </FloatingCard>

          <FloatingCard delay={0.3}>
            <BentoCard>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Real-Time Updates</h3>
              <p className="text-muted-foreground leading-relaxed">
                See new ideas and votes as they happen. Stay engaged with live updates across all devices.
              </p>
            </BentoCard>
          </FloatingCard>

          <FloatingCard delay={0.4}>
            <BentoCard className="md:col-span-2">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3">Built for Teams</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    From startups to enterprises, foster innovation together. Scale seamlessly as your team grows.
                  </p>
                </div>
              </div>
            </BentoCard>
          </FloatingCard>

          <FloatingCard delay={0.5}>
            <BentoCard>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure & Private</h3>
              <p className="text-muted-foreground leading-relaxed">
                Enterprise-grade security ensures your ideas stay protected and confidential.
              </p>
            </BentoCard>
          </FloatingCard>

          <FloatingCard delay={0.6}>
            <BentoCard>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-500/5 flex items-center justify-center mb-4">
                <Rocket className="h-6 w-6 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Lightning Fast</h3>
              <p className="text-muted-foreground leading-relaxed">
                Optimized performance means your team can focus on what matters: great ideas.
              </p>
            </BentoCard>
          </FloatingCard>
        </BentoGrid>
      </section>

      {/* Social Proof */}
      <section className="container mx-auto px-4 py-20">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm text-muted-foreground mb-8">TRUSTED BY INNOVATIVE TEAMS AT</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-50">
              {["TechCorp", "InnovateLab", "StartupHub", "CreativeTeam"].map((company) => (
                <div key={company} className="text-2xl font-bold text-muted-foreground">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-3xl blur-3xl -z-10" />
            <div className="relative border border-primary/20 rounded-3xl p-12 md:p-16 bg-gradient-to-br from-background via-background to-primary/5">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                Ready to Transform Your Team's Ideation?
              </h2>
              <p className="text-muted-foreground text-lg mb-10 text-pretty max-w-2xl mx-auto">
                Join thousands of teams already using The Idea Board to capture, share, and prioritize their best ideas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/app">
                  <Button size="lg" className="text-lg px-8 group">
                    Launch The Idea Board
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-background/50 backdrop-blur-sm">
                  Schedule Demo
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                No credit card required • Free forever • Setup in 2 minutes
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              <span className="font-semibold">The Idea Board</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              &copy; 2025 The Idea Board. Built for the Senior Full-Stack Developer Assessment.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
