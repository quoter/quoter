import { support } from "@/links";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <>
      <h1>Quoter Privacy Policy</h1>
      <p>
        <strong>Last updated on December 21st, 2026.</strong>
      </p>
      <p>
        This document explains what data is collected, how it’s used, and how
        you can delete your data.{" "}
        <strong>
          If you have any questions/concerns about this Privacy Policy, join our{" "}
          <a href={support}>support server</a> OR email{" "}
          <a href="mailto:quoter@nickoates.com">quoter@nickoates.com</a>
        </strong>
        .
      </p>
      <h2 id="data-collected">Data collected</h2>
      <ul>
        <li>
          The quotes you save, including their text and author. When you use{" "}
          <strong>Quote This</strong> on a message, that’s the message’s text
          and its author’s Discord username.
        </li>
        <li>
          Information about each quote, including when it was created and last
          edited, the Discord user IDs of whoever created and last edited it,
          and the message and channel IDs of the original message.
        </li>
        <li>Each server’s ID, and settings like its quote limit.</li>
        <li>
          Logs, which include the names and IDs of servers Quoter is added to or
          removed from, and details of errors.
        </li>
      </ul>
      <h2 id="data-usage">Data usage</h2>
      <p>
        We use the data collected by the Discord bot only to run Quoter. We
        don’t use that data for analytics. We never sell data or use it for
        marketing.
      </p>
      <p>
        Our website uses{" "}
        <a href="https://vercel.com/docs/analytics/privacy-policy">
          Vercel Web Analytics
        </a>{" "}
        to see how often people visit each page. It counts visitors without
        using third-party cookies.
      </p>
      <h2 id="data-deletion">Data deletion</h2>
      <p>
        When Quoter is removed from a server, that server’s data is deleted 30
        days later. If Quoter is added back within those 30 days, the data is
        kept. If Quoter is offline when it’s removed, the 30 days start when
        it’s next online.
      </p>
      <p>
        Quoter takes daily backups of all data, which may include deleted data.
        These backups are stored for 30 days, after which they are deleted.
      </p>
      <p>
        You can delete individual quotes with <code>/delete-quote</code> or{" "}
        <code>/delete-own-quote</code>, and download a server’s quotes at any
        time with <code>/export</code>. You can also contact us (refer to the
        beginning of this document) to manually remove your data.
      </p>
    </>
  );
}
