"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ReactNode } from "react";

import {
  Channel,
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
    <div className="stage">
      <Image
        alt=""
        className="airplane"
        height={88}
        src="/art/plane.svg"
        width={198}
      />
      <Channel>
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
      <div aria-label="Demo commands" className="choices" role="group">
        {modes.map(({ icon, label }) => (
          <button
            aria-pressed={mode === label}
            key={label}
            onClick={() => setMode(label)}
            ref={label === "Save" ? save : undefined}
            type="button"
          >
            <Icon name={icon} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

interface FeatureProps {
  action: ReactNode;
  children: ReactNode;
  demo: ReactNode;
  illustration: "book" | "find" | "camera";
  title: ReactNode;
}

function Feature({
  action,
  children,
  demo,
  illustration,
  title,
}: FeatureProps) {
  return (
    <article className={`feature ${illustration}`}>
      <div className="story">
        <Image
          alt=""
          className="doodle"
          height={58}
          src={`/art/${illustration}.svg`}
          width={58}
        />
        <h2>{title}</h2>
        <p>{children}</p>
        {action}
      </div>
      <div aria-live="polite" className="display">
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
          className="try"
          onClick={() => setSaved(!saved)}
          ref={toggle}
          type="button"
        >
          <Icon name="back" />
          {saved ? "Show the menu again" : "Try it here"}
        </button>
      }
      demo={
        saved ? (
          <div className="clipping">
            <SavedQuote quote={menuQuote} />
          </div>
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
      Right-click a message, then select <strong>Apps → Quote This</strong>.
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
        <button className="try" onClick={shuffle} type="button">
          <Icon name="shuffle" />
          Shuffle quotes
        </button>
      }
      demo={
        <div className="clipping" key={quote.id}>
          {original ? (
            <>
              <OriginalMessage quote={quote} />
              <button
                className="return"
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
        </div>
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
          className="try"
          onClick={() => setIndex((index + 1) % samples.length)}
          type="button"
        >
          <Icon name="image" /> Make another poster
        </button>
      }
      demo={
        <div className="clipping" key={samples[index].id}>
          <Poster quote={samples[index]} />
        </div>
      }
      illustration="camera"
      title="Truly inspiring."
    >
      Give your friends’ questionable wisdom the sunset it deserves. Use{" "}
      <code>/inspire</code> to turn a random quote or a favorite into a poster.
    </Feature>
  );
}
