"use client";

import { motion } from "framer-motion";
import { Sparkles, GraduationCap, BookOpen, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onStart: () => void;
}

export function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Animated background blobs */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/30 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-secondary/40 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-accent/30 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Logo badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur-lg border border-border mb-8"
        >
          <GraduationCap className="w-5 h-5 text-primary" />
          <span className="text-sm font-semibold text-foreground">
            UniMatch Pakistan
          </span>
          <Sparkles className="w-4 h-4 text-secondary" />
        </motion.div>

        {/* Confused Student Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mb-8 w-64 h-64"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-full backdrop-blur-sm" />
          <motion.div
            className="absolute inset-4 bg-card/70 backdrop-blur-xl rounded-full flex items-center justify-center border border-border"
            animate={{ rotate: [0, 2, -2, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Kawaii Face */}
            <div className="relative">
              {/* Question marks floating */}
              <motion.div
                className="absolute -top-8 -left-6"
                animate={{ y: [0, -10, 0], rotate: [-10, 10, -10] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <HelpCircle className="w-8 h-8 text-primary/70" />
              </motion.div>
              <motion.div
                className="absolute -top-4 right-0"
                animate={{ y: [0, -8, 0], rotate: [10, -10, 10] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
              >
                <HelpCircle className="w-6 h-6 text-accent/70" />
              </motion.div>
              <motion.div
                className="absolute top-0 -right-8"
                animate={{ y: [0, -12, 0], rotate: [5, -15, 5] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.6 }}
              >
                <HelpCircle className="w-7 h-7 text-secondary/70" />
              </motion.div>

              {/* Student icon with books */}
              <div className="relative">
                <motion.div
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center"
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(255, 182, 193, 0.4)",
                      "0 0 40px rgba(255, 182, 193, 0.6)",
                      "0 0 20px rgba(255, 182, 193, 0.4)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {/* Kawaii eyes */}
                  <div className="flex flex-col items-center">
                    <div className="flex gap-4 mb-2">
                      <motion.div
                        className="w-4 h-5 bg-foreground rounded-full"
                        animate={{ scaleY: [1, 0.1, 1] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          repeatDelay: 2,
                        }}
                      />
                      <motion.div
                        className="w-4 h-5 bg-foreground rounded-full"
                        animate={{ scaleY: [1, 0.1, 1] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          repeatDelay: 2,
                        }}
                      />
                    </div>
                    {/* Confused mouth */}
                    <motion.div
                      className="w-6 h-2 rounded-full bg-foreground/80"
                      animate={{ scaleX: [1, 0.8, 1], x: [-2, 2, -2] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </motion.div>
                {/* Floating book */}
                <motion.div
                  className="absolute -bottom-4 -right-4 bg-card/90 backdrop-blur-sm p-2 rounded-xl border border-border"
                  animate={{ y: [0, -5, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <BookOpen className="w-6 h-6 text-secondary" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl font-extrabold text-foreground mb-4 leading-tight text-balance"
        >
          Confused About{" "}
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Which University
          </span>{" "}
          to Choose?
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty"
        >
          Let our AI guide you to the perfect Pakistani university based on your
          marks, interests, and budget. Your dream career starts here!
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button
            onClick={onStart}
            size="lg"
            className="group relative overflow-hidden rounded-full px-8 py-6 text-lg font-bold bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <motion.span
              className="absolute inset-0 bg-white/20"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.5 }}
            />
            <Sparkles className="w-5 h-5 mr-2 inline-block" />
            Start Your Journey
            <motion.span
              className="ml-2 inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 flex flex-wrap justify-center gap-8"
        >
          {[
            { value: "200+", label: "Universities" },
            { value: "50K+", label: "Students Helped" },
            { value: "95%", label: "Satisfaction" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="px-6 py-3 rounded-2xl bg-card/50 backdrop-blur-lg border border-border"
            >
              <div className="text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
