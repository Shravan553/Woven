# Ontology Studio

A source-grounded workspace for visualizing and system-designing the ontology and annotation content in the supplied **Unified Ontology Annotation Instructions — Woven by Toyota** PDF. This is a document explorer and information model, not a learning platform.

## Run locally

Requires Node.js 20.9+ and npm.

```powershell
npm install
Copy-Item .env.example .env
npx prisma generate
npm run dev
```

Open http://localhost:3000. The source PDF stays in the project root and is served by `/api/source/pdf`. The source search index lives at `content/pdf-pages.json` and can be rebuilt with `node scripts/extract-pdf.mjs`.

## What the app shows

- **Ontology map:** document sections and label classes, with selectable class detail and attribute value sets.
- **Data model:** a normalized content model for documents, sections, classes, attributes, values, source references, and explicit relationships.
- **Source browser:** full-text search across extracted PDF pages with links to the original PDF at the matching page.

The extracted document has 164 pages and the top-level sections found in the PDF are General Instructions (pp. 1–10), Vehicles (pp. 11–99), Bicycles/Pedestrian (pp. 100–156), and Animals (pp. 157–164). The map presents the class rows and attribute options visible in the source overviews; the full page index remains searchable for the detailed rules.

## Architecture

```mermaid
flowchart LR
  UI[Ontology map · Data model · Source browser] --> API[Next.js route handlers]
  UI --> MODEL[Curated ontology model]
  API --> IDX[Page-aware extracted text index]
  API --> PDF[Original PDF]
  MODEL --> DB[(SQLite / Prisma content schema)]
  IDX --> PDF
```

`src/data/ontology.ts` holds the current verified overview model used by the interface. `scripts/extract-pdf.mjs` extracts page text while preserving page numbers. `src/app/api/search` searches that index, and `src/app/api/source/pdf` serves the original PDF for page-linked reference. `prisma/schema.prisma` defines the normalized persistence model for document content; the UI currently reads the source model and index directly, so database initialization is not required to browse the app.

## Source integrity

Class names, overview descriptions, attribute names, and allowed values shown in the model come from the document’s class overview pages (pp. 13, 102–104, 158–159) and class sections. Citations open the PDF at their numbered page. PDF text extraction can lose table layout across page breaks, so the e-Scooter Turn Signal field is shown without enumerated values until its source row is visually checked. The original PDF remains authoritative. Do not add assumptions as official rules; preserve an explicit source reference for each modeled rule or relationship.

## Extending the model

1. Add a `Section` for each verified top-level heading and exact page range.
2. Add `LabelClass` records from the document overview tables, preserving canonical keys.
3. Normalize each class’s attributes and allowed values; store the source page and whether selection is per scene/task or per frame.
4. Add relationships only where the PDF explicitly defines them, such as `Towed_by`.
5. Store rule excerpts with page-level references and use the source index for detailed passage lookup.
