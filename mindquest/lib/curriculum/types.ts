export type MultipleChoiceExercise = {
  kind: "mc";
  prompt: string;
  options: string[];
  correctIndex: number;
  feedback?: string;
};

export type ReframeExercise = {
  kind: "reframe";
  prompt: string;
  // Text with one blank, represented by "____"
  unhelpfulThought: string;
  template: string;
  // Acceptable fragments (case-insensitive substring match)
  acceptableAnswers: string[];
  example: string;
};

export type EmotionDragDropExercise = {
  kind: "dragdrop";
  prompt: string;
  // Each item belongs in exactly one bucket.
  buckets: { id: string; label: string }[];
  items: { id: string; label: string; bucketId: string }[];
};

export type BreathingExercise = {
  kind: "breathing";
  prompt: string;
  // Seconds for each phase.
  inhale: number;
  hold: number;
  exhale: number;
  holdEmpty: number;
  cycles: number;
};

export type AudioExercise = {
  kind: "audio";
  prompt: string;
  audioSrc: string;
  durationSec: number;
  reflectionPrompt: string;
};

export type Exercise =
  | MultipleChoiceExercise
  | ReframeExercise
  | EmotionDragDropExercise
  | BreathingExercise
  | AudioExercise;

export type Lesson = {
  id: string;
  worldId: string;
  index: number; // 1-based position in the world
  title: string;
  intro: string; // Shown on lesson intro screen, voiced by Sage
  difficulty: 1 | 2 | 3; // drives XP (10/20/30)
  sensitive?: boolean; // Triggers content warning interstitial (Req 7.6.4)
  contentWarning?: string;
  exercises: Exercise[];
  realLifeApplication: string; // Req 7.2.4
  grantsShield?: boolean;
};

export type World = {
  id: string;
  title: string;
  framework: string;
  description: string;
  lessons: Lesson[];
};

export function xpFor(lesson: Lesson): number {
  return [0, 10, 20, 30][lesson.difficulty];
}
