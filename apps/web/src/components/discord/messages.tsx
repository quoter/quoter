import Image from "next/image";
import type { ReactNode, Ref } from "react";
import { useState } from "react";

import { Icon } from "../icon";

import "./messages.css";

type Author = "miso" | "nova" | "pip";
type User = Author | "Quoter";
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

function Avatar({ user }: { user: User }) {
  return (
    <Image
      alt=""
      className="avatar"
      height={42}
      src={`/avatars/${user.toLowerCase()}.svg`}
      width={42}
    />
  );
}

export function Channel({ children }: { children: ReactNode }) {
  return (
    <div className="channel">
      <div className="channel-head">
        <Icon name="tag" />
        <strong>general</strong>
        <Icon name="bell" />
        <Icon name="pin" />
        <Icon name="search" />
      </div>
      <div aria-live="polite" className="chat">
        {children}
      </div>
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
    <div className="message">
      <Avatar user={user} />
      <div className="msg-body">
        <div className="metadata">
          <b className={user}>{user}</b>
          {bot && <span className="app-badge">APP</span>}
          <span className="timestamp">Today at {bot ? "9:42" : "9:41"} PM</span>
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
      onClick={() => setActive(!active)}
      type="button"
    >
      {emoji} <b>{count + Number(active) - Number(selected)}</b>
    </button>
  );
}

export function OriginalMessage({ quote }: { quote: Example }) {
  return (
    <Message user={quote.author}>
      {quote.text}
      <div className="reactions">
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
      <div className="invocation">
        <Avatar user={user} />
        <b className={user}>{user}</b> used <span>{command}</span>
      </div>
      <Message user="Quoter">{children}</Message>
    </>
  );
}

export function SavedQuote({ quote }: { quote: Quote }) {
  return (
    <Reply command="Quote This" quote={quote}>
      <div className="embed saved">
        <strong>✅ Created a new quote</strong>
        <div>
          “{quote.text}” - {quote.author}
        </div>
        <small>Quote #{quote.id}</small>
      </div>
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
      <div className="embed">
        <b>{quote.author}</b>
        <div>“{quote.text}”</div>
        <button onClick={onOriginal} ref={originalRef} type="button">
          Original Message
        </button>
        <small>Quote #{quote.id} (random) &nbsp;•&nbsp; Today at 9:41 PM</small>
      </div>
    </Reply>
  );
}

export function Poster({ quote }: { quote: Example }) {
  return (
    <Reply command="/inspire" quote={quote}>
      <div className={`picture ${quote.photo}`}>
        <Image
          alt=""
          fill
          sizes="(max-width: 480px) 72vw, 318px"
          src={`/posters/${quote.photo}.webp`}
        />
        <i>“{quote.text}”</i>
        <span>- {quote.author}</span>
      </div>
    </Reply>
  );
}

export function MessageMenu({
  quote,
  onSave,
}: {
  quote: Quote;
  onSave: () => void;
}) {
  return (
    <div className="menu-stage">
      <div className="clipping">
        <Message user={quote.author}>{quote.text}</Message>
      </div>
      <div aria-hidden="true" className="context">
        <span>
          Reply <Icon name="back" />
        </span>
        <span>
          Forward <Icon name="arrow" />
        </span>
        <span className="apps">
          Apps <b>›</b>
        </span>
        <span>
          Copy Text <Icon name="copy" />
        </span>
      </div>
      <button className="quote-menu" onClick={onSave} type="button">
        <Avatar user="Quoter" />
        Quote This
        <svg aria-hidden="true" className="cursor" viewBox="0 0 38 44">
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
