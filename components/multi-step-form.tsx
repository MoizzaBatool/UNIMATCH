"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Sparkles,
  BookOpen,
  Briefcase,
  Heart,
  Wallet,
  MapPin,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FormData {
  marks: number;
  interests: string[];
  budget: string;
  location: string;
  studyLevel: string;
}

interface MultiStepFormProps {
  onComplete: (data: FormData) => void;
  onBack: () => void;
}

const INTERESTS = [
  { id: "engineering", label: "Engineering", icon: "⚙️" },
  { id: "medicine", label: "Medicine", icon: "🩺" },
  { id: "business", label: "Business", icon: "📊" },
  { id: "arts", label: "Arts & Design", icon: "🎨" },
  { id: "cs", label: "Computer Science", icon: "💻" },
  { id: "law", label: "Law", icon: "⚖️" },
  { id: "science", label: "Sciences", icon: "🔬" },
  { id: "media", label: "Media Studies", icon: "📺" },
];

const BUDGETS = [
  { id: "low", label: "Under 2 Lakh/year", range: "Budget Friendly" },
  { id: "medium", label: "2-5 Lakh/year", range: "Mid Range" },
  { id: "high", label: "5-10 Lakh/year", range: "Premium" },
  { id: "unlimited", label: "10+ Lakh/year", range: "Elite" },
];

const LOCATIONS = [
  { id: "lahore", label: "Lahore" },
  { id: "karachi", label: "Karachi" },
  { id: "islamabad", label: "Islamabad" },
  { id: "peshawar", label: "Peshawar" },
  { id: "any", label: "Any Location" },
];

const STUDY_LEVELS = [
  { id: "bachelors", label: "Bachelor's Degree", icon: BookOpen },
  { id: "masters", label: "Master's Degree", icon: GraduationCap },
  { id: "phd", label: "PhD", icon: Sparkles },
];

const steps = [
  { id: 1, title: "Academic Score", icon: GraduationCap },
  { id: 2, title: "Study Level", icon: BookOpen },
  { id: 3, title: "Your Interests", icon: Heart },
  { id: 4, title: "Budget", icon: Wallet },
  { id: 5, title: "Location", icon: MapPin },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
};

