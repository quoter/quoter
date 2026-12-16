import Image from "next/image";
import Link from "next/link";

import { github, invite, support } from "@/links";

import { Icon } from "./icon";

export function Wordmark({ compact = false }: { compact?: boolean }) {
  const size = compact
    ? "md:text-[29px]"
    : "max-[366px]:text-[22px] md:gap-2.5 md:text-[34px]";
  return (
    <Link
      className={`flex items-center gap-1.75 font-display text-[26px] leading-none font-extrabold tracking-[-0.012em] md:font-[820] md:tracking-tight ${size}`}
      href="/#top"
    >
      <Image
        alt=""
        className="h-auto w-[1.15em]"
        height={37}
        src="/favicon.svg"
        width={40}
      />
      Quoter
    </Link>
  );
}

export const primaryButton =
  "inline-flex items-center justify-center gap-3.25 rounded-full bg-action px-5.75 py-3.5 text-[1.0625rem] font-[750] text-white shadow-action hover:bg-[#1e4edd] motion-safe:transition motion-safe:duration-180 motion-safe:hover:-translate-y-0.75 sm:px-6.75 sm:py-4.25 sm:text-[1.1875rem]";

export function InviteButton() {
  return (
    <a className={primaryButton} href={invite}>
      <Image
        alt=""
        className="w-5.75 sm:h-5.25 sm:w-6.75"
        height={21}
        src="/discord.svg"
        width={27}
      />
      Add to Discord
    </a>
  );
}

const navLink = "underline-offset-4 hover:underline";

function Navigation() {
  return (
    <nav
      aria-label="Main"
      className="flex items-center gap-5 text-sm/[1.45] font-bold md:gap-[clamp(18px,3vw,34px)] md:text-base/[1.45]"
    >
      <a
        aria-label="Quoter on GitHub"
        className="-mx-2.5 grid size-11 place-items-center rounded-full hover:bg-white/40"
        href={github}
        title="Quoter on GitHub"
      >
        <Image alt="" height={22} src="/github.svg" width={22} />
      </a>
      <a className={navLink} href={support}>
        Support
      </a>
      <a
        className="hidden items-center gap-1.75 rounded-full bg-[#ffffffca] px-5.25 py-3 text-[0.9375rem] text-[#143470] hover:bg-white md:inline-flex"
        href={invite}
      >
        Add to Discord <Icon className="h-[1.16em] w-4" name="external" />
      </a>
    </nav>
  );
}

export function Header({ docs = false }: { docs?: boolean }) {
  return (
    <header className="mx-auto flex h-18 w-9/10 max-w-265 items-center justify-between sm:h-20 md:h-26.5">
      <Wordmark />
      {docs ? <Link href="/">← Go home</Link> : <Navigation />}
    </header>
  );
}

export function Footer({ docs = false }: { docs?: boolean }) {
  return (
    <footer
      className={`mx-auto flex w-9/10 max-w-260 flex-col items-center justify-between gap-5.5 pt-6 pb-8.75 sm:flex-row sm:pt-5.5 sm:pb-11.5 ${docs ? "border-t-2 border-divider" : ""}`}
    >
      <div className="flex flex-col items-center gap-1.75 sm:items-start sm:gap-2.25">
        <Wordmark compact />
        <span className="text-sm/[1.45] text-[#536888] sm:text-[0.9375rem]">
          Made by{" "}
          <a
            className="font-bold text-link underline-offset-4 hover:underline"
            href="https://nickoates.com"
          >
            Nick Oates
          </a>
        </span>
      </div>
      <nav
        aria-label="Footer"
        className="flex items-center gap-5 text-[0.9375rem] font-[650] sm:gap-4 sm:text-sm/[1.45] md:gap-[clamp(18px,3vw,34px)] md:text-base/[1.45]"
      >
        <a className={navLink} href={github}>
          GitHub
        </a>
        <a className={navLink} href={support}>
          Support
        </a>
        <Link className={navLink} href="/terms">
          Terms
        </Link>
        <Link className={navLink} href="/privacy">
          Privacy
        </Link>
      </nav>
    </footer>
  );
}
