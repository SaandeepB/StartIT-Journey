"use client";

import { motion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import { useContent } from "../ContentContext";
import { scrollToSection } from "../sections";
import { usePresentation } from "../PresentationContext";
import { DecisionBand } from "../Podium";
import { ResumeCard } from "../Resume";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/SectionHeading";
import { Text } from "@/components/ui/Text";
import { hasText, rotationColor, summaryStats } from "@/lib/content/helpers";
import { cn, dateRange } from "@/lib/utils";

export function MiniTimeline({ compact }: { compact?: boolean }) {
  const content = useContent();
  const n = Math.max(content.rotations.length, 1);
  return (
    <div>
      <div className="flex gap-0.5" aria-hidden>
        {content.rotations.map((r, i) => (
          <div key={r.id} className="h-1.5 flex-1 rounded-full" style={{ background: rotationColor(i) }} />
        ))}
      </div>
      <ol className="mt-3 grid grid-cols-1 gap-3" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {content.rotations.map((r, i) => {
          const dates = dateRange(r.startDate, r.endDate, "");
          const label = [dates, r.durationLabel].filter(Boolean).join(" · ");
          return (
            <li key={r.id} className="min-w-0">
              <div className="eyebrow">Rotation {i + 1}</div>
              <div className="mt-1 truncate text-xs font-medium text-white sm:text-sm">
                <Text>{r.teamName}</Text>
              </div>
              {!compact && (
                <div className="mt-0.5 truncate text-[11px] text-ink-400 sm:text-xs">
                  <Text>{label || "[Dates]"}</Text>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const fade = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.08 * i, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] as const } }),
};

/** The storytelling theme and key capabilities (shown beside The Journey heading). */
export function ThemeCard() {
  const { profile } = useContent();
  return (
    <div className="card p-6 sm:p-7">
      <div className="eyebrow">Storytelling theme</div>
      <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
        <Text>{profile.themeTitle}</Text>
      </div>
      <p className="mt-1 text-sm text-ink-400">
        <Text>{profile.themeSubtitle}</Text>
      </p>
      {profile.keyCapabilities.length > 0 && (
        <div className="mt-5">
          <div className="eyebrow">Key capabilities developed</div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {profile.keyCapabilities.map((c, i) => (
              <li key={i} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-ink-200">
                <Text>{c}</Text>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function StatStrip() {
  const content = useContent();
  const stats = summaryStats(content);
  const cells = [
    { label: "Program", value: stats.duration, note: "" },
    { label: "Rotations", value: stats.rotations ? String(stats.rotations) : "", note: "" },
    { label: "Projects", value: stats.projects ? String(stats.projects) : "", note: stats.owned ? `${stats.owned} owned` : "" },
    { label: "Beyond rotations", value: stats.beyond ? String(stats.beyond) : "", note: "" },
  ].filter((c) => hasText(c.value));
  if (cells.length === 0) return null;
  return (
    <dl className="grid grid-cols-2 gap-y-3 border-y border-white/8 py-2.5 sm:grid-cols-4 sm:divide-x sm:divide-white/10 short:hidden">
      {cells.map((c) => (
        <div key={c.label} className="px-0 sm:px-4 sm:first:pl-0">
          <dt className="eyebrow">{c.label}</dt>
          <dd className="mt-1 flex items-baseline gap-2 text-white">
            <span className="text-lg font-semibold">
              <Text>{c.value}</Text>
            </span>
            {c.note && <span className="text-xs text-ink-400">{c.note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Intro() {
  const content = useContent();
  const { profile } = content;
  const presentation = usePresentation();
  const words = profile.headline.trim().split(" ");
  const last = words.pop() ?? "";
  const subtitle = [profile.designation, profile.programName, profile.organization].filter(hasText);

  return (
    <section
      id="intro"
      className={cn(
        "relative overflow-hidden",
        presentation.active ? "pb-0 pt-14" : "pb-12 pt-20 lg:flex lg:min-h-dvh lg:items-center lg:pt-24 short:pt-20",
      )}
    >
      <div className="glow-field" aria-hidden />
      <div className="grid-field" aria-hidden />
      <Container className="relative">
        {/* DOM follows the desktop layout (headline, résumé, actions, decision) so keyboard focus moves top to bottom;
            on phones the order classes lift the decision band to sit right under the headline. */}
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-7">
          <motion.div custom={0} variants={fade} initial="hidden" animate="show" className="max-lg:order-1 lg:col-span-8 lg:row-start-1">
            <div className="flex items-center gap-3">
              {profile.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.photoUrl} alt={profile.name} className="h-10 w-10 rounded-full object-cover object-top ring-1 ring-white/15 sm:h-11 sm:w-11" />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-electric-500/40 to-violet-500/40 text-sm font-semibold text-white ring-1 ring-white/15 sm:h-11 sm:w-11">
                  {profile.name.replace(/[[\]]/g, "").split(" ").map((w) => w[0]).filter(Boolean).slice(0, 2).join("")}
                </div>
              )}
              <div className="min-w-0">
                <div className="font-medium text-white">
                  <Text>{profile.name}</Text>
                </div>
                <div className="text-sm text-ink-400">
                  {subtitle.map((part, i) => (
                    <span key={i}>
                      {i > 0 && <span className="text-ink-600"> · </span>}
                      <Text>{part}</Text>
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <h1 className="mt-6 text-balance text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl short:text-5xl">
              <Text>{words.join(" ")}</Text> <span className="text-gradient"><Text>{last}</Text></span>
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-300 sm:text-lg">
              <Text>{profile.supportingStatement}</Text>
            </p>
          </motion.div>


          <motion.div custom={2} variants={fade} initial="hidden" animate="show" className="max-lg:order-3 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1">
            <ResumeCard />
          </motion.div>

          <motion.div custom={3} variants={fade} initial="hidden" animate="show" className="max-lg:order-4 lg:col-span-8 lg:row-start-2 lg:self-end">
            <StatStrip />
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap short:mt-5">
              {!presentation.active && (
                <ButtonLink href="/present" variant="primary" size="lg" className="max-sm:h-12 max-sm:w-full">
                  <Play className="h-4 w-4" /> Start presentation
                </ButtonLink>
              )}
              <Button
                variant={presentation.active ? "primary" : "secondary"}
                size="lg"
                className="max-sm:h-12 max-sm:w-full"
                onClick={() => (presentation.active ? presentation.next() : scrollToSection("journey"))}
              >
                Explore the journey <ArrowDown className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
          <motion.div custom={1} variants={fade} initial="hidden" animate="show" className="max-lg:order-2 lg:col-span-12 lg:row-start-3">
            <DecisionBand />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
