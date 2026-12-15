"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ReactNode } from "react";

import {
  Channel,
  MessageCard,
  MessageMenu,
  OriginalMessage,
  Poster,
  RandomQuote,
  SavedQuote,
} from "./discord/messages";
import type { Example, Quote } from "./discord/messages";
import { Icon } from "./icon";

const miso: Example = {
  author: "miso",
  count: 6,
  id: 42,
  photo: "summit",
  reaction: "😭",
  text: "i’m not late, i’m on side quests",
};
const nova: Example = {
  author: "nova",
  count: 8,
  id: 17,
  photo: "sunset",
  reaction: "💀",
  text: "my sleep schedule is a group project",
};
const pip: Example = {
  author: "pip",
  count: 5,
  id: 81,
  photo: "glacier",
  reaction: "🍿",
  text: "the horrors persist but so do the snacks",
};
const samples = [nova, miso, pip];
const menuQuote: Quote = {
  author: "nova",
  id: 82,
  text: "i’m on 2% and so is my phone",
};
const channelPadding = {
  Recall: "pt-11.5",
  Save: "pt-4 lg:pt-5.5",
  Share: "pt-3.75",
};
const modes = [
  { icon: "save", label: "Save" },
  { icon: "shuffle", label: "Recall" },
  { icon: "image", label: "Share" },
] as const;

