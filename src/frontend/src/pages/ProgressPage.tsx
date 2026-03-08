import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import type { UserProgress } from "../backend.d";
import { ProgressRing } from "../components/ProgressRing";
import { useAllProgress } from "../hooks/useQueries";
import { SUBJECTS } from "../lib/subjects";

function getProgressForSubject(
  allProgress: Array<[string, UserProgress]>,
  subject: string,
): UserProgress | null {
  const entry = allProgress.find(([key]) => key === subject);
  return entry ? entry[1] : null;
}

const FLASHCARD_TOTAL = 10; // assumed total per subject

export function ProgressPage() {
  const navigate = useNavigate();
  const { data: allProgress, isLoading } = useAllProgress();

  return (
    <div className="min-h-screen bg-background" data-ocid="progress.page">
      {/* Header */}
      <header className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-5 max-w-2xl">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate({ to: "/" })}
              className="rounded-2xl hover:bg-white/20 text-primary-foreground"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="font-display text-2xl font-black">📊 मेरी प्रगति</h1>
              <p className="text-sm opacity-80">My Progress</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 max-w-2xl">
        <div className="space-y-4">
          {SUBJECTS.map((subject, index) => {
            if (isLoading) {
              return (
                <div key={subject.key} data-ocid="progress.loading_state">
                  <Skeleton className="h-32 w-full rounded-3xl" />
                </div>
              );
            }

            const progress = allProgress
              ? getProgressForSubject(allProgress, subject.key)
              : null;

            const seen = progress ? Number(progress.flashcardsSeen) : 0;
            const bestScore = progress ? Number(progress.bestQuizScore) : 0;
            const totalQ = progress ? Number(progress.totalQuestions) : 0;
            const flashPct = Math.min(
              Math.round((seen / FLASHCARD_TOTAL) * 100),
              100,
            );
            const quizPct =
              totalQ > 0 ? Math.round((bestScore / totalQ) * 100) : 0;

            return (
              <motion.div
                key={subject.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${subject.bgColor} rounded-3xl p-5 shadow-card`}
              >
                {/* Subject header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{subject.emoji}</span>
                    <div>
                      <h3
                        className={`font-display text-xl font-black ${subject.textColor}`}
                      >
                        {subject.nameHindi}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {subject.nameEnglish}
                      </p>
                    </div>
                  </div>

                  <ProgressRing
                    percentage={Math.max(flashPct, quizPct)}
                    size={56}
                    strokeWidth={5}
                    color={subject.ringColor}
                  >
                    <span
                      className="text-xs font-bold"
                      style={{ color: subject.ringColor }}
                    >
                      {Math.max(flashPct, quizPct)}%
                    </span>
                  </ProgressRing>
                </div>

                {/* Stats */}
                <div className="space-y-3">
                  {/* Flashcards progress */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-medium text-foreground/80">
                        🃏 फ्लैशकार्ड देखे / Flashcards seen
                      </span>
                      <span className="text-xs font-bold text-foreground">
                        {seen} / {FLASHCARD_TOTAL}
                      </span>
                    </div>
                    <div className="bg-white/50 rounded-full h-2.5">
                      <motion.div
                        className="h-2.5 rounded-full"
                        style={{ backgroundColor: subject.ringColor }}
                        initial={{ width: 0 }}
                        animate={{ width: `${flashPct}%` }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                      />
                    </div>
                  </div>

                  {/* Quiz score */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-foreground/80">
                      🧠 सर्वश्रेष्ठ स्कोर / Best score
                    </span>
                    {totalQ > 0 ? (
                      <div className="flex items-center gap-2">
                        <div className="bg-white/50 rounded-full h-2 w-24">
                          <div
                            className="h-2 rounded-full transition-all duration-1000"
                            style={{
                              backgroundColor: subject.ringColor,
                              width: `${quizPct}%`,
                            }}
                          />
                        </div>
                        <span
                          className="text-xs font-bold"
                          style={{ color: subject.ringColor }}
                        >
                          {bestScore}/{totalQ} ({quizPct}%)
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground italic">
                        अभी तक नहीं • Not yet
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA if not started */}
                {seen === 0 && totalQ === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-3"
                  >
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        navigate({ to: `/subject/${subject.key}` })
                      }
                      className="text-xs font-bold hover:bg-white/40 rounded-xl h-8"
                    >
                      अभी शुरू करें → Start Now
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Overall summary */}
        {allProgress && allProgress.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 bg-card rounded-3xl p-5 shadow-card border border-border"
          >
            <h3 className="font-display text-lg font-black mb-3 text-center">
              🌟 कुल प्रगति / Overall Progress
            </h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="font-display text-3xl font-black text-primary">
                  {allProgress.reduce(
                    (acc, [, p]) => acc + Number(p.flashcardsSeen),
                    0,
                  )}
                </div>
                <div className="text-xs text-muted-foreground">फ्लैशकार्ड देखे</div>
              </div>
              <div>
                <div className="font-display text-3xl font-black text-accent">
                  {
                    allProgress.filter(([, p]) => Number(p.totalQuestions) > 0)
                      .length
                  }
                </div>
                <div className="text-xs text-muted-foreground">क्विज़ दिए</div>
              </div>
              <div>
                <div
                  className="font-display text-3xl font-black"
                  style={{ color: "#2e9e68" }}
                >
                  {allProgress.reduce(
                    (acc, [, p]) => acc + Number(p.bestQuizScore),
                    0,
                  )}
                </div>
                <div className="text-xs text-muted-foreground">कुल सही जवाब</div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="mt-6 text-center">
          <Button
            onClick={() => navigate({ to: "/" })}
            size="lg"
            className="rounded-2xl font-display font-bold bg-primary text-primary-foreground"
          >
            🏠 घर जाएं / Go Home
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 mt-4 text-muted-foreground text-sm">
        <p>
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            className="underline hover:text-primary transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
