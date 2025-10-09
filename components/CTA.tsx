import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { FadeIn } from "./animated/fade-in";

export default function CTA() {
    return (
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
                {/* <Button size="lg" variant="outline" className="text-lg px-8 bg-background/50 backdrop-blur-sm">
                  Schedule Demo
                </Button> */}
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                No credit card required • Free forever • Setup in 2 minutes
              </p>
            </div>
          </div>
        </FadeIn>
      </section>
    );
  }