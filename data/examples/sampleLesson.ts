import type { SampleLesson } from "@/types/lesson";

/**
 * A deliberately small, synthetic example.
 * It demonstrates the content contract without reproducing production lessons.
 */
export const sampleLesson: SampleLesson = {
  id: "SAMPLE_001",
  title: "Asking for a quick review",
  communicationGoal: "Ask someone to look over a short document.",
  context:
    "The intention stays constant, while word choice and formality change with the relationship.",
  expressions: {
    friend: {
      korean: "이거 잠깐 봐줄래?",
      translation: "Could you take a quick look at this?",
      tone: { register: "casual", distance: "close" },
      note: "A compact casual request for an established friendship.",
    },
    manager: {
      korean: "시간 괜찮으실 때 잠깐 검토해 주실 수 있을까요?",
      translation: "When you have time, could you review this briefly?",
      tone: { register: "formal", distance: "respectful" },
      note: "Acknowledges the manager's time and preserves professional distance.",
    },
    partner: {
      korean: "시간 되면 이것 좀 같이 봐줄래?",
      translation: "When you have time, could we look at this together?",
      tone: { register: "casual", distance: "warm" },
      note: "Frames the request collaboratively for a close relationship.",
    },
  },
  quiz: {
    prompt: "Which option best fits a manager?",
    options: [
      "이거 잠깐 봐줄래?",
      "시간 괜찮으실 때 잠깐 검토해 주실 수 있을까요?",
      "야, 지금 이것 좀 봐.",
    ],
    answer: "시간 괜찮으실 때 잠깐 검토해 주실 수 있을까요?",
  },
};

