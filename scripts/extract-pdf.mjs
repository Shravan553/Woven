import { readdir, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const root = process.cwd();
const file = (await readdir(root)).find((name) => name.toLowerCase().endsWith(".pdf"));
if (!file) throw new Error("Place the source PDF in the project root first.");

const pdf = await getDocument({ data: new Uint8Array(await (await import("node:fs/promises")).readFile(join(root, file))), useSystemFonts: true }).promise;
const pages = [];
for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
  const page = await pdf.getPage(pageNumber);
  const content = await page.getTextContent();
  pages.push({ page: pageNumber, text: content.items.map((item) => item.str).join(" ").replace(/\s+/g, " ").trim() });
}

await mkdir(join(root, "content"), { recursive: true });
await writeFile(join(root, "content", "pdf-pages.json"), JSON.stringify({ source: file, pageCount: pdf.numPages, pages }, null, 2));
console.log(`Extracted ${pages.length} pages from ${file} to content/pdf-pages.json`);
