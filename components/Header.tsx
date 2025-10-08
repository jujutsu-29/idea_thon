import { ArrowRight, Lightbulb } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";

export default function Header() {
    return (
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
    );
  }