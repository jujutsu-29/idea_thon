import { FloatingCard } from "./animated/floating-card";
import { FadeIn } from "./animated/fade-in";
import { Lightbulb, Rocket, Shield, TrendingUp, Users, Zap } from "lucide-react";
import { BentoCard, BentoGrid } from "./animated/bento-grid";

export default function Features() {
    return (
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
    );
}