import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useFlashcards } from "../hooks/useQueries";
import { useSaveProgress } from "../hooks/useQueries";
import { getSubjectConfig } from "../lib/subjects";

interface FlashcardTabProps {
  subject: string;
  onGoToQuiz: () => void;
}

export function FlashcardTab({ subject, onGoToQuiz }: FlashcardTabProps) {
  const { data: flashcards, isLoading } = useFlashcards(subject);
  const saveProgress = useSaveProgress();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [_maxSeen, setMaxSeen] = useState(0);
  const subjectConfig = getSubjectConfig(subject);

  const cards = flashcards ?? [];
  const total = cards.length;
  const currentCard = cards[currentIndex];

  const handleNext = () => {
    if (currentIndex < total - 1) {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setMaxSeen((prev) => Math.max(prev, currentIndex + 2));
      }, 180);
    } else {
      const newSeen = total;
      setMaxSeen(newSeen);
      setCompleted(true);
      saveProgress.mutate({
        subject,
        flashcardsSeen: BigInt(newSeen),
        quizScore: BigInt(0),
        totalQuestions: BigInt(0),
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex((prev) => prev - 1);
      }, 180);
    }
  };

  const handleFlip = () => setIsFlipped((prev) => !prev);

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setCompleted(false);
  };

  if (isLoading) {
    return (
      <div className="space-y-4" data-ocid="flashcard.loading_state">
        <Skeleton className="rounded-3xl w-full" style={{ height: "300px" }} />
        <div className="flex gap-4 justify-center">
          <Skeleton className="h-12 w-24 rounded-2xl" />
          <Skeleton className="h-12 w-32 rounded-2xl" />
          <Skeleton className="h-12 w-24 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!cards.length) {
    return (
      <div data-ocid="flashcard.empty_state" className="text-center py-16">
        <div className="text-6xl mb-4">📭</div>
        <h3 className="font-display text-xl font-bold text-foreground">
          कोई फ्लैशकार्ड नहीं
        </h3>
        <p className="text-muted-foreground mt-2 font-body">
          No flashcards available yet.
        </p>
      </div>
    );
  }

  if (completed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="text-center py-8"
      >
        <div className="text-7xl mb-4 star-pop inline-block">🎉</div>
        <h2 className="font-display text-3xl font-extrabold text-foreground mb-2">
          शाबाश!
        </h2>
        <p className="text-lg text-muted-foreground mb-1 font-display">
          आपने सभी {total} फ्लैशकार्ड देखे!
        </p>
        <p className="text-sm text-muted-foreground mb-8 font-body">
          You've seen all {total} flashcards!
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={handleRestart}
            variant="outline"
            size="lg"
            className="rounded-2xl font-display font-bold"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            फिर से देखें
          </Button>
          <Button
            onClick={onGoToQuiz}
            size="lg"
            className="rounded-2xl font-display font-bold gap-2 bg-primary text-primary-foreground"
          >
            🧠 क्विज़ लो!
            <span className="text-xs font-normal opacity-80 font-body">
              Take Quiz
            </span>
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      {/* Progress dots */}
      <div className="w-full flex items-center justify-between mb-5">
        <span className="text-sm font-semibold text-muted-foreground font-body">
          कार्ड {currentIndex + 1} / {total}
        </span>
        <div className="flex gap-1.5 items-center">
          {cards.map((card, i) => (
            <div
              key={`dot-${card.termEnglish}-${i}`}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: i === currentIndex ? "28px" : "8px",
                backgroundColor:
                  i < currentIndex
                    ? subjectConfig.ringColor
                    : i === currentIndex
                      ? subjectConfig.ringColor
                      : "oklch(var(--border))",
                opacity: i < currentIndex ? 0.5 : 1,
              }}
            />
          ))}
        </div>
        <span className="text-sm font-semibold text-muted-foreground font-body">
          Card {currentIndex + 1} / {total}
        </span>
      </div>

      {/* ── 3D Flashcard ── */}
      {/*
        Key insight: flashcard-scene sets perspective context.
        flashcard-inner rotates in 3D space.
        Both faces use absolute positioning inside the preserve-3d container.
        Using <button> elements for each face for keyboard/a11y.
      */}
      <div
        className="flashcard-scene w-full max-w-md"
        style={{ height: "300px" }}
      >
        <div className={`flashcard-inner h-full ${isFlipped ? "flipped" : ""}`}>
          {/* ── FRONT FACE ── */}
          <button
            type="button"
            className={`flashcard-face ${subjectConfig.bgColor} shadow-card cursor-pointer border-0 outline-none focus-visible:ring-2 focus-visible:ring-primary`}
            onClick={handleFlip}
            aria-label="फ्लैशकार्ड पलटें (Flip flashcard)"
            tabIndex={isFlipped ? -1 : 0}
          >
            {/* Shine */}
            <div className="flashcard-shine" />

            <div className="relative z-10 flex flex-col items-center justify-center h-full p-8">
              <div className="text-5xl mb-4">{subjectConfig.emoji}</div>
              <h2
                className={`font-display text-3xl font-extrabold text-center leading-tight mb-2 ${subjectConfig.textColor}`}
              >
                {currentCard?.termHindi}
              </h2>
              <p className="text-muted-foreground text-base text-center font-body">
                {currentCard?.termEnglish}
              </p>
              <p className="mt-5 text-xs text-muted-foreground opacity-50 font-body">
                टैप करें पलटने के लिए • Tap to flip
              </p>
            </div>
          </button>

          {/* ── BACK FACE ── */}
          <button
            type="button"
            className="flashcard-face flashcard-back bg-card shadow-card cursor-pointer border-0 outline-none focus-visible:ring-2 focus-visible:ring-primary"
            style={{
              boxShadow: `inset 0 0 0 3px ${subjectConfig.ringColor}30, 0 4px 24px -4px rgba(0,0,0,0.12)`,
            }}
            onClick={handleFlip}
            aria-label="फ्लैशकार्ड वापस पलटें (Flip back)"
            tabIndex={isFlipped ? 0 : -1}
          >
            {/* Colored top accent strip */}
            <div
              className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
              style={{ backgroundColor: subjectConfig.ringColor, opacity: 0.7 }}
            />

            <div className="relative z-10 flex flex-col items-center justify-center h-full p-8">
              <div className="text-4xl mb-4">💡</div>
              <p
                className={`font-display text-2xl font-extrabold text-center leading-tight mb-3 ${subjectConfig.textColor}`}
              >
                {currentCard?.answerHindi}
              </p>
              <p className="text-muted-foreground text-base text-center font-body leading-relaxed">
                {currentCard?.answerEnglish}
              </p>
              <p className="mt-5 text-xs text-muted-foreground opacity-50 font-body">
                टैप करें वापस जाने के लिए • Tap to go back
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 mt-6 w-full max-w-md">
        <Button
          data-ocid="flashcard.prev.button"
          variant="outline"
          size="lg"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="rounded-2xl font-display font-bold flex-1"
        >
          <ChevronLeft className="h-5 w-5 mr-1" />
          पिछला
        </Button>

        <Button
          data-ocid="flashcard.flip.button"
          onClick={handleFlip}
          size="lg"
          className="rounded-2xl font-display font-bold flex-1 bg-primary text-primary-foreground"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          पलटें
        </Button>

        <Button
          data-ocid="flashcard.next.button"
          size="lg"
          onClick={handleNext}
          className="rounded-2xl font-display font-bold flex-1"
          variant="outline"
        >
          {currentIndex === total - 1 ? "पूरा ✓" : "अगला"}
          {currentIndex < total - 1 && (
            <ChevronRight className="h-5 w-5 ml-1" />
          )}
        </Button>
      </div>
    </div>
  );
}
