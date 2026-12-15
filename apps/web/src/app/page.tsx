import Image from "next/image";
import Link from "next/link";

import { HeroDemo, PosterDemo, RecallDemo, SaveDemo } from "@/components/demos";
import { Icon } from "@/components/icon";
import { Footer, Header, InviteButton } from "@/components/site";
import { github, invite, support } from "@/links";

import "./home.css";

function Extras() {
  return (
    <section aria-label="Managing your quote book" className="extras container">
      <article>
        <Image alt="" height={53} src="/art/shield.svg" width={53} />
        <h2>Easy moderation</h2>
        <p>
          Edit your entries. Members with Manage Messages can edit any quote.
        </p>
      </article>
      <article>
        <Image alt="" height={53} src="/art/file.svg" width={53} />
        <h2>Yours to keep</h2>
        <p>
          Server managers can save a backup with <code>/export</code> and
          restore it with <code>/import</code>.
        </p>
      </article>
      <article>
        <Image alt="" height={53} src="/art/code.svg" width={53} />
        <h2>Free &amp; open source</h2>
        <p>
          Explore Quoter’s source code on <a href={github}>GitHub</a> or{" "}
          <a href={`${github}/blob/HEAD/docs/self-hosting.md`}>
            host your own copy
          </a>
          .
        </p>
      </article>
    </section>
  );
}

function Questions() {
  return (
    <section aria-labelledby="questions" className="faq container" id="faq">
      <div className="ask">
        <Image alt="" height={117} src="/art/questions.svg" width={196} />
        <h2 id="questions">Any questions?</h2>
        <a className="try" href={support}>
          Join the support server <Icon name="external" />
        </a>
      </div>
      <div>
        <details name="faq">
          <summary>How do I add Quoter to my server?</summary>
          <p>
            Choose <a href={invite}>Add to Discord</a>, select a server you
            manage, and authorize Quoter. Open a message’s Apps menu and choose{" "}
            <strong>Quote This</strong> to save your first quote.
          </p>
        </details>
        <details name="faq">
          <summary>How many quotes can we save?</summary>
          <p>
            Each server starts with space for 2,500 quotes, up to 250 characters
            each. Need more room? Ask in the{" "}
            <a href={support}>support server</a>.
          </p>
        </details>
        <details name="faq">
          <summary>Can I add something from voice chat?</summary>
          <p>
            Yes. Type what you heard into <code>/create-quote</code> and add the
            speaker’s name in the optional author field.
          </p>
        </details>
        <details name="faq">
          <summary>Who can edit or delete a quote?</summary>
          <p>
            Use <code>/edit-own-quote</code> or <code>/delete-own-quote</code>{" "}
            for entries you added. By default, members with Manage Messages can
            edit or delete any entry.
          </p>
        </details>
        <details name="faq">
          <summary>What if we remove Quoter?</summary>
          <p>
            Your book is kept for 30 days so you can restore it by adding Quoter
            back. To keep a copy, run <code>/export</code> before removing the
            bot. See the <Link href="/privacy">privacy policy</Link> for
            details.
          </p>
        </details>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main id="top">
        <div className="sky">
          <Header />
          <div className="hero container">
            <div className="copy">
              <h1>
                Your server’s
                <br />
                <em>quote book.</em>
              </h1>
              <p>
                Save your friends’ funniest Discord messages and bring them back
                with a single command.
              </p>
              <InviteButton />
            </div>
            <HeroDemo />
          </div>
        </div>
        <section
          aria-label="How Quoter works"
          className="features container"
          id="features"
        >
          <SaveDemo />
          <RecallDemo />
          <PosterDemo />
        </section>
        <Extras />
        <Questions />
        <section className="closing">
          <h2>
            Ready for quote <em>#1?</em>
          </h2>
          <InviteButton />
        </section>
      </main>
      <Footer />
    </>
  );
}
