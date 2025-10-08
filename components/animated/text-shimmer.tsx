"use client"

import { motion } from "framer-motion"

interface TextShimmerProps {
  children: string
  className?: string
}

export function TextShimmer({ children, className = "" }: TextShimmerProps) {
  return (
    <motion.span
      className={`inline-block bg-gradient-to-r from-foreground via-primary to-foreground bg-[length:200%_auto] bg-clip-text text-transparent ${className}`}
      animate={{
        backgroundPosition: ["0% center", "200% center", "0% center"],
      }}
      transition={{
        duration: 3,
        repeat: Number.POSITIVE_INFINITY,
        ease: "linear",
      }}
    >
      {children}
    </motion.span>
  )
}
