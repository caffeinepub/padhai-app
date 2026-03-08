import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Flashcard, QuizQuestion, UserProgress } from "../backend.d";
import { useActor } from "./useActor";

export function useSubjects() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["subjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSubjects();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useFlashcards(subject: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Flashcard[]>({
    queryKey: ["flashcards", subject],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFlashcards(subject);
    },
    enabled: !!actor && !isFetching && !!subject,
    staleTime: 60_000,
  });
}

export function useQuizQuestions(subject: string) {
  const { actor, isFetching } = useActor();
  return useQuery<QuizQuestion[]>({
    queryKey: ["quiz", subject],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuizQuestions(subject);
    },
    enabled: !!actor && !isFetching && !!subject,
    staleTime: 60_000,
  });
}

export function useProgress(subject: string) {
  const { actor, isFetching } = useActor();
  return useQuery<UserProgress | null>({
    queryKey: ["progress", subject],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getProgress(subject);
    },
    enabled: !!actor && !isFetching && !!subject,
    staleTime: 10_000,
  });
}

export function useAllProgress() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[string, UserProgress]>>({
    queryKey: ["allProgress"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProgress();
    },
    enabled: !!actor && !isFetching,
    staleTime: 10_000,
  });
}

export function useSaveProgress() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      subject,
      flashcardsSeen,
      quizScore,
      totalQuestions,
    }: {
      subject: string;
      flashcardsSeen: bigint;
      quizScore: bigint;
      totalQuestions: bigint;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.saveProgress(
        subject,
        flashcardsSeen,
        quizScore,
        totalQuestions,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["progress"] });
      queryClient.invalidateQueries({ queryKey: ["allProgress"] });
    },
  });
}
