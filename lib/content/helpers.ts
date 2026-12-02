import type {
  AiStatus,
  Content,
  Moment,
  Ownership,
  Project,
  Review,
  Rotation,
} from "./schema";

/* ── Rotation identity ───────────────────────────────────────────────────── */

export const ROTATION_COLOR_VARS = ["--color-r1", "--color-r2", "--color-r3"] as const;

export function rotationColor(index: number): string {
  if (index < 0) return "var(--color-ink-500)";
  return `var(${ROTATION_COLOR_VARS[index % 3]})`;
}

export function rotationIndex(content: Content, id: string | undefined): number {
  if (!id) return -1;
  return content.rotations.findIndex((r) => r.id === id);
}

export function rotationById(content: Content, id: string | undefined): Rotation | undefined {
  return content.rotations.find((r) => r.id === id);
}

export function rotationShort(index: number): string {
  return index >= 0 ? `R${index + 1}` : "—";
}

export function rotationName(content: Content, id: string | undefined, fallback = "Across rotations"): string {
  return rotationById(content, id)?.teamName || fallback;
}

export function projectsFor(content: Content, rotationId: string): Project[] {
  return content.projects.filter((p) => p.rotationId === rotationId);
}

export function projectById(content: Content, id: string | undefined): Project | undefined {
  if (!id) return undefined;
  return content.projects.find((p) => p.id === id);
}

export function reviewFor(content: Content, rotationId: string): Review | undefined {
  return content.performance.find((r) => r.rotationId === rotationId);
}

/* ── Labels ──────────────────────────────────────────────────────────────── */

export const OWNERSHIP: Record<Ownership, { label: string; short: string; description: string }> = {
  owned: { label: "Personally owned", short: "Owned", description: "Work I personally owned end to end" },
  contributed: { label: "Contributed to", short: "Contributed", description: "Work where I delivered a defined part" },
  collaborated: { label: "Collaborated on", short: "Collaborated", description: "Joint work with named partners" },
  identified: {
    label: "Identified, not implemented",
    short: "Identified",
    description: "Opportunities I identified but did not implement",
  },
};

export const PROJECT_STATUS: Record<Project["status"], string> = {
  delivered: "Delivered",
  "in-progress": "In progress",
  prototype: "Prototype",
  proposed: "Proposed",
};

export const AI_STATUS: Record<AiStatus, { label: string; description: string }> = {
  idea: { label: "Idea", description: "Use case identified, not yet built" },
  prototype: { label: "Prototype", description: "Working proof of concept, not relied on" },
  pilot: { label: "Pilot", description: "Used by a limited group under evaluation" },
  production: { label: "In production", description: "Relied on in day-to-day work" },
};

export const MOMENT_TYPE = {
  high: { label: "Highs", singular: "High", intro: "Work I am proud of and moments that mattered." },
  low: { label: "Lows & lessons", singular: "Low", intro: "What did not go to plan, and how I adapted." },
  turning: { label: "Turning points", singular: "Turning point", intro: "Moments that changed how I think about the work." },
} as const;

/* ── Rules ───────────────────────────────────────────────────────────────── */

export function isPlaceholder(value: string | undefined): boolean {
  return !!value && /^\s*\[[^\]]*\]\s*$/.test(value);
}

export function hasText(value: string | undefined | null): value is string {
  return !!value && value.trim().length > 0;
}

/* ── Derived data ────────────────────────────────────────────────────────── */

export function summaryStats(content: Content) {
  const real = content.projects.filter((p) => !p.isSample);
  return {
    rotations: content.rotations.length,
    projects: real.length,
    owned: real.filter((p) => p.ownership === "owned").length,
    beyond: content.beyond.filter((b) => b.kind === "activity" && !b.isSample).length,
    duration: content.profile.totalDurationLabel,
  };
}

export function momentsFor(content: Content, rotationId: string): Moment[] {
  return content.moments.filter((m) => m.rotationId === rotationId);
}

export function featuredProjects(content: Content): Project[] {
  const featured = content.projects.filter((p) => p.featured);
  return featured.length ? featured : content.projects.slice(0, 3);
}

/* ── Ranking ─────────────────────────────────────────────────────────────── */

export type RankedRotation = { rotation: Rotation; index: number; rank: number };

/** Rotations that have a rank, ordered 1st → last. */
export function rankedRotations(content: Content): RankedRotation[] {
  return content.rotations
    .map((rotation, index) => ({ rotation, index, rank: rotation.rank ?? NaN }))
    .filter((r) => Number.isFinite(r.rank))
    .sort((a, b) => a.rank - b.rank);
}

export function ordinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  return `${n}${({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th"}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Jul – Dec 2025", or "Jul 2025 – Jan 2026" when the years differ. */
export function shortRange(start: string, end: string): string {
  const a = /^(\d{4})-(\d{2})$/.exec(start ?? "");
  const b = /^(\d{4})-(\d{2})$/.exec(end ?? "");
  if (!a || !b) return "";
  const [sm, em] = [MONTHS[+a[2] - 1], MONTHS[+b[2] - 1]];
  return a[1] === b[1] ? `${sm} – ${em} ${b[1]}` : `${sm} ${a[1]} – ${em} ${b[1]}`;
}

/** True while today's month falls inside the rotation's dates. */
export function isInProgress(rotation: Rotation, now = new Date()): boolean {
  const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  return !!rotation.startDate && !!rotation.endDate && rotation.startDate <= ym && ym <= rotation.endDate;
}

/** "June 2025 – Present" → "2025 – Present"; "August 2021 – July 2023" → "2021 – 2023". */
export function compactYears(dates: string): string {
  return dates.replace(/[A-Za-z]+\.?\s+(\d{4})/g, "$1");
}
