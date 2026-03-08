# Padhai App

## Current State
New project. No existing backend or frontend code.

## Requested Changes (Diff)

### Add
- Subject selection screen with 4 subjects: Math (गणित), Science (विज्ञान), Hindi (हिंदी), English (अंग्रेजी)
- Flashcard module: per-subject flashcards with bilingual (Hindi + English) content; flip animation; next/previous navigation
- Quiz/MCQ module: per-subject multiple-choice questions with 4 options each; immediate feedback on answer selection; score tracking per quiz session
- Progress tracking: per-subject progress showing how many flashcards viewed and quiz scores achieved; overall progress dashboard
- Sample content: pre-loaded flashcards and MCQ questions for all 4 subjects
- Home/dashboard screen showing all subjects with progress indicators
- Score history: stores last quiz score per subject

### Modify
- None (new project)

### Remove
- None (new project)

## Implementation Plan

### Backend (Motoko)
- Data types: Subject, Flashcard, QuizQuestion (with 4 options + correct answer index), UserProgress (flashcards seen count, quiz scores)
- Store flashcards and questions as stable pre-loaded arrays per subject
- APIs:
  - getSubjects() -> list of subjects
  - getFlashcards(subject) -> list of Flashcard
  - getQuizQuestions(subject) -> list of QuizQuestion
  - saveProgress(subject, flashcardsSeen, quizScore) -> ()
  - getProgress(subject) -> UserProgress
  - getAllProgress() -> list of (Subject, UserProgress)

### Frontend
- Home page: subject cards grid with progress ring/bar, child-friendly icons per subject
- Subject page: two tabs — "Flashcards" and "Quiz"
- Flashcard view: card flip animation showing question/term on front, answer/explanation on back; prev/next navigation; progress indicator (e.g. "3 of 10")
- Quiz view: question displayed with 4 MCQ options; color feedback on correct/wrong; score shown at end; option to retry
- Progress page: bar charts or progress rings per subject showing flashcards viewed % and best quiz score
- Bilingual labels throughout (Hindi primary, English secondary)
- Bright, child-friendly color palette with subject-specific colors
