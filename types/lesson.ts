export type Relationship = "friend" | "manager" | "partner";

export interface SampleExpression {
  korean: string;
  translation: string;
  tone: {
    register: "casual" | "polite" | "formal";
    distance: "close" | "respectful" | "warm";
  };
  note: string;
}

export interface SampleQuiz {
  prompt: string;
  options: string[];
  answer: string;
}

export interface SampleLesson {
  id: string;
  title: string;
  communicationGoal: string;
  context: string;
  expressions: Record<Relationship, SampleExpression>;
  quiz: SampleQuiz;
}

