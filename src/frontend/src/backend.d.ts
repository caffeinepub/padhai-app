import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Flashcard {
    termEnglish: string;
    answerEnglish: string;
    answerHindi: string;
    termHindi: string;
}
export interface UserProgress {
    flashcardsSeen: bigint;
    bestQuizScore: bigint;
    totalQuestions: bigint;
}
export interface UserProfile {
    name: string;
}
export interface QuizQuestion {
    optionsEnglish: Array<string>;
    correctAnswerIndex: bigint;
    questionHindi: string;
    questionEnglish: string;
    optionsHindi: Array<string>;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllProgress(): Promise<Array<[string, UserProgress]>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFlashcards(subject: string): Promise<Array<Flashcard>>;
    getProgress(subject: string): Promise<UserProgress | null>;
    getQuizQuestions(subject: string): Promise<Array<QuizQuestion>>;
    getSubjects(): Promise<Array<string>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveProgress(subject: string, flashcardsSeen: bigint, quizScore: bigint, totalQuestions: bigint): Promise<void>;
}
