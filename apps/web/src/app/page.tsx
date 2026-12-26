import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { HeroDemo, PosterDemo, RecallDemo, SaveDemo } from "@/components/demos";
import { Icon } from "@/components/icon";
import { Footer, Header, InviteButton } from "@/components/site";
import { github, invite, support } from "@/links";
import { pageMetadata, pages, siteUrl } from "@/seo";

export const metadata = pageMetadata("/");

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  about: {
    "@type": "SoftwareApplication",
    applicationCategory: "SocialNetworkingApplication",
    description: pages["/"].description,
    installUrl: invite,
    isAccessibleForFree: true,
    name: "Quoter",
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    sameAs: github,
    url: siteUrl,
  },
  name: "Quoter",
  url: siteUrl,
};

function Extra({
  children,
  icon,
  title,
}: {
  children: ReactNode;
  icon: string;
  title: string;
}) {
  return (
    <article className="grid grid-cols-[46px_1fr] items-start gap-x-3.25 md:block">
      <Image
        alt=""
        className="row-span-2 w-11.25 md:mb-3.25 md:-ml-1 md:inline md:w-13.25 md:align-baseline"
        height={53}
        src={`/art/${icon}.svg`}
        width={53}
      />
      <h2 className="text-[1.375rem] tracking-[-0.028em] md:text-[1.5625rem]">
        {title}
      </h2>
      <p className="mt-1.25 text-base/normal md:mt-2.75 md:text-[1.0625rem] lg:text-lg/normal">
        {children}
      </p>
    </article>
  );
}

function Extras() {
  return (
    <section
      aria-label="Managing your quote book"
      className="page-section grid gap-7.25 border-y-2 border-divider px-1.75 py-9.5 md:grid-cols-3 md:gap-[5%] md:px-2 md:pt-11.75 md:pb-12.75"
    >
      <Extra icon="shield" title="Easy moderation">
        Edit your entries. Members with Manage Messages can edit any quote.
      </Extra>
      <Extra icon="file" title="Yours to keep">
        Server managers can use <code>/export</code> to save a{" "}
        <Link href="/format">JSON backup</Link> and <code>/import</code> to
        restore it.
      </Extra>
      <Extra icon="code" title="Free &amp; open source">
        Explore Quoter’s source code on <a href={github}>GitHub</a> or{" "}
        <a href={`${github}/blob/HEAD/docs/self-hosting.md`}>
          self-host your own copy
        </a>
        .
      </Extra>
    </section>
  );
}

function Question({ children, title }: { children: ReactNode; title: string }) {
  return (
    <details className="group border-b-[1.5px] border-[#dbe6f4]" name="faq">
      <summary className="flex list-none items-center justify-between gap-2 py-4 text-[1.0625rem] leading-[1.35] font-[720] tracking-[-0.02em] hover:text-brand md:gap-4 md:py-5 md:text-lg/[1.35] lg:text-xl/[1.35] [&::-webkit-details-marker]:hidden">
        {title}
        <span
          aria-hidden="true"
          className="w-6 flex-none text-center font-display text-[28px] leading-none font-medium text-brand after:content-['+'] group-open:after:content-['−']"
        />
      </summary>
      <p className="-mt-1 mr-4 mb-5.75 text-base/normal md:mr-8.75 md:text-lg/normal">
        {children}
      </p>
    </details>
  );
}

function Questions() {
  return (
    <section
      aria-labelledby="questions"
      className="page-section grid items-center gap-5.5 px-2 pt-13.25 pb-9 md:grid-cols-[37%_1fr] md:gap-[8.5%] md:px-0 md:pt-20 md:pb-14.5"
      id="faq"
    >
      <div className="text-center">
        <Image
          alt=""
          className="mx-auto mb-3 w-36.25 md:mb-5 md:h-29.25 md:w-49"
          height={117}
          src="/art/questions.svg"
          width={196}
        />
        <h2 id="questions">Any questions?</h2>
        <a className="mt-2.75 action-link" href={support}>
          Join the support server <Icon name="external" />
        </a>
      </div>
      <div>
        <Question title="How do I add Quoter to my server?">
          Choose <a href={invite}>Add to Discord</a>, select a server you
          manage, and authorize Quoter. Open a message’s Apps menu and choose{" "}
          <strong>Quote This</strong> to save your first quote.
        </Question>
        <Question title="How many quotes can we save?">
          Each server starts with space for 2,500 quotes, up to 250 characters
          each. Need more room? Ask in the <a href={support}>support server</a>.
        </Question>
        <Question title="Can I add something from voice chat?">
          Yes. Type what you heard into <code>/create-quote</code> and add the
          speaker’s name in the optional author field.
        </Question>
        <Question title="Who can edit or delete a quote?">
          Use <code>/edit-own-quote</code> or <code>/delete-own-quote</code> for
          entries you added. By default, members with Manage Messages can edit
          or delete any entry.
        </Question>
        <Question title="What if we remove Quoter?">
          Your book is kept for 30 days so you can restore it by adding Quoter
          back. To keep a copy, run <code>/export</code> before removing the
          bot. See the <Link href="/privacy">privacy policy</Link> for details.
        </Question>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <link
        href={`${siteUrl}/discord-embed.json`}
        rel="discord:component-embed"
        type="application/json"
      />
      <script type="application/ld+json">
        {JSON.stringify(structuredData).replaceAll("<", "\\u003c")}
      </script>
      <main id="top">
        <div className="sky">
          <Header />
          <div className="mx-auto flex w-[92%] max-w-260 flex-col items-center gap-19.5 pt-8.5 pb-8.25 sm:w-9/10 sm:pb-10.5 md:grid md:grid-cols-[1fr_48%] md:gap-[4%] md:pt-20 md:pb-18.75 lg:pt-24.25">
            <div className="sparkles relative text-center max-md:w-full max-md:max-w-107.5 md:pb-13.5 md:text-left">
              <h1 className="text-[min(12.8vw,4.3rem)] leading-none tracking-[-0.055em] text-nowrap md:text-[min(6.5vw,4.875rem)] md:leading-[0.99] md:tracking-[-0.046em]">
                Your server’s
                <br />
                <em className="underlined relative text-brand not-italic">
                  quote book.
                </em>
              </h1>
              <p className="mx-auto mt-7.25 mb-5.75 max-w-96.25 text-[1.0625rem] leading-[1.46] text-[#243f64] sm:text-lg/[1.46] md:mx-0 md:my-7.75 md:max-w-107.5 lg:text-[1.3125rem]">
                Quoter is a Discord bot for saving and sharing your friends’
                funniest messages.
              </p>
              <InviteButton />
            </div>
            <HeroDemo />
          </div>
        </div>
        <section
          aria-label="How Quoter works"
          className="page-section grid gap-15.5 pt-7 pb-13.75 md:gap-17.5 md:pt-4.75 md:pb-19.5"
          id="features"
        >
          <SaveDemo />
          <RecallDemo />
          <PosterDemo />
        </section>
        <Extras />
        <Questions />
        <section className="horizon min-h-64 pt-14.25 pb-21.25 text-center md:min-h-87.5 md:pt-21.75 md:pb-25">
          <h2 className="mb-5.75 text-[min(8.8vw,2.5rem)] tracking-[-0.046em] md:mb-7.25 md:text-[clamp(2.5rem,4.7vw,3.5rem)]">
            Ready for quote <em className="text-brand not-italic">#1?</em>
          </h2>
          <InviteButton />
        </section>
      </main>
      <Footer />
    </>
  );
}
