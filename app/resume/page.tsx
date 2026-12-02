import type { Metadata } from "next";
import { getContent } from "@/lib/content/store";
import { ResumePage } from "@/components/viewer/Resume";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent();
  return { title: { absolute: `${content.profile.name} — Résumé` } };
}

export default async function Resume({ searchParams }: { searchParams: Promise<{ print?: string }> }) {
  const [content, params] = await Promise.all([getContent(), searchParams]);
  return <ResumePage content={content} autoPrint={params.print === "1"} />;
}
