import Link from "next/link";

import { primaryButton, Wordmark } from "@/components/site";

export default function NotFound() {
  return (
    <main className="grid min-h-svh content-center justify-items-center gap-8 bg-linear-to-b from-[#92c9ff] to-[#d5ebff] p-4 text-center">
      <Wordmark />
      <h1>404 — That page doesn’t exist.</h1>
      <Link className={primaryButton} href="/">
        Go home
      </Link>
    </main>
  );
}
