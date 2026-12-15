import Image from "next/image";
import type { ReactNode, Ref } from "react";
import { useState } from "react";

import { Icon } from "../icon";

const userColors = {
  Quoter: "text-[#f4f4f6]",
  miso: "text-[#ffb570]",
  nova: "text-[#c2a0ff]",
  pip: "text-[#76dbac]",
};

const chatSurface =
  "overflow-hidden rounded-xl border border-white/11 bg-chat text-left text-[15px] leading-[1.32] font-[450] text-[#e4e4e7] scheme-dark lg:text-[17px]";

const avatarSizes = {
  command: "size-4 lg:size-[17px]",
  menu: "w-[clamp(19px,6cqw,25px)]",
  message: "mt-0.5 size-[33px] lg:size-10.5",
};

type User = keyof typeof userColors;
type Author = Exclude<User, "Quoter">;
export interface Quote {
  author: Author;
  id: number;
  text: string;
}
export interface Example extends Quote {
  photo: "glacier" | "summit" | "sunset";
  reaction: string;
  count: number;
}

function Avatar({
  user,
  variant = "message",
}: {
  user: User;
  variant?: keyof typeof avatarSizes;
}) {
  return (
    <Image
      alt=""
      className={`flex-none rounded-full ${avatarSizes[variant]}`}
      height={42}
      src={`/avatars/${user.toLowerCase()}.svg`}
      width={42}
    />
  );
}

export function Channel({
  children,
  padding,
}: {
  children: ReactNode;
  padding: string;
}) {
  return (
    <div
      className={`${chatSurface} shadow-channel min-h-[318px] [--embed-width:fit-content] [--poster-width:268px] lg:min-h-[360px] lg:rounded-[17px]`}
    >
      <div className="flex h-11 items-center gap-4.5 border-b border-white/8 px-3.5 text-[#bcbcc3] lg:h-[55px] lg:px-5.25">
        <Icon className="size-6 text-[#92939b]" name="tag" />
        <strong className="mr-auto -ml-2.5 font-bold text-[#f3f3f6]">
          general
        </strong>
        <Icon name="bell" />
        <Icon name="pin" />
        <Icon name="search" />
      </div>
      <div aria-live="polite" className={`px-3 pb-4 lg:px-5.5 ${padding}`}>
        {children}
      </div>
    </div>
  );
}

