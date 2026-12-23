import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const pdf = (await readdir(process.cwd())).find((name) => name.toLowerCase().endsWith(".pdf"));
  if (!pdf) return new Response("Source PDF not found", { status: 404 });
  const file = await readFile(join(process.cwd(), pdf));
  return new Response(file, { headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${pdf.replaceAll('"', "")}"`, "Content-Length": String(file.byteLength), "Cache-Control": "public, max-age=3600" } });
}
