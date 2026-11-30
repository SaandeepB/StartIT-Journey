"use client";

import { Block } from "@/components/ui/SectionHeading";
import { ReviewGrid } from "./Performance";

export function Growth() {
  return (
    <Block
      id="growth"
      number="04"
      eyebrow="Growth & Feedback"
      title="How each team saw my work."
      intro="Each rotation ends with a formal evaluation. Ratings are shown as written, alongside the manager's feedback, the strengths and development areas they named, and the work behind them."
    >
      <ReviewGrid />
    </Block>
  );
}