export function MultiStepForm({ onComplete, onBack }: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    marks: 70,
    interests: [],
    budget: "",
    location: "",
    studyLevel: "",
  });

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep((prev) => prev + 1);
    } else {
      onComplete(formData);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    } else {
      onBack();
    }
  };

  const toggleInterest = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter((i) => i !== id)
        : [...prev.interests, id],
    }));
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.marks >= 0 && formData.marks <= 100;
      case 2:
        return formData.studyLevel !== "";
      case 3:
        return formData.interests.length > 0;
      case 4:
        return formData.budget !== "";
      case 5:
        return formData.location !== "";
      default:
        return false;
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background effects */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-secondary/20 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;

              return (
                <motion.div
                  key={step.id}
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                      isActive &&
                        "bg-primary border-primary text-primary-foreground scale-110",
                      isCompleted &&
                        "bg-secondary border-secondary text-secondary-foreground",
                      !isActive &&
                        !isCompleted &&
                        "bg-card/50 border-border text-muted-foreground"
                    )}
                    whileHover={{ scale: 1.05 }}
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </motion.div>
                  <span
                    className={cn(
                      "text-xs mt-2 font-medium hidden sm:block",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    {step.title}
                  </span>
                </motion.div>
              );
            })}
          </div>
          {/* Progress bar */}
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary via-accent to-secondary"
              initial={{ width: "0%" }}
              animate={{ width: `${(currentStep / 5) * 100}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            />
          </div>
        </div>

        {/* Form Card */}
        <motion.div
          className="bg-card/60 backdrop-blur-xl rounded-3xl border border-border p-8 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <AnimatePresence mode="wait">
            {/* Step 1: Marks */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <motion.div variants={itemVariants} className="text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    What&apos;s your academic score?
                  </h2>
                  <p className="text-muted-foreground">
                    Enter your intermediate/A-Level percentage
                  </p>
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-6">
                  <div className="relative">
                    <motion.div
                      className="text-center mb-8"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <span className="text-7xl font-extrabold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                        {formData.marks}%
                      </span>
                    </motion.div>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={formData.marks}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          marks: parseInt(e.target.value),
                        }))
                      }
                      className="w-full h-3 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-primary/30 via-accent/30 to-secondary/30 slider-thumb"
                      style={{
                        background: `linear-gradient(to right, var(--primary) 0%, var(--accent) ${formData.marks}%, var(--muted) ${formData.marks}%)`,
                      }}
                    />
                    <div className="flex justify-between text-sm text-muted-foreground mt-2">
                      <span>0%</span>
                      <span>50%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Good Start", range: "50-69%", value: 60 },
                      { label: "Strong", range: "70-84%", value: 77 },
                      { label: "Excellent", range: "85-100%", value: 92 },
                    ].map((preset) => (
                      <motion.button
                        key={preset.label}
                        variants={itemVariants}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            marks: preset.value,
                          }))
                        }
                        className={cn(
                          "p-3 rounded-2xl border-2 transition-all",
                          formData.marks >= preset.value - 10 &&
                            formData.marks <= preset.value + 10
                            ? "border-primary bg-primary/10"
                            : "border-border bg-card/50 hover:border-primary/50"
                        )}
                      >
                        <div className="text-sm font-semibold text-foreground">
                          {preset.label}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {preset.range}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* Step 2: Study Level */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <motion.div variants={itemVariants} className="text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    What level do you want to study?
                  </h2>
                  <p className="text-muted-foreground">
                    Select your desired degree program
                  </p>
                </motion.div>

                <motion.div
                  variants={containerVariants}
                  className="grid gap-4"
                >
                  {STUDY_LEVELS.map((level) => {
                    const Icon = level.icon;
                    const isSelected = formData.studyLevel === level.id;

                    return (
                      <motion.button
                        key={level.id}
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            studyLevel: level.id,
                          }))
                        }
                        className={cn(
                          "flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left",
                          isSelected
                            ? "border-primary bg-primary/10 shadow-lg"
                            : "border-border bg-card/50 hover:border-primary/50"
                        )}
                      >
                        <div
                          className={cn(
                            "w-14 h-14 rounded-xl flex items-center justify-center",
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          )}
                        >
                          <Icon className="w-7 h-7" />
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-lg text-foreground">
                            {level.label}
                          </div>
                        </div>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center"
                          >
                            <Check className="w-5 h-5 text-primary-foreground" />
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}

            {/* Step 3: Interests */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <motion.div variants={itemVariants} className="text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    What are you interested in?
                  </h2>
                  <p className="text-muted-foreground">
                    Select one or more fields that excite you
                  </p>
                </motion.div>

                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-2 gap-3"
                >
                  {INTERESTS.map((interest) => {
                    const isSelected = formData.interests.includes(interest.id);

                    return (
                      <motion.button
                        key={interest.id}
                        variants={itemVariants}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleInterest(interest.id)}
                        className={cn(
                          "flex items-center gap-3 p-4 rounded-2xl border-2 transition-all",
                          isSelected
                            ? "border-primary bg-primary/10 shadow-md"
                            : "border-border bg-card/50 hover:border-primary/50"
                        )}
                      >
                        <span className="text-2xl">{interest.icon}</span>
                        <span
                          className={cn(
                            "font-semibold text-sm",
                            isSelected
                              ? "text-primary"
                              : "text-foreground"
                          )}
                        >
                          {interest.label}
                        </span>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="ml-auto"
                          >
                            <Check className="w-5 h-5 text-primary" />
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}

            {/* Step 4: Budget */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <motion.div variants={itemVariants} className="text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    What&apos;s your budget?
                  </h2>
                  <p className="text-muted-foreground">
                    Select your annual fee budget
                  </p>
                </motion.div>

                <motion.div
                  variants={containerVariants}
                  className="grid gap-3"
                >
                  {BUDGETS.map((budget, index) => {
                    const isSelected = formData.budget === budget.id;
                    const colors = [
                      "from-secondary to-secondary/50",
                      "from-accent to-accent/50",
                      "from-primary to-primary/50",
                      "from-primary via-accent to-secondary",
                    ];

                    return (
                      <motion.button
                        key={budget.id}
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            budget: budget.id,
                          }))
                        }
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left",
                          isSelected
                            ? "border-primary bg-primary/10 shadow-lg"
                            : "border-border bg-card/50 hover:border-primary/50"
                        )}
                      >
                        <div
                          className={cn(
                            "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center",
                            colors[index]
                          )}
                        >
                          <Wallet className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-foreground">
                            {budget.label}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {budget.range}
                          </div>
                        </div>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center"
                          >
                            <Check className="w-5 h-5 text-primary-foreground" />
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}

            {/* Step 5: Location */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <motion.div variants={itemVariants} className="text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Preferred city?
                  </h2>
                  <p className="text-muted-foreground">
                    Where would you like to study?
                  </p>
                </motion.div>

                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-2 gap-3"
                >
                  {LOCATIONS.map((location) => {
                    const isSelected = formData.location === location.id;

                    return (
                      <motion.button
                        key={location.id}
                        variants={itemVariants}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            location: location.id,
                          }))
                        }
                        className={cn(
                          "flex items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all",
                          isSelected
                            ? "border-primary bg-primary/10 shadow-md"
                            : "border-border bg-card/50 hover:border-primary/50",
                          location.id === "any" && "col-span-2"
                        )}
                      >
                        <MapPin
                          className={cn(
                            "w-5 h-5",
                            isSelected
                              ? "text-primary"
                              : "text-muted-foreground"
                          )}
                        />
                        <span
                          className={cn(
                            "font-semibold",
                            isSelected
                              ? "text-primary"
                              : "text-foreground"
                          )}
                        >
                          {location.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <motion.div
            className="flex justify-between mt-8 pt-6 border-t border-border"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              onClick={handlePrev}
              variant="outline"
              className="rounded-full px-6 gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>

            <Button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="rounded-full px-6 gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
            >
              {currentStep === 5 ? (
                <>
                  <Sparkles className="w-4 h-4" />
                  Get Recommendations
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        input[type="range"]::-moz-range-thumb {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
      `}</style>
    </section>
  );
}
