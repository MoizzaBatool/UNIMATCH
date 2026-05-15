"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Sparkles,
  Star,
  TrendingUp,
  Building2,
  ArrowRight,
  RotateCcw,
  ExternalLink,
  Heart,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ResultsSectionProps {
  formData: {
    marks: number;
    interests: string[];
    budget: string;
    location: string;
    studyLevel: string;
  };
  onRestart: () => void;
}

interface UniversityResult {
  id: number;
  name: string;
  fullName: string;
  location: string;
  matchScore: number;
  ranking: string;
  programs: string[];
  fee: string;
  reasoning: string;
  highlights: string[];
  color: string;
  website: string;
  scoreBreakdown: {
    interestScore: number;
    marksScore: number;
    budgetScore: number;
    locationScore: number;
    rankingScore: number;
  };
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 20,
    },
  },
};

export function ResultsSection({ formData, onRestart }: ResultsSectionProps) {
  const [universities, setUniversities] = useState<UniversityResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error ?? "Failed to get recommendations");
        }
        const data = await res.json();
        setUniversities(data.universities ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 rounded-full bg-gradient-to-r from-primary via-accent to-secondary flex items-center justify-center mx-auto"
          >
            <Loader2 className="w-10 h-10 text-white" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Analysing your profile…</h2>
            <p className="text-muted-foreground">Our AI is finding your best university matches</p>
          </div>
        </motion.div>
      </section>
    );
  }

  if (error || universities.length === 0) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto">
            <GraduationCap className="w-10 h-10 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">No matches found</h2>
            <p className="text-muted-foreground mb-6">
              {error ?? "Try adjusting your marks, budget, or location to see recommendations."}
            </p>
            <Button onClick={onRestart} className="rounded-full gap-2">
              <RotateCcw className="w-4 h-4" />
              Try Again
            </Button>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="min-h-screen px-4 py-12 relative overflow-hidden">
      {/* Background effects */}
      <motion.div
        className="absolute top-20 left-10 w-80 h-80 rounded-full bg-primary/20 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-secondary/20 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          y: [0, -30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur-lg border border-border mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              AI Recommendations
            </span>
          </motion.div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4 text-balance">
            Your Perfect{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              University Matches
            </span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Based on your {formData.marks}% score and interests, here are your
            top university recommendations
          </p>
        </motion.div>

        {/* Results summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Your Score", value: `${formData.marks}%`, icon: Star },
            {
              label: "Matches Found",
              value: universities.length.toString(),
              icon: Building2,
            },
            { label: "Top Match", value: `${universities[0]?.matchScore ?? 0}%`, icon: TrendingUp },
            { label: "Best Fit", value: universities[0]?.name ?? "—", icon: GraduationCap },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-card/60 backdrop-blur-xl rounded-2xl border border-border p-4 text-center"
            >
              <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-xl font-bold text-foreground">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* University Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {universities.map((university, index) => (
            <motion.div
              key={university.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative bg-card/60 backdrop-blur-xl rounded-3xl border border-border overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              {/* Match Score Badge */}
              <motion.div
                className={cn(
                  "absolute top-4 right-4 px-4 py-2 rounded-full bg-gradient-to-r text-white font-bold",
                  university.color
                )}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  delay: 0.5 + index * 0.15,
                  type: "spring",
                  stiffness: 200,
                }}
              >
                {university.matchScore}% Match
              </motion.div>

              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* University Info */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <motion.div
                        className={cn(
                          "w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center flex-shrink-0",
                          university.color
                        )}
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <GraduationCap className="w-8 h-8 text-white" />
                      </motion.div>

                      <div>
                        <h3 className="text-2xl font-bold text-foreground">
                          {university.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {university.fullName}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            {university.location}
                          </span>
                          <span className="text-sm font-semibold text-primary">
                            {university.ranking}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Programs */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {university.programs.map((program) => (
                        <span
                          key={program}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground"
                        >
                          {program}
                        </span>
                      ))}
                    </div>

                    {/* AI Reasoning */}
                    <motion.div
                      className="bg-muted/50 rounded-2xl p-4 mb-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 + index * 0.15 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span className="text-sm font-semibold text-foreground">
                          Why this match?
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {university.reasoning}
                      </p>
                    </motion.div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {university.highlights.map((highlight, hIndex) => (
                        <motion.span
                          key={highlight}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.8 + index * 0.1 + hIndex * 0.05 }}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-secondary/20 text-secondary-foreground"
                        >
                          <Star className="w-3 h-3 fill-current" />
                          {highlight}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Action Column */}
                  <div className="flex flex-col justify-between items-end gap-4">
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">
                        Annual Fee
                      </div>
                      <div className="text-lg font-bold text-foreground">
                        {university.fee}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full gap-1"
                      >
                        <Heart className="w-4 h-4" />
                        Save
                      </Button>
                      <Button
                        size="sm"
                        className={cn(
                          "rounded-full gap-1 bg-gradient-to-r text-white",
                          university.color
                        )}
                      >
                        Explore
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom accent line */}
              <motion.div
                className={cn(
                  "h-1 bg-gradient-to-r",
                  university.color
                )}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.7 + index * 0.15, duration: 0.5 }}
                style={{ transformOrigin: "left" }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mt-12"
        >
          <Button
            onClick={onRestart}
            variant="outline"
            size="lg"
            className="rounded-full gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Start Over
          </Button>

          <Button
            size="lg"
            className="rounded-full gap-2 bg-gradient-to-r from-primary via-accent to-secondary text-white"
          >
            Compare All
            <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
