"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, ExternalLink, FileUser, Printer } from "lucide-react";
import type { Content, Resume } from "@/lib/content/schema";
import { Button, ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { useContent } from "./ContentContext";
import { compactYears, hasText } from "@/lib/content/helpers";
import { cn } from "@/lib/utils";

function contactHref(c: string): string | undefined {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c)) return `mailto:${c}`;
  if (/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(c)) return c.startsWith("http") ? c : `https://${c}`;
  return undefined;
}

type HeadingLevel = "h1" | "h2";

function SheetHeading({ level, children }: { level: HeadingLevel; children: React.ReactNode }) {
  const Tag = level === "h1" ? "h2" : "h3";
  return <Tag className="mt-5 border-b border-[#1d2433] pb-0.5 text-[0.8em] font-bold uppercase tracking-[0.06em] text-[#0b1220]">{children}</Tag>;
}

/** Text before the first colon renders bold, as on the original résumé. */
function LeadItem({ text }: { text: string }) {
  const i = text.indexOf(":");
  if (i < 0) return <>{text}</>;
  return (
    <>
      <strong className="font-semibold">{text.slice(0, i + 1)}</strong>
      {text.slice(i + 1)}
    </>
  );
}

/**
 * The résumé as a white paper sheet. Sizes are relative to the sheet's font
 * size, so callers set the scale with a single text-[…] class.
 */
