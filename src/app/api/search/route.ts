import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim().toLowerCase();
  if (!query || query.length < 2) return NextResponse.json({ results: [] });
  const index = JSON.parse(await readFile(join(process.cwd(), "content", "pdf-pages.json"), "utf8")) as { pages: { page: number; text: string }[] };
  const results = index.pages.flatMap(({ page, text }) => {
    const at = text.toLowerCase().indexOf(query);
    if (at < 0) return [];
    const start = Math.max(0, at - 100);
    const end = Math.min(text.length, at + query.length + 180);
    return [{ page, snippet: `${start ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}` }];
  }).slice(0, 24);
  return NextResponse.json({ results });
}
