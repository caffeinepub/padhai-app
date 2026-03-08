import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { type Variants, motion } from "motion/react";
import type { UserProgress } from "../backend.d";
import { ProgressRing } from "../components/ProgressRing";
import { useAllProgress } from "../hooks/useQueries";
import { SUBJECTS } from "../lib/subjects";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.93 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 280, damping: 22 },
  },
};

function getProgressForSubject(
  allProgress: Array<[string, UserProgress]>,
  subject: string,
): UserProgress | null {
  const entry = allProgress.find(([key]) => key === subject);
  return entry ? entry[1] : null;
}

function computeFlashcardPercent(progress: UserProgress | null): number {
  if (!progress) return 0;
  const seen = Number(progress.flashcardsSeen);
  return Math.min(Math.round((seen / 10) * 100), 100);
}

// Large background glyphs — one per subject, visually distinct
const BG_GLYPHS = ["∑", "⚗", "अ", "Z"];

export function HomePage() {
  const navigate = useNavigate();
  const { data: allProgress, isLoading } = useAllProgress();

  return (
    <div className="min-h-screen bg-background">
      {/* ── Header ── */}
      <header className="relative overflow-hidden bg-primary text-primary-foreground">
        {/* Decorative circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          {["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"].map((id, i) => (
            <div
              key={id}
              className="absolute rounded-full opacity-[0.15]"
              style={{
                width: `${28 + (i % 3) * 18}px`,
                height: `${28 + (i % 3) * 18}px`,
                background: "white",
                top: `${(i * 27) % 100}%`,
                left: `${(i * 13) % 100}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-4 py-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="text-5xl float-anim">📚</span>
              {/* Baloo 2 renders Devanagari beautifully at large sizes */}
              <h1 className="font-display text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
                पढ़ाई ऐप
              </h1>
              <span
                className="text-5xl float-anim"
                style={{ animationDelay: "1.1s" }}
              >
                ⭐
              </span>
            </div>
            <p className="text-base md:text-lg opacity-90 font-body font-semibold">
              सीखो, खेलो, आगे बढ़ो! &nbsp;•&nbsp; Learn, Play, Grow!
            </p>
          </motion.div>
        </div>

        {/* Wave bottom edge */}
        <div className="header-wave">
          <svg
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            style={{ display: "block", height: "32px" }}
            aria-hidden="true"
            role="presentation"
          >
            <path
              d="M0,20 C200,40 400,0 600,20 C800,40 1000,0 1200,20 L1200,40 L0,40 Z"
              fill="oklch(0.97 0.02 85)"
            />
          </svg>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h2 className="font-display text-2xl font-bold text-foreground">
            अपना विषय चुनो 🎯
          </h2>
          <p className="text-muted-foreground text-sm mt-1 font-body">
            Choose your subject
          </p>
        </motion.div>

        {/* Subject Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-4 mb-8"
        >
          {SUBJECTS.map((subject, index) => {
            const progress = allProgress
              ? getProgressForSubject(allProgress, subject.key)
              : null;
            const flashPct = computeFlashcardPercent(progress);
            const bestScore = progress ? Number(progress.bestQuizScore) : 0;
            const totalQ = progress ? Number(progress.totalQuestions) : 0;

            return (
              <motion.div
                key={subject.key}
                variants={cardVariants}
                data-ocid={`home.subject.card.${index + 1}`}
                whileHover={{ scale: 1.04, y: -5 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate({ to: `/subject/${subject.key}` })}
                className={`${subject.bgColor} rounded-3xl p-5 cursor-pointer relative overflow-hidden subject-card`}
              >
                {/* Inner shine — top-left light source */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-3xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.08) 40%, transparent 55%)",
                  }}
                />

                {/* Large background glyph */}
                <div
                  className="absolute -bottom-3 -right-3 font-display font-black leading-none select-none pointer-events-none"
                  style={{
                    fontSize: "88px",
                    color: subject.ringColor,
                    opacity: 0.1,
                    lineHeight: 1,
                  }}
                >
                  {BG_GLYPHS[index]}
                </div>

                {/* Emoji with CSS hover pop via .subject-emoji class */}
                <div className="text-4xl mb-3 subject-emoji">
                  {subject.emoji}
                </div>

                {/* Names */}
                <div className="mb-4 relative z-10">
                  <h3
                    className={`font-display text-xl font-extrabold leading-tight ${subject.textColor}`}
                  >
                    {subject.nameHindi}
                  </h3>
                  <p className="text-sm font-semibold opacity-60 text-foreground font-body mt-0.5">
                    {subject.nameEnglish}
                  </p>
                </div>

                {/* Progress ring + score */}
                <div className="flex items-center justify-between relative z-10">
                  {isLoading ? (
                    <Skeleton
                      className="w-12 h-12 rounded-full"
                      data-ocid="home.progress.loading_state"
                    />
                  ) : (
                    <ProgressRing
                      percentage={flashPct}
                      size={52}
                      strokeWidth={5}
                      color={subject.ringColor}
                    >
                      <span
                        className="text-xs font-bold font-body"
                        style={{ color: subject.ringColor }}
                      >
                        {flashPct}%
                      </span>
                    </ProgressRing>
                  )}

                  {totalQ > 0 && bestScore > 0 && (
                    <Badge
                      className="text-xs font-bold px-2 py-1 font-body"
                      style={{
                        background: subject.ringColor,
                        color: "white",
                        border: "none",
                      }}
                    >
                      {bestScore}/{totalQ} ⭐
                    </Badge>
                  )}
                </div>

                {/* Arrow hint — bottom right */}
                <div
                  className="absolute bottom-4 right-4 text-base font-black opacity-30 transition-opacity duration-200"
                  aria-hidden="true"
                  style={{ color: subject.ringColor }}
                >
                  →
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Progress Page Link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Button
            data-ocid="home.progress.link"
            onClick={() => navigate({ to: "/progress" })}
            size="lg"
            className="font-display text-lg font-bold px-8 py-6 rounded-2xl shadow-glow gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            📊 मेरी प्रगति देखें
            <span className="text-sm font-normal opacity-80 font-body">
              My Progress
            </span>
          </Button>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 mt-4 text-muted-foreground text-sm font-body">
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
