import Link from "next/link";

import { Wordmark } from "@/components/site";

export default function NotFound() {
  return (
    <main className="missing">
      <Wordmark />
      <h1>404 — That page doesn’t exist.</h1>
      <Link className="cta" href="/">
        Go home
      </Link>
    </main>
  );
}