export function HeroDemo() {
  const [mode, setMode] = useState<(typeof modes)[number]["label"]>("Save");
  const save = useRef<HTMLButtonElement>(null);
  function showOriginal() {
    setMode("Save");
    save.current?.focus({ preventScroll: true });
  }
  return (
    <div
      className="relative min-w-0 max-md:w-full max-md:max-w-[465px]"
      data-nosnippet
    >
      <Image
        alt=""
        className="pointer-events-none absolute right-1.75 bottom-full w-[131px] md:right-3 md:w-40 lg:w-[198px]"
        height={88}
        src="/art/plane.svg"
        width={198}
      />
      <Channel padding={channelPadding[mode]}>
        {mode === "Save" && (
          <>
            <OriginalMessage quote={miso} />
            <SavedQuote quote={miso} />
          </>
        )}
        {mode === "Recall" && (
          <RandomQuote onOriginal={showOriginal} quote={miso} />
        )}
        {mode === "Share" && <Poster quote={miso} />}
      </Channel>
      <fieldset className="mt-5 flex min-w-0 items-center justify-center gap-1.25">
        <legend className="sr-only">Demo commands</legend>
        {modes.map(({ icon, label }) => (
          <button
            aria-pressed={mode === label}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2.25 text-sm/[1.45] font-bold hover:bg-white/62 aria-pressed:bg-white aria-pressed:text-[#174ccd] aria-pressed:shadow-[0_2px_6px_#19417116] sm:gap-2.25 sm:px-3.5 sm:text-[0.9375rem] lg:px-4.5 lg:text-base/[1.45]"
            key={label}
            onClick={() => setMode(label)}
            ref={label === "Save" ? save : undefined}
            type="button"
          >
            <Icon className="size-[1.16em] max-[356px]:hidden" name={icon} />
            {label}
          </button>
        ))}
      </fieldset>
    </div>
  );
}

const backdrops = {
  book: "[--pastel:linear-gradient(125deg,#efebff,#dcd2ff)]",
  camera: "[--pastel:linear-gradient(145deg,#ffebbf,#ffcaaa)]",
  find: "[--pastel:linear-gradient(135deg,#ccf6ef,#a8e9df)]",
};

interface FeatureProps {
  action: ReactNode;
  children: ReactNode;
  demo: ReactNode;
  illustration: keyof typeof backdrops;
  title: ReactNode;
}

function Feature({
  action,
  children,
  demo,
  illustration,
  title,
}: FeatureProps) {
  const height =
    illustration === "camera"
      ? "md:min-h-[386px]"
      : "min-h-[287px] sm:min-h-[310px] md:min-h-[315px] lg:min-h-[350px]";
  return (
    <article className="flex flex-col items-center justify-between gap-5.75 md:flex-row-reverse md:gap-0 md:even:flex-row">
      <div className="w-full px-2 md:w-[41%] md:px-0">
        <Image
          alt=""
          className="-ml-1 w-[49px] md:w-[58px]"
          height={58}
          src={`/art/${illustration}.svg`}
          width={58}
        />
        <h2 className="mt-2.25 mb-3.5 md:mt-3.25 md:mb-4.25 max-md:[&_br]:hidden">
          {title}
        </h2>
        <p className="max-w-[420px] text-[1.0625rem] sm:text-lg/normal lg:text-xl/normal">
          {children}
        </p>
        {action}
      </div>
      <div
        aria-live="polite"
        className={`clouds grid w-full place-items-center rounded-3xl py-6.5 md:w-1/2 md:rounded-[34px] md:py-6 ${height} ${backdrops[illustration]}`}
        data-nosnippet
      >
        {demo}
      </div>
    </article>
  );
}

export function SaveDemo() {
  const [saved, setSaved] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  function save() {
    setSaved(true);
    toggle.current?.focus({ preventScroll: true });
  }
  return (
    <Feature
      action={
        <button
          className="mt-2.5 action-link max-md:flex-row-reverse md:mt-4.5"
          onClick={() => setSaved(!saved)}
          ref={toggle}
          type="button"
        >
          <Icon className="size-[1.16em] max-md:-rotate-90" name="back" />
          {saved ? "Show the menu again" : "Try it here"}
        </button>
      }
      demo={
        saved ? (
          <MessageCard>
            <SavedQuote quote={menuQuote} />
          </MessageCard>
        ) : (
          <MessageMenu onSave={save} quote={menuQuote} />
        )
      }
      illustration="book"
      title={
        <>
          That’s going in <br />
          the quote book.
        </>
      }
    >
      Right-click a message, then select{" "}
      <strong className="whitespace-nowrap text-ink">Apps → Quote This</strong>.
      Quoter saves the text, who said it, and a link back to the conversation.
    </Feature>
  );
}

export function RecallDemo() {
  const [index, setIndex] = useState(samples.length - 1);
  const [original, setOriginal] = useState(false);
  const restoreFocus = useRef(false);
  const quote = samples[index];

  function toggleOriginal() {
    restoreFocus.current = true;
    setOriginal(!original);
  }

  function focusReplacement(button: HTMLButtonElement | null) {
    if (button && restoreFocus.current) {
      button.focus({ preventScroll: true });
      restoreFocus.current = false;
    }
  }

  function shuffle() {
    setOriginal(false);
    setIndex((index + 1) % samples.length);
  }
  return (
    <Feature
      action={
        <button
          className="mt-2.5 action-link md:mt-4.5"
          onClick={shuffle}
          type="button"
        >
          <Icon name="shuffle" />
          Shuffle quotes
        </button>
      }
      demo={
        <MessageCard key={quote.id}>
          {original ? (
            <>
              <OriginalMessage quote={quote} />
              <button
                className="mt-5.75 ml-10.5 flex items-center gap-2 text-[15px] text-chat-link hover:underline lg:ml-14"
                onClick={toggleOriginal}
                ref={focusReplacement}
                type="button"
              >
                <Icon name="back" />
                Back to quote
              </button>
            </>
          ) : (
            <RandomQuote
              onOriginal={toggleOriginal}
              originalRef={focusReplacement}
              quote={quote}
            />
          )}
        </MessageCard>
      }
      illustration="find"
      title={
        <>
          Wait, who <br />
          said that?
        </>
      }
    >
      Use <code>/quote</code> for a random throwback, or give it a quote number.
      Only remember a few words? Find the line with <code>/search</code>.
    </Feature>
  );
}

export function PosterDemo() {
  const [index, setIndex] = useState(0);
  return (
    <Feature
      action={
        <button
          className="mt-2.5 action-link md:mt-4.5"
          onClick={() => setIndex((index + 1) % samples.length)}
          type="button"
        >
          <Icon name="image" /> Make another poster
        </button>
      }
      demo={
        <MessageCard key={samples[index].id}>
          <Poster quote={samples[index]} />
        </MessageCard>
      }
      illustration="camera"
      title="Truly inspiring."
    >
      Give your friends’ questionable wisdom the sunset it deserves. Use{" "}
      <code>/inspire</code> to turn a random quote or a favorite into a poster.
    </Feature>
  );
}
