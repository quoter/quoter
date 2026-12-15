import Image from "next/image";
import Link from "next/link";

import { github, invite, support } from "@/links";

import { Icon } from "./icon";

export function Wordmark() {
  return (
    <Link className="wordmark" href="/#top">
      <Image alt="" height={37} src="/favicon.svg" width={40} />
      Quoter
    </Link>
  );
}

export function InviteButton() {
  return (
    <a className="cta" href={invite}>
      <Image alt="" height={21} src="/discord.svg" width={27} />
      Add to Discord
    </a>
  );
}

export function Header() {
  return (
    <header className="site-header container">
      <Wordmark />
      <nav aria-label="Main">
        <a className="features-link" href="#features">
          How it works
        </a>
        <a href="#faq">FAQ</a>
        <a className="repo" href={github}>
          <Image alt="" height={19} src="/github.svg" width={19} /> GitHub
        </a>
        <a href={support}>Support</a>
        <a className="invite" href={invite}>
          Add to Discord <Icon name="external" />
        </a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer container">
      <Wordmark />
      <nav aria-label="Footer">
        <a href={github}>GitHub</a>
        <a href={support}>Support</a>
        <Link href="/terms">Terms</Link>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </footer>
  );
}
