"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HeroSection } from "@/components/hero-section";
import { MultiStepForm } from "@/components/multi-step-form";
import { ResultsSection } from "@/components/results-section";
import { Chatbot } from "@/components/chatbot";

type View = "hero" | "form" | "results";

interface FormData {
  marks: number;
  interests: string[];
  budget: string;
  location: string;
  studyLevel: string;
}

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("hero");
  const [formData, setFormData] = useState<FormData | null>(null);

  const handleStartJourney = () => {
    setCurrentView("form");
  };

  const handleFormComplete = (data: FormData) => {
    setFormData(data);
    setCurrentView("results");
  };

  const handleBackToHero = () => {
    setCurrentView("hero");
  };

  const handleRestart = () => {
    setFormData(null);
    setCurrentView("hero");
  };

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative floating elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-10 left-[10%] w-4 h-4 rounded-full bg-primary/40"
          animate={{
            y: [0, -30, 0],
            x: [0, 10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-[20%] right-[15%] w-6 h-6 rounded-full bg-secondary/40"
          animate={{
            y: [0, 20, 0],
            x: [0, -15, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute top-[60%] left-[5%] w-3 h-3 rounded-full bg-accent/40"
          animate={{
            y: [0, -25, 0],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-[40%] right-[8%] w-5 h-5 rounded-full bg-primary/30"
          animate={{
            y: [0, 30, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.div
          className="absolute bottom-[30%] left-[20%] w-4 h-4 rounded-full bg-secondary/30"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        />
        <motion.div
          className="absolute bottom-[20%] right-[25%] w-3 h-3 rounded-full bg-accent/30"
          animate={{
            y: [0, 15, 0],
            x: [0, -10, 0],
          }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />

        {/* Star shapes */}
        <motion.svg
          className="absolute top-[15%] left-[25%] w-8 h-8 text-primary/20"
          viewBox="0 0 24 24"
          fill="currentColor"
          animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </motion.svg>
        <motion.svg
          className="absolute bottom-[15%] right-[20%] w-6 h-6 text-secondary/20"
          viewBox="0 0 24 24"
          fill="currentColor"
          animate={{ rotate: [360, 0], scale: [1, 0.9, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </motion.svg>
      </div>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {currentView === "hero" && (
          <motion.div
            key="hero"
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
          >
            <HeroSection onStart={handleStartJourney} />
          </motion.div>
        )}

        {currentView === "form" && (
          <motion.div
            key="form"
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
          >
            <MultiStepForm onComplete={handleFormComplete} onBack={handleBackToHero} />
          </motion.div>
        )}

        {currentView === "results" && formData && (
          <motion.div
            key="results"
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
          >
            <ResultsSection formData={formData} onRestart={handleRestart} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chatbot - Always visible */}
      <Chatbot />
    </main>
  );
}
