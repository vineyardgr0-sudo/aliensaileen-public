import { sampleLesson } from "@/data/examples/sampleLesson";
import type { Relationship, SampleExpression } from "@/types/lesson";

export function getSampleExpression(
  relationship: Relationship,
): SampleExpression {
  return sampleLesson.expressions[relationship];
}

