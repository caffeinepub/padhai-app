export interface SubjectConfig {
  key: string;
  nameHindi: string;
  nameEnglish: string;
  emoji: string;
  bgColor: string;
  accentColor: string;
  textColor: string;
  ringColor: string;
}

export const SUBJECTS: SubjectConfig[] = [
  {
    key: "Math",
    nameHindi: "गणित",
    nameEnglish: "Math",
    emoji: "📐",
    bgColor: "bg-math-bg",
    accentColor: "bg-math-accent",
    textColor: "text-math-accent",
    ringColor: "#7c6ef5",
  },
  {
    key: "Science",
    nameHindi: "विज्ञान",
    nameEnglish: "Science",
    emoji: "🔬",
    bgColor: "bg-science-bg",
    accentColor: "bg-science-accent",
    textColor: "text-science-accent",
    ringColor: "#2e9e68",
  },
  {
    key: "Hindi",
    nameHindi: "हिंदी",
    nameEnglish: "Hindi",
    emoji: "📖",
    bgColor: "bg-hindi-bg",
    accentColor: "bg-hindi-accent",
    textColor: "text-hindi-accent",
    ringColor: "#d07030",
  },
  {
    key: "English",
    nameHindi: "अंग्रेज़ी",
    nameEnglish: "English",
    emoji: "🔤",
    bgColor: "bg-english-bg",
    accentColor: "bg-english-accent",
    textColor: "text-english-accent",
    ringColor: "#b0408f",
  },
];

export function getSubjectConfig(key: string): SubjectConfig {
  return (
    SUBJECTS.find((s) => s.key === key) ?? {
      key,
      nameHindi: key,
      nameEnglish: key,
      emoji: "📚",
      bgColor: "bg-muted",
      accentColor: "bg-primary",
      textColor: "text-primary",
      ringColor: "#888",
    }
  );
}
