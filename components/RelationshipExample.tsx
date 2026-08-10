"use client";

import { useState } from "react";
import { sampleLesson } from "@/data/examples/sampleLesson";
import type { Relationship } from "@/types/lesson";
import { Badge } from "@/components/ui/Badge";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const relationships: Relationship[] = ["friend", "manager", "partner"];

export function RelationshipExample() {
  const [relationship, setRelationship] = useState<Relationship>("friend");
  const expression = sampleLesson.expressions[relationship];

  function selectRelationship(nextRelationship: Relationship) {
    setRelationship(nextRelationship);
    trackEvent("sample_relationship_selected", {
      relationship: nextRelationship,
    });
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-s1/90 p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-violet">
            Synthetic architecture example
          </p>
          <h2 className="font-syne text-2xl font-semibold">
            {sampleLesson.communicationGoal}
          </h2>
        </div>
        <Badge variant="violet">Sample only</Badge>
      </div>

      <p className="mb-5 max-w-2xl text-sm leading-7 text-t300">
        {sampleLesson.context}
      </p>

      <div className="mb-5 grid grid-cols-3 gap-2">
        {relationships.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => selectRelationship(item)}
            className={cn(
              "rounded-xl px-3 py-3 text-sm capitalize transition",
              item === relationship
                ? "bg-violet text-s0"
                : "bg-s2 text-t300 hover:text-t100",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-s2 p-5">
        <div className="mb-4 flex flex-wrap gap-2">
          <Badge variant="mint">{expression.tone.register}</Badge>
          <Badge>{expression.tone.distance}</Badge>
        </div>
        <p className="mb-2 text-xl font-semibold text-t100">
          {expression.korean}
        </p>
        <p className="mb-4 text-sm text-t300">{expression.translation}</p>
        <p className="text-sm leading-6 text-t200">{expression.note}</p>
      </div>
    </section>
  );
}
