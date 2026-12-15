import Link from "next/link";
import type { ReactNode } from "react";

import { Footer, Wordmark } from "@/components/site";

import "./docs.css";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="site-header container">
        <Wordmark />
        <Link href="/">← Go home</Link>
      </header>
      <main className="document">{children}</main>
      <Footer />
    </>
  );
}
