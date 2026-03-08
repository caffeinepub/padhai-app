import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { getSubjectConfig } from "../lib/subjects";
import { FlashcardTab } from "./FlashcardTab";
import { QuizTab } from "./QuizTab";

type Tab = "flashcard" | "quiz";

export function SubjectPage() {
  const { name } = useParams({ from: "/subject/$name" });
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("flashcard");
  const subject = getSubjectConfig(name);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className={`${subject.bgColor} shadow-sm`}>
        <div className="container mx-auto px-4 py-4 max-w-2xl">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate({ to: "/" })}
              className="rounded-2xl hover:bg-white/40"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2 flex-1">
              <span className="text-4xl subject-emoji">{subject.emoji}</span>
              <div>
                <h1
                  className={`font-display text-2xl font-extrabold leading-tight ${subject.textColor}`}
                >
                  {subject.nameHindi}
                </h1>
                <p className="text-sm font-semibold opacity-60 text-foreground font-body">
                  {subject.nameEnglish}
                </p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              data-ocid="subject.flashcard.tab"
              onClick={() => setActiveTab("flashcard")}
              className={`flex-1 py-3 px-4 rounded-2xl font-display font-bold text-base transition-all ${
                activeTab === "flashcard"
                  ? "bg-white shadow-card text-foreground"
                  : "bg-white/40 text-foreground/70 hover:bg-white/60"
              }`}
            >
              🃏 फ्लैशकार्ड
              <span className="block text-xs font-normal opacity-70">
                Flashcards
              </span>
            </button>
            <button
              type="button"
              data-ocid="subject.quiz.tab"
              onClick={() => setActiveTab("quiz")}
              className={`flex-1 py-3 px-4 rounded-2xl font-display font-bold text-base transition-all ${
                activeTab === "quiz"
                  ? "bg-white shadow-card text-foreground"
                  : "bg-white/40 text-foreground/70 hover:bg-white/60"
              }`}
            >
              🧠 क्विज़
              <span className="block text-xs font-normal opacity-70">Quiz</span>
            </button>
          </div>
        </div>
      </header>

      {/* Tab Content */}
      <main className="flex-1 container mx-auto px-4 py-6 max-w-2xl">
        <AnimatePresence mode="wait">
          {activeTab === "flashcard" ? (
            <motion.div
              key="flashcard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.25 }}
            >
              <FlashcardTab
                subject={name}
                onGoToQuiz={() => setActiveTab("quiz")}
              />
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <QuizTab subject={name} onGoHome={() => navigate({ to: "/" })} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