export function ResumeSheet({
  resume,
  name,
  className,
  headingLevel = "h1",
}: {
  resume: Resume;
  name: string;
  className?: string;
  /** Use "h2" when the sheet sits inside a page that already has an h1. */
  headingLevel?: HeadingLevel;
}) {
  const contacts = resume.contacts.filter(hasText);
  const Name = headingLevel;
  const showYears = resume.skills.some((s) => hasText(s.years));
  return (
    <article
      className={cn("resume-sheet bg-white text-[#1d2433] shadow-2xl ring-1 ring-black/5", className)}
      aria-label={`${name} — résumé`}
    >
      <header className="text-center">
        <Name className="text-[1.55em] font-bold leading-tight text-[#0b1220]">{name}</Name>
        {contacts.length > 0 && (
          <p className="mt-1 flex flex-wrap justify-center gap-x-2 text-[0.82em] text-[#3b4558]">
            {contacts.map((c, i) => {
              const href = contactHref(c);
              return (
                <span key={i} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>|</span>}
                  {href ? (
                    <a href={href} className="text-[#1f5fbf] underline-offset-2 hover:underline" target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                      {c}
                    </a>
                  ) : (
                    c
                  )}
                </span>
              );
            })}
          </p>
        )}
      </header>

      {resume.experience.length > 0 && (
        <section>
          <SheetHeading level={headingLevel}>Professional experience</SheetHeading>
          {resume.experience.map((r, i) => (
            <div key={i} className="mt-2.5 break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-[0.82em] font-semibold text-[#0b1220]">
                <span>
                  {r.organization}
                  {hasText(r.role) && <>, {r.role}</>}
                </span>
                <span className="whitespace-nowrap">{r.dates}</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-[1.4em] text-[0.8em] leading-snug">
                {r.bullets.filter(hasText).map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {resume.education.length > 0 && (
        <section>
          <SheetHeading level={headingLevel}>Education</SheetHeading>
          {resume.education.map((e, i) => (
            <div key={i} className="mt-2 text-[0.82em]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 font-semibold text-[#0b1220]">
                <span>{e.degree}</span>
                <span className="whitespace-nowrap">{e.dates}</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 italic">
                <span>{e.school}</span>
                {hasText(e.detail) && <span className="not-italic font-semibold">{e.detail}</span>}
              </div>
              {hasText(e.coursework) && (
                <p className="text-[0.97em]">
                  <strong className="font-semibold italic">Coursework:</strong> <span className="italic">{e.coursework}</span>
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {resume.certifications.filter(hasText).length > 0 && (
        <section>
          <SheetHeading level={headingLevel}>Certifications</SheetHeading>
          <p className="mt-1.5 text-[0.8em]">{resume.certifications.filter(hasText).join(" | ")}</p>
        </section>
      )}

      {resume.leadership.filter(hasText).length > 0 && (
        <section>
          <SheetHeading level={headingLevel}>Leadership, teaching &amp; awards</SheetHeading>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-[1.4em] text-[0.8em] leading-snug">
            {resume.leadership.filter(hasText).map((l, i) => (
              <li key={i}>
                <LeadItem text={l} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {resume.skills.length > 0 && (
        <section className="break-inside-avoid">
          <SheetHeading level={headingLevel}>Skill matrix</SheetHeading>
          <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-left text-[0.76em] print:min-w-0">
            <thead>
              <tr className="bg-[#eef2f8] text-[#0b1220]">
                <th className="border border-[#d5dbe6] px-2 py-1 font-semibold">Skill area</th>
                <th className="border border-[#d5dbe6] px-2 py-1 font-semibold">Skills &amp; tools</th>
                {showYears && <th className="border border-[#d5dbe6] px-2 py-1 font-semibold">Years</th>}
                <th className="border border-[#d5dbe6] px-2 py-1 font-semibold">Level</th>
              </tr>
            </thead>
            <tbody>
              {resume.skills.map((s, i) => (
                <tr key={i}>
                  <td className="border border-[#d5dbe6] px-2 py-1 align-top font-semibold text-[#0b1220]">{s.area}</td>
                  <td className="border border-[#d5dbe6] px-2 py-1 align-top">{s.tools}</td>
                  {showYears && <td className="border border-[#d5dbe6] px-2 py-1 align-top whitespace-nowrap">{s.years}</td>}
                  <td className="border border-[#d5dbe6] px-2 py-1 align-top whitespace-nowrap">{s.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </section>
      )}
    </article>
  );
}

/**
 * "Download PDF" when a PDF exists; otherwise "Save as PDF", which opens the
 * résumé page and the browser's print dialog.
 */
export function ResumeDownload({
  resume,
  size = "md",
  variant = "primary",
  newTab = false,
}: {
  resume: Resume;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "ghost";
  newTab?: boolean;
}) {
  if (hasText(resume.pdfUrl)) {
    return (
      <a href={resume.pdfUrl} download target="_blank" rel="noreferrer" className={buttonClasses(variant, size)}>
        <Download className="h-4 w-4" /> Download PDF
      </a>
    );
  }
  return (
    <ButtonLink href="/resume?print=1" variant={variant} size={size} target={newTab ? "_blank" : undefined} rel={newTab ? "noreferrer" : undefined}>
      <Download className="h-4 w-4" /> Save as PDF
    </ButtonLink>
  );
}

/** The standalone /resume page. */
export function ResumePage({ content, autoPrint }: { content: Content; autoPrint?: boolean }) {
  return (
    <div className="min-h-dvh bg-navy-950">
      <header className="no-print sticky top-0 z-20 border-b border-white/8 bg-navy-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-5">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-300 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Portfolio
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => window.print()}>
              <Printer className="h-4 w-4" /> <span className="max-sm:sr-only">Print</span>
            </Button>
            {hasText(content.resume.pdfUrl) ? (
              <ResumeDownload resume={content.resume} size="sm" />
            ) : (
              <Button variant="primary" size="sm" onClick={() => window.print()}>
                <Download className="h-4 w-4" /> Save as PDF
              </Button>
            )}
          </div>
        </div>
      </header>
      <main className="resume-wrap mx-auto max-w-5xl px-3 py-8 sm:px-6 sm:py-12">
        <ResumeSheet
          resume={content.resume}
          name={content.profile.name}
          className="resume-full mx-auto max-w-[8.5in] rounded-sm px-[6%] py-[5%] text-[16px]"
        />
      </main>
      {autoPrint && <AutoPrint />}
    </div>
  );
}

function AutoPrint() {
  // Opened from a "Download PDF" button: open the browser's save-as-PDF dialog once.
  useEffect(() => {
    const t = window.setTimeout(() => window.print(), 400);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}

/* ── Résumé on the portfolio itself: hero card + dialog ─────────────────── */

const ResumeCtx = createContext<{ openResume: () => void }>({ openResume: () => {} });

/**
 * Lets any section open the full résumé in a dialog. With `syncHash`, the
 * dialog opens on load for /#resume and keeps the hash in step while open.
 */
export function ResumeDialogProvider({ children, syncHash = false }: { children: React.ReactNode; syncHash?: boolean }) {
  const content = useContent();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (syncHash && window.location.hash === "#resume") setOpen(true);
  }, [syncHash]);

  const openResume = useCallback(() => {
    setOpen(true);
    if (syncHash) window.history.replaceState(null, "", "#resume");
  }, [syncHash]);
  const close = useCallback(() => {
    setOpen(false);
    if (syncHash && window.location.hash === "#resume") window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, [syncHash]);
  const value = useMemo(() => ({ openResume }), [openResume]);

  return (
    <ResumeCtx.Provider value={value}>
      {children}
      <Dialog open={open} onClose={close} size="lg" label="Résumé">
        <div className="sticky top-0 z-[5] flex h-14 items-center justify-between gap-3 border-b border-white/8 bg-navy-900/90 pl-5 pr-16 backdrop-blur">
          <div className="min-w-0">
            <div className="eyebrow">Résumé</div>
            <div className="truncate text-sm font-medium text-white">{content.profile.name}</div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ResumeDownload resume={content.resume} size="sm" newTab />
            <ButtonLink href="/resume" target="_blank" rel="noreferrer" variant="ghost" size="sm">
              <ExternalLink className="h-4 w-4" /> <span className="max-sm:sr-only">Open as a page</span>
            </ButtonLink>
          </div>
        </div>
        <div className="bg-navy-950 p-3 sm:p-8">
          <ResumeSheet
            resume={content.resume}
            name={content.profile.name}
            headingLevel="h2"
            className="mx-auto max-w-[8.5in] rounded-sm px-[6%] py-[5%] text-[16px] sm:text-[15px]"
          />
        </div>
      </Dialog>
    </ResumeCtx.Provider>
  );
}

export const useResumeDialog = () => useContext(ResumeCtx);

/**
 * Front-page résumé: a legible one-page summary set on paper. The whole sheet
 * opens the full résumé (stretched button), with download / page links below.
 */
export function ResumeCard() {
  const content = useContent();
  const { openResume } = useResumeDialog();
  const { resume, profile } = content;
  const roles = resume.experience.slice(0, 3);
  const edu = resume.education[0];
  const certs = resume.certifications.filter(hasText).length;
  const areas = resume.skills.length;
  if (roles.length === 0 && !edu) return null;

  return (
    <div>
      <div className="group relative">
        <span className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-[2deg] rounded-md bg-ink-300/25" aria-hidden />
        <span className="absolute inset-0 translate-x-3 translate-y-3 rotate-[4deg] rounded-md bg-ink-300/10" aria-hidden />
        <div className="relative rounded-md bg-ink-50 px-6 pb-5 pt-5 text-navy-900 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] ring-1 ring-black/5 transition duration-300 group-focus-within:-translate-y-1 group-focus-within:rotate-0 group-hover:-translate-y-1 group-hover:rotate-0 motion-reduce:translate-none! motion-reduce:transition-none lg:-rotate-[1.5deg]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#2a63de]">Résumé</span>
            <FileUser className="h-4 w-4 text-[#2a63de]" aria-hidden />
          </div>
          <div className="mt-2 text-[22px] font-semibold leading-tight text-[#0b1220]">{profile.name}</div>
          <div className="my-3 h-px bg-[#d7dee9]" />
          <ol className="space-y-2.5">
            {roles.map((r, i) => (
              <li key={i} className={cn("min-w-0", i === 2 && "short:hidden")}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-[13px] font-semibold text-[#0b1220]">{r.role.split(" (")[0]}</span>
                  <span className="shrink-0 font-mono text-[11px] text-[#4b5670]">{compactYears(r.dates)}</span>
                </div>
                <div className="truncate text-[12px] text-[#4b5670]">{r.organization}</div>
              </li>
            ))}
            {edu && (
              <li className="min-w-0 short:hidden">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-[13px] font-semibold text-[#0b1220]">{edu.degree.split(":")[0]}</span>
                  <span className="shrink-0 font-mono text-[11px] text-[#4b5670]">{compactYears(edu.dates)}</span>
                </div>
                <div className="truncate text-[12px] text-[#4b5670]">{edu.school}</div>
              </li>
            )}
          </ol>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#d7dee9] pt-3">
            <button
              type="button"
              onClick={openResume}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[#1f5fbf] after:absolute after:inset-0 after:rounded-md after:content-[''] hover:underline focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-electric-400"
            >
              Open the full résumé <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </button>
            {(certs > 0 || areas > 0) && (
              <span className="text-right text-[11px] text-[#4b5670]">
                {certs > 0 && `${certs} certifications`}
                {certs > 0 && areas > 0 && " · "}
                {areas > 0 && `${areas} skill areas`}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <ResumeDownload resume={resume} size="sm" variant="secondary" newTab />
        <ButtonLink href="/resume" target="_blank" rel="noreferrer" variant="ghost" size="sm">
          <ExternalLink className="h-4 w-4" /> Open as a page
        </ButtonLink>
      </div>
    </div>
  );
}
