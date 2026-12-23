import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ontology Studio — Woven annotation system map",
  description: "Explore the classes, attributes, relationships, and source pages in the Woven annotation ontology.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
