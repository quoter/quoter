import type { Metadata } from "next";

import { github, support } from "@/links";

export const metadata: Metadata = { title: "Terms of Service" };
export default function TermsPage() {
  return (
    <>
      <h1>Quoter Terms of Service</h1>
      <p>
        <strong>Last updated on June 4th, 2023.</strong>
      </p>
      <p>
        This document explains what you can and cannot do with Quoter.{" "}
        <strong>
          If you have any questions/concerns about these Terms of Service, or
          believe someone is violating them, join our{" "}
          <a href={support}>support server</a> OR email{" "}
          <a href="mailto:quoter@nickoates.com">quoter@nickoates.com</a>
        </strong>
        .
      </p>
      <ul>
        <li>
          You may not use Quoter to violate the laws of the United States.
        </li>
        <li>
          You may not use Quoter to violate Discord’s{" "}
          <a href="https://discord.com/terms">Terms of Service</a> or{" "}
          <a href="https://discord.com/guidelines">Community Guidelines</a>.
        </li>
        <li>
          You may not use Quoter to store or publish defamatory, discriminatory,
          or hateful content.
        </li>
      </ul>
      <p>
        At the sole discretion of Quoter’s developer, your access to Quoter may
        be restricted or blocked if you violate these terms or for any other
        reason.
      </p>
      <p>
        Quoter is licensed under the GNU Affero General Public License, version
        3. Quoter’s source code is available at <a href={github}>{github}</a>.
      </p>
    </>
  );
}
