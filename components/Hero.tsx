import { ArrowRight, Sparkles } from "lucide-react";
import { FadeIn } from "./animated/fade-in";
import { GridBackground } from "./animated/grid-background";
import { TextShimmer } from "./animated/text-shimmer";
import { Button } from "./ui/button";
import Link from "next/link";

export default function Hero() {
    return (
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
                {/* <The Idea Board. Built for the Senior Full-Stack Developer Assessment. */}
              </div>
            </FadeIn>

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
    )
}