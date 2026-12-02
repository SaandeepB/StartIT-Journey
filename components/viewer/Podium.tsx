"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Trophy } from "lucide-react";
import { useContent } from "./ContentContext";
import { usePresentation } from "./PresentationContext";
import { Badge } from "@/components/ui/Badge";
import { Paragraphs, Text } from "@/components/ui/Text";
import {
  hasText,
  isInProgress,
  ordinal,
  rankedRotations,
  rotationColor,
  type RankedRotation,
} from "@/lib/content/helpers";
import { cn, dateRange } from "@/lib/utils";

const FALLBACK_TITLE = "The Podium";
const FALLBACK_CONTEXT = "Here is my ranking of the three teams I rotated through, 1st to 3rd.";

/** "1st" with the suffix set small and raised, like a race result. */
export function RankOrdinal({ rank, className }: { rank: number; className?: string }) {
  const text = ordinal(rank);
  const digits = text.replace(/\D+$/, "");
  return (
    <span className={cn("font-semibold tabular-nums leading-none", className)}>
      {digits}
      <span className="ml-0.5 align-super text-[0.45em] font-medium text-ink-200">{text.slice(digits.length)}</span>
    </span>
  );
}

export function RankPill({ rank }: { rank: number }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/15 px-2 py-0.5 font-mono text-[11px] text-ink-100">
      Ranked {ordinal(rank)}
    </span>
  );
}

// Visual order is 2nd · 1st · 3rd, as on a race podium; the DOM stays in rank order.
const ORDER: Record<number, string> = { 1: "order-2", 2: "order-1", 3: "order-3" };
const PLINTH: Record<number, string> = {
  1: "h-[88px] lg:h-[136px] short:h-[102px]",
  2: "h-[64px] lg:h-[104px] short:h-[78px]",
  3: "h-[48px] lg:h-[80px] short:h-[60px]",
};
const RISE_DELAY: Record<number, number> = { 1: 0.7, 2: 0.55, 3: 0.45 };

function Step({ item, linked, now }: { item: RankedRotation; linked: boolean; now: Date | null }) {
  const { rotation, index, rank } = item;
  const color = rotationColor(index);
  const first = rank === 1;
  const delay = RISE_DELAY[rank] ?? 0.4;

  const team = (
    <>
      <span className="sr-only">Ranked {ordinal(rank)}: </span>
      {now && isInProgress(rotation, now) && (
        <Badge variant="outline" className="mt-1.5">
          In progress
        </Badge>
      )}
      <span
        className={cn(
          "mt-1.5 block text-balance font-semibold leading-snug text-white",
          first ? "text-[13px] sm:text-lg lg:text-xl" : "text-[12.5px] sm:text-base lg:text-lg",
          "sm:line-clamp-2",
          linked && "decoration-white/40 underline-offset-4 group-hover:underline",
        )}
      >
        <Text>{rotation.teamName}</Text>
      </span>
      {hasText(rotation.manager) && (
        <span className="mt-1 block text-[11px] leading-snug sm:text-[13px]">
          <span className="block text-ink-400 sm:inline">
            Manager<span className="max-sm:hidden"> · </span>
          </span>
          <span className="text-ink-100">
            <Text>{rotation.manager}</Text>
          </span>
        </span>
      )}
      {hasText(rotation.rankHeadline) && (
        <span className="mt-1 hidden text-[13px] leading-snug text-ink-300 sm:line-clamp-2">
          <Text>{rotation.rankHeadline}</Text>
        </span>
      )}
    </>
  );

  return (
    <li className={cn("flex min-w-0 flex-col justify-end", ORDER[rank] ?? "order-4")}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 0.15, duration: 0.4 }}
        className="relative isolate px-1 text-center"
      >
        {first && (
          <span
            className="pointer-events-none absolute inset-x-0 -top-6 bottom-0 -z-10"
            style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${color} 22%, transparent), transparent)` }}
            aria-hidden
          />
        )}
        {linked ? (
          <a href={`#rank-${rank}`} className="group block rounded-lg py-1">
            {team}
          </a>
        ) : (
          <div className="py-1">{team}</div>
        )}
      </motion.div>
      <div className={cn("relative mt-3 overflow-hidden rounded-t-xl border border-b-0 border-white/10", PLINTH[rank] ?? "h-10")} aria-hidden>
        <motion.span
          className="absolute inset-0 origin-bottom"
          style={{
            background: `linear-gradient(180deg, color-mix(in srgb, ${color} 30%, transparent), color-mix(in srgb, ${color} 6%, transparent))`,
          }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay, duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
        />
        <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: color }} />
        <motion.span
          className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.15, duration: 0.3 }}
        >
          {first && (
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.3 }}
              className="max-lg:hidden short:hidden"
            >
              <Trophy className="h-5 w-5 text-ink-100" />
            </motion.span>
          )}
          <RankOrdinal rank={rank} className={first ? "text-3xl lg:text-5xl short:text-4xl" : "text-2xl lg:text-4xl short:text-3xl"} />
        </motion.span>
      </div>
    </li>
  );
}

export function Podium({ linked = true }: { linked?: boolean }) {
  const content = useContent();
  const ranked = rankedRotations(content).slice(0, 3);
  // "In progress" depends on the visitor's clock, so decide it after hydration.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  if (ranked.length === 0) return null;
  return (
    <div data-podium>
      <ol aria-label="My ranking, 1st to 3rd" className="grid grid-cols-[1fr_1.15fr_1fr] items-end gap-2 sm:gap-3">
        {ranked.map((item) => (
          <Step key={item.rotation.id} item={item} linked={linked} now={now} />
        ))}
      </ol>
      <div className="h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" aria-hidden />
    </div>
  );
}

/** Front-page band: the question leadership is answering, with the podium as the answer. */
export function DecisionBand() {
  const content = useContent();
  const presentation = usePresentation();
  if (rankedRotations(content).length === 0) return null;
  const title = hasText(content.decision.title) ? content.decision.title : FALLBACK_TITLE;
  const context = hasText(content.decision.context) ? content.decision.context : FALLBACK_CONTEXT;

  const why = presentation.active ? (
    <button
      type="button"
      onClick={() => presentation.goTo(4)}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-electric-300 hover:text-white"
    >
      Why this ranking <ArrowDown className="h-4 w-4" />
    </button>
  ) : (
    <a href="#ranking" className="inline-flex items-center gap-1.5 text-sm font-medium text-electric-300 hover:text-white">
      Why this ranking <ArrowDown className="h-4 w-4" />
    </a>
  );

  return (
    <section
      aria-labelledby="decision-title"
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.045] to-white/[0.01] px-4 pb-5 pt-5 sm:rounded-3xl sm:px-8 sm:pt-7 lg:pb-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4 lg:row-start-1">
          <div className="eyebrow flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-400" aria-hidden />
            The decision to be made
          </div>
          <h2 id="decision-title" className="mt-2 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            <Text>{title}</Text>
          </h2>
        </div>
        <div className="mt-5 lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-end">
          <Podium linked={!presentation.active} />
        </div>
        <div className="mt-5 lg:col-span-4 lg:row-start-2 lg:mt-3 lg:pb-7">
          <p className="text-sm leading-relaxed text-ink-300 sm:text-[15px]">
            <Text>{context}</Text>
          </p>
          {hasText(content.proposedRole.roleTitle) && (
            <div className="mt-3 hidden sm:block">
              <div className="eyebrow">Target role</div>
              <div className="mt-1 text-sm font-medium text-white">
                <Text>{content.proposedRole.roleTitle}</Text>
              </div>
            </div>
          )}
          <div className="mt-3">{why}</div>
        </div>
      </div>
    </section>
  );
}

/** What's Next: the full reasoning behind each place on the podium. */
export function RankingReasons() {
  const content = useContent();
  const ranked = rankedRotations(content);
  if (ranked.length === 0) return null;
  return (
    <div id="ranking" className="mt-14 scroll-mt-24">
      <div className="eyebrow">The decision to be made</div>
      <h3 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">The podium, and why</h3>
      <ol className="mt-6 space-y-3">
        {ranked.map(({ rotation, index, rank }) => {
          const dates = dateRange(rotation.startDate, rotation.endDate, "");
          return (
            <li
              key={rotation.id}
              id={`rank-${rank}`}
              className="rank-reason card relative grid scroll-mt-28 grid-cols-[auto_1fr] gap-x-5 gap-y-2 overflow-hidden p-5 sm:grid-cols-[88px_minmax(0,16rem)_1fr] sm:p-6"
            >
              <span className="absolute inset-y-0 left-0 w-[3px]" style={{ background: rotationColor(index) }} aria-hidden />
              <RankOrdinal rank={rank} className="font-mono text-4xl text-white" />
              <div className="min-w-0">
                <div className="eyebrow">
                  Rotation {index + 1}
                  {dates && <> · {dates}</>}
                </div>
                <div className="mt-1 text-lg font-semibold leading-snug text-white">
                  <Text>{rotation.teamName}</Text>
                </div>
              </div>
              {hasText(rotation.rankReason) && (
                <div className="col-span-2 max-w-prose space-y-2 text-[15px] leading-relaxed text-ink-200 sm:col-span-1">
                  <Paragraphs text={rotation.rankReason} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