export function MessageCard({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${chatSurface} shadow-message motion-safe:animate-arrive w-9/10 max-w-[418px] px-3 py-4 lg:rounded-[15px] lg:px-4.75 lg:pt-5.25 lg:pb-5.5`}
    >
      {children}
    </div>
  );
}

export function Message({
  user,
  children,
}: {
  user: User;
  children: ReactNode;
}) {
  const bot = user === "Quoter";
  return (
    <div className="flex items-start gap-2.5 lg:gap-3.75">
      <Avatar user={user} />
      <div className="min-w-0 flex-1">
        <div className="mb-0.5 flex items-center gap-1.5">
          <b className={`font-[650] ${userColors[user]}`}>{user}</b>
          {bot && (
            <span className="rounded-sm bg-[#5965f2] px-1 text-[10px] leading-4 font-[750] text-white">
              APP
            </span>
          )}
          <span className="ml-0.75 text-[11.5px] text-[#a3a3ae] lg:text-[12px]">
            Today at {bot ? "9:42" : "9:41"} PM
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Reaction({
  emoji,
  count,
  selected = false,
}: {
  emoji: string;
  count: number;
  selected?: boolean;
}) {
  const [active, setActive] = useState(selected);
  return (
    <button
      aria-label={`React with ${emoji}`}
      aria-pressed={active}
      className="inline-flex items-center gap-1.5 rounded-[9px] border border-transparent bg-[#2d2d32] px-2 py-0.75 text-[15px] hover:border-[#aaa] aria-pressed:border-[#6e79ff] aria-pressed:bg-[#35385f]"
      onClick={() => setActive(!active)}
      type="button"
    >
      {emoji}{" "}
      <b className="text-[14px] font-semibold">
        {count + Number(active) - Number(selected)}
      </b>
    </button>
  );
}

export function OriginalMessage({ quote }: { quote: Example }) {
  return (
    <Message user={quote.author}>
      {quote.text}
      <div className="mt-1.5 flex gap-1.25">
        <Reaction count={quote.count} emoji={quote.reaction} selected />
        <Reaction count={3} emoji="⭐" />
      </div>
    </Message>
  );
}

function Reply({
  quote,
  command,
  children,
}: {
  quote: Quote;
  command: string;
  children: ReactNode;
}) {
  const user = quote.author === "nova" ? "pip" : "nova";
  return (
    <>
      <div className="mb-1.5 ml-3.75 flex items-center gap-1 text-[12px] font-medium text-[#a5a5ae] not-first:mt-5 lg:ml-5.25 lg:gap-1.25 lg:text-[14px]">
        <span
          aria-hidden="true"
          className="mt-2.25 mr-0.75 h-[13px] w-[21px] rounded-tl-md border-t-2 border-l-2 border-[#49494f] lg:w-7"
        />
        <Avatar user={user} variant="command" />
        <b className={userColors[user]}>{user}</b> used{" "}
        <span className="rounded-sm bg-[#5865f247] px-1 font-semibold text-[#c2c7ff]">
          {command}
        </span>
      </div>
      <Message user="Quoter">{children}</Message>
    </>
  );
}

function Embed({
  children,
  saved = false,
}: {
  children: ReactNode;
  saved?: boolean;
}) {
  const accent = saved ? "border-[#57f287]" : "border-[#3498db]";
  return (
    <div
      className={`mt-1.25 w-[var(--embed-width,100%)] max-w-full rounded-[5px] border-l-4 bg-[#29292d] px-2.75 py-2.5 text-[14px] inset-ring inset-ring-white/5 lg:pt-3.25 lg:pr-4.25 lg:pb-3.5 lg:pl-3.25 lg:text-[15px] ${accent}`}
    >
      {children}
    </div>
  );
}

function EmbedFooter({ children }: { children: ReactNode }) {
  return (
    <small className="mt-2.5 block text-[11.5px] font-[550] lg:text-[12.5px]">
      {children}
    </small>
  );
}

export function SavedQuote({ quote }: { quote: Quote }) {
  return (
    <Reply command="Quote This" quote={quote}>
      <Embed saved>
        <strong className="mb-1.5 block text-[15px] text-[#f4f4f6] lg:text-[17px]">
          ✅ Created a new quote
        </strong>
        <div>
          “{quote.text}” - {quote.author}
        </div>
        <EmbedFooter>Quote #{quote.id}</EmbedFooter>
      </Embed>
    </Reply>
  );
}

export function RandomQuote({
  quote,
  onOriginal,
  originalRef,
}: {
  quote: Quote;
  onOriginal: () => void;
  originalRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <Reply command="/quote" quote={quote}>
      <Embed>
        <b className="mb-1.5 block text-[#f4f4f6]">{quote.author}</b>
        <div>“{quote.text}”</div>
        <button
          className="text-chat-link my-0.75 block border-l-4 border-[#55555c] pl-2.5 text-left hover:underline"
          onClick={onOriginal}
          ref={originalRef}
          type="button"
        >
          Original Message
        </button>
        <EmbedFooter>
          Quote #{quote.id} (random) &nbsp;•&nbsp; Today at 9:41 PM
        </EmbedFooter>
      </Embed>
    </Reply>
  );
}

export function Poster({ quote }: { quote: Example }) {
  return (
    <Reply command="/inspire" quote={quote}>
      <div className="@container relative mt-1.5 aspect-3/2 w-[var(--poster-width,318px)] max-w-full overflow-hidden rounded-md text-center font-[Georgia,serif] leading-[1.1] font-normal text-[#101217]">
        <Image
          alt=""
          className="object-cover"
          fill
          sizes="(max-width: 480px) 72vw, 318px"
          src={`/posters/${quote.photo}.webp`}
        />
        <i
          className={`absolute top-[10%] left-[8%] w-[84%] text-[4.6cqw] not-italic text-shadow-[0_0_5px_#ffffffb0] ${quote.photo === "glacier" ? "text-right" : ""}`}
        >
          “{quote.text}”
        </i>
        <span className="absolute right-[6%] bottom-[6%] text-[3.9cqw] text-white text-shadow-[0_1px_3px_#101217]">
          - {quote.author}
        </span>
      </div>
    </Reply>
  );
}

const menuSurface =
  "absolute rounded-[11px] text-[clamp(13px,3.7cqw,16px)] leading-[1.2] font-[540] shadow-menu";
const menuItem =
  "flex h-[33px] items-center justify-between rounded-md px-1.25 xs:h-[39px] xs:px-2.5";

export function MessageMenu({
  quote,
  onSave,
}: {
  quote: Quote;
  onSave: () => void;
}) {
  return (
    <div className="xs:pb-[165px] @container relative w-[92%] max-w-[438px] pb-35">
      <div
        className={`${chatSurface} shadow-message px-3 pt-4 pb-7.25 lg:rounded-[15px] lg:px-5 lg:pt-5.25`}
      >
        <Message user={quote.author}>{quote.text}</Message>
      </div>
      <div
        aria-hidden="true"
        className={`${menuSurface} bg-menu xs:left-[8%] xs:w-[43%] bottom-2.25 left-[4%] w-[44%] border border-white/13 p-1.75 text-[#e4e4e8]`}
      >
        <span className={menuItem}>
          Reply <Icon name="back" />
        </span>
        <span className={menuItem}>
          Forward <Icon name="arrow" />
        </span>
        <span className={`${menuItem} bg-[#36363d] text-white`}>
          Apps{" "}
          <b className="font-[sans-serif] text-[26px] leading-none font-normal">
            ›
          </b>
        </span>
        <span className={menuItem}>
          Copy Text <Icon name="copy" />
        </span>
      </div>
      <button
        className={`${menuSurface} group border-menu xs:bottom-12.5 xs:left-[51%] xs:w-[42%] bottom-[43px] left-[48%] flex w-[49%] items-center gap-[2.4cqw] border-6 bg-[#5663e9] px-[2.7cqw] py-2.25 text-white hover:bg-[#4352d0]`}
        onClick={onSave}
        type="button"
      >
        <Avatar user="Quoter" variant="menu" />
        Quote This
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-2 -bottom-5.25 w-8.5 drop-shadow-[1px_2px_1px_#11214138] group-hover:opacity-0"
          viewBox="0 0 38 44"
        >
          <path
            d="M3 3 32 22l-12 2 8 13-7 4-8-14-7 10Z"
            fill="white"
            stroke="#172036"
            strokeLinejoin="round"
            strokeWidth="2.8"
          />
        </svg>
      </button>
    </div>
  );
}
