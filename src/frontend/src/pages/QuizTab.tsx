import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { useQuizQuestions } from "../hooks/useQueries";
import { useSaveProgress } from "../hooks/useQueries";
import { getSubjectConfig } from "../lib/subjects";

interface QuizTabProps {
  subject: string;
  onGoHome: () => void;
}

function getScoreMessage(
  score: number,
  total: number,
): { emoji: string; hi: string; en: string } {
  const pct = total > 0 ? (score / total) * 100 : 0;
  if (pct >= 80)
    return {
      emoji: "🏆",
      hi: "शाबाश! बहुत बढ़िया!",
      en: "Excellent! Well done!",
    };
  if (pct >= 50) return { emoji: "👍", hi: "अच्छा प्रयास!", en: "Good effort!" };
  return { emoji: "💪", hi: "फिर कोशिश करें!", en: "Try again!" };
}

const LOADING_SKELETON_IDS = ["sk-1", "sk-2", "sk-3", "sk-4"];

export function QuizTab({ subject, onGoHome }: QuizTabProps) {
  const { data: questions, isLoading } = useQuizQuestions(subject);
  const saveProgress = useSaveProgress();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [answerAnimClass, setAnswerAnimClass] = useState<string[]>([]);
  const subjectConfig = getSubjectConfig(subject);

  const qs = questions ?? [];
  const total = qs.length;
  const current = qs[currentIndex];

  const handleSelect = useCallback(
    (optionIdx: number) => {
      if (selectedIndex !== null || !current) return;

      setSelectedIndex(optionIdx);
      const correctIdx = Number(current.correctAnswerIndex);
      const isCorrect = optionIdx === correctIdx;
      if (isCorrect) setScore((prev) => prev + 1);

      // Set animation classes
      const classes = current.optionsHindi.map((_, i) => {
        if (i === correctIdx) return "bounce-in";
        if (i === optionIdx && !isCorrect) return "wiggle";
        return "";
      });
      setAnswerAnimClass(classes);
    },
    [selectedIndex, current],
  );

  const handleNext = () => {
    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setAnswerAnimClass([]);
    } else {
      // Quiz finished
      setQuizDone(true);
      const finalScore =
        selectedIndex !== null &&
        Number(current?.correctAnswerIndex) === selectedIndex
          ? score
          : score;
      saveProgress.mutate({
        subject,
        flashcardsSeen: BigInt(0),
        quizScore: BigInt(finalScore),
        totalQuestions: BigInt(total),
      });
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setQuizDone(false);
    setAnswerAnimClass([]);
  };

  if (isLoading) {
    return (
      <div className="space-y-4" data-ocid="quiz.loading_state">
        <Skeleton className="h-32 w-full rounded-3xl" />
        <div className="grid grid-cols-2 gap-3">
          {LOADING_SKELETON_IDS.map((id) => (
            <Skeleton key={id} className="h-20 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!qs.length) {
    return (
      <div data-ocid="quiz.empty_state" className="text-center py-16">
        <div className="text-6xl mb-4">🤔</div>
        <h3 className="font-display text-xl font-bold">कोई सवाल नहीं मिला</h3>
        <p className="text-muted-foreground mt-2">
          No questions available yet.
        </p>
      </div>
    );
  }

  if (quizDone) {
    const msg = getScoreMessage(score, total);
    return (
      <AnimatePresence>
        <motion.div
          key="score-screen"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="text-center py-8"
        >
          <div className="text-7xl mb-4 star-pop inline-block">{msg.emoji}</div>
          <h2 className="font-display text-3xl font-black mb-1">{msg.hi}</h2>
          <p className="text-muted-foreground mb-6">{msg.en}</p>

          {/* Score display */}
          <div
            className={`${subjectConfig.bgColor} rounded-3xl p-6 mb-8 inline-block min-w-[200px]`}
          >
            <p className="text-sm text-muted-foreground mb-1">
              आपका स्कोर / Your Score
            </p>
            <div className="flex items-baseline justify-center gap-1">
              <span
                className={`font-display text-5xl font-black ${subjectConfig.textColor}`}
              >
                {score}
              </span>
              <span className="font-display text-2xl font-bold text-muted-foreground">
                / {total}
              </span>
            </div>
            <div className="mt-2 bg-white/50 rounded-full h-2">
              <div
                className={`${subjectConfig.accentColor} h-2 rounded-full transition-all duration-1000`}
                style={{ width: `${(score / total) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              data-ocid="quiz.retry.button"
              onClick={handleRetry}
              variant="outline"
              size="lg"
              className="rounded-2xl font-display font-bold"
            >
              🔄 फिर खेलें
            </Button>
            <Button
              data-ocid="quiz.home.button"
              onClick={onGoHome}
              size="lg"
              className="rounded-2xl font-display font-bold bg-primary text-primary-foreground"
            >
              🏠 घर जाएं
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  const correctIdx = Number(current.correctAnswerIndex);

  function getOptionStyle(optIdx: number): string {
    const base =
      "relative rounded-2xl p-4 text-left transition-all border-2 font-body";
    if (selectedIndex === null) {
      return `${base} bg-card border-border hover:border-primary hover:shadow-card hover:scale-[1.02] active:scale-[0.98] cursor-pointer`;
    }
    if (optIdx === correctIdx) {
      return `${base} bg-success/20 border-success-foreground/40 shadow-card cursor-default`;
    }
    if (optIdx === selectedIndex && optIdx !== correctIdx) {
      return `${base} bg-destructive/20 border-destructive/40 cursor-default`;
    }
    return `${base} bg-card border-border opacity-50 cursor-default`;
  }

  function getOptionIcon(optIdx: number): string {
    if (selectedIndex === null) {
      return ["🅐", "🅑", "🅒", "🅓"][optIdx] ?? "";
    }
    if (optIdx === correctIdx) return "✅";
    if (optIdx === selectedIndex && optIdx !== correctIdx) return "❌";
    return ["🅐", "🅑", "🅒", "🅓"][optIdx] ?? "";
  }

  return (
    <div className="flex flex-col">
      {/* Progress bar */}
      <div className="flex items-center gap-2 mb-5">
        <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
          सवाल {currentIndex + 1}/{total}
        </span>
        <div className="flex-1 bg-border rounded-full h-3">
          <motion.div
            className="bg-primary h-3 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(currentIndex / total) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <span className="text-sm font-medium text-muted-foreground">
          स्कोर: {score}
        </span>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
        >
          <div className={`${subjectConfig.bgColor} rounded-3xl p-6 mb-5`}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-medium text-muted-foreground bg-white/50 px-3 py-1 rounded-full">
                Q{currentIndex + 1}
              </span>
            </div>
            <p
              className={`font-display text-2xl font-black leading-snug mb-2 ${subjectConfig.textColor}`}
            >
              {current.questionHindi}
            </p>
            <p className="text-base text-muted-foreground">
              {current.questionEnglish}
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            {current.optionsHindi.map((optHindi, optIdx) => (
              <button
                // biome-ignore lint/suspicious/noArrayIndexKey: options are positional by design
                key={optIdx}
                type="button"
                data-ocid={`quiz.option.button.${optIdx + 1}`}
                onClick={() => handleSelect(optIdx)}
                disabled={selectedIndex !== null}
                className={`${getOptionStyle(optIdx)} ${answerAnimClass[optIdx] ?? ""}`}
              >
                <div className="flex items-start gap-2">
                  <span className="text-xl flex-shrink-0">
                    {getOptionIcon(optIdx)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-sm leading-snug text-foreground">
                      {optHindi}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {current.optionsEnglish[optIdx]}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Next button — appears after answer */}
          <AnimatePresence>
            {selectedIndex !== null && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Button
                  data-ocid="quiz.next.button"
                  onClick={handleNext}
                  size="lg"
                  className="w-full rounded-2xl font-display font-bold bg-primary text-primary-foreground"
                >
                  {currentIndex === total - 1
                    ? "✅ नतीजा देखें (See Result)"
                    : "➡️ अगला सवाल (Next Question)"}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
