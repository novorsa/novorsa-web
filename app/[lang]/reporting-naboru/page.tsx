import type { Metadata } from "next";
import { CaseHr } from "@/components/marketing/CaseHr";
import { langFrom, pageMetadata, type LangParams } from "@/lib/seo";

export async function generateMetadata(props: LangParams): Promise<Metadata> {
  return pageMetadata(await langFrom(props), "caseHr");
}

export default async function CaseHrPage(props: LangParams) {
  return <CaseHr lang={await langFrom(props)} />;
}
