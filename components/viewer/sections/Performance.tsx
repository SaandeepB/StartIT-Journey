"use client";

import { ArrowUpRight, Check, FileText, Quote } from "lucide-react";
import { useContent } from "../ContentContext";
import { RotationBadge } from "../ProjectBits";
import { Badge } from "@/components/ui/Badge";
import { Block, Label } from "@/components/ui/SectionHeading";
import { Paragraphs, Text } from "@/components/ui/Text";
import { hasText, reviewFor, rotationColor } from "@/lib/content/helpers";
import type { Review } from "@/lib/content/schema";

function ListBlock({ label, icon, items }: { label: string; icon: React.ReactNode; items: string[] }) {
  if (!items.length) return null;
  return (
    <div>
      <Label>{label}</Label>
      <ul className="mt-2.5 space-y-2">
        {items.map((s, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-ink-200">
            <span className="mt-0.5 shrink-0 text-electric-300">{icon}</span>
            <span>
              <Text>{s}</Text>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <article className="card relative flex h-full flex-col overflow-hidden p-6">
      <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: rotationColor(index) }} aria-hidden />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <RotationBadge rotationId={review.rotationId} />
        <span className="text-[11px] text-ink-500">
          <Text>{review.feedbackSource}</Text>
        </span>
      </div>

      <div className="mt-6">
        <div className="eyebrow">Final rating</div>
        <div className="mt-1 flex flex-wrap items-end gap-x-3 gap-y-1">
          <span className="text-4xl font-semibold tracking-tight text-white">
            <Text>{review.rating}</Text>
          </span>
          {hasText(review.ratingScale) && (
            <span className="pb-1 text-xs text-ink-400">
              scale: <Text>{review.ratingScale}</Text>
            </span>
          )}
        </div>
        {review.category && (
          <Badge variant="accent" className="mt-3">
            <Text>{review.category}</Text>
          </Badge>
        )}
      </div>

      {hasText(review.managerFeedback) && (
      <blockquote className="mt-6 rounded-xl border border-white/8 bg-white/[0.03] p-4">
        <Quote className="h-4 w-4 text-violet-300" aria-hidden />
        <div className="mt-2 space-y-2 text-sm leading-relaxed text-ink-200">
          <Paragraphs text={review.managerFeedback} />
        </div>
        <footer className="mt-2 text-[11px] text-ink-500">Manager feedback</footer>
      </blockquote>
      )}

      <div className="mt-6 space-y-6">
        <ListBlock label="Key strengths recognised" icon={<Check className="h-4 w-4" />} items={review.strengths} />
        <ListBlock label="Areas for development" icon={<ArrowUpRight className="h-4 w-4" />} items={review.developmentAreas} />
        <ListBlock label="Supporting examples" icon={<FileText className="h-4 w-4" />} items={review.supportingExamples} />
      </div>
    </article>
  );
}

export function Performance({ part }: { part?: boolean }) {
  const content = useContent();

  return (
    <Block id="performance" part={part}
          eyebrow="Performance & feedback"
          title="Final reviews, in each team's own words."
          intro="Each rotation closed with a formal review. Ratings are shown on their original scale, alongside the feedback and the work that supports it."
        >

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {content.rotations.map((r, i) => {
            const review = reviewFor(content, r.id);
            return review ? (
              <ReviewCard key={r.id} review={review} index={i} />
            ) : (
              <div key={r.id} className="card flex items-center justify-center p-6 text-sm text-ink-500">
                No review recorded for rotation {i + 1} yet.
              </div>
            );
          })}
        </div>

      </Block>
  );
}
