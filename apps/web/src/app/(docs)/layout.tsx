import type { ReactNode } from "react";

import { Footer, Header } from "@/components/site";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header docs />
      <main className="document mx-auto mt-12 mb-20 w-9/10 max-w-184 wrap-anywhere">
        {children}
      </main>
      <Footer docs />
    </>
  );
}
