import type { Metadata } from "next";

export const metadata: Metadata = { title: "File Format" };
export default function FormatPage() {
  return (
    <>
      <h1>Quoter Import/Export File Format</h1>
      <p>
        Quoter supports importing and exporting a <code>.JSON</code> file
        containing quotes. This file can be used to transfer quotes between
        servers, or to create a backup of your quotes.
      </p>
      <p>
        The file format should be an array of objects, each object representing
        a quote. The object should have the following properties:
      </p>
      <ul>
        <li>
          <code>text</code> (string): The text of the quote.
        </li>
        <li>
          <code>author</code> (string): The author of the quote.
        </li>
        <li>
          <code>createdTimestamp</code> (number): The timestamp of when the
          quote was created, in unix milliseconds.
        </li>
        <li>
          <code>editedTimestamp</code> (number): The timestamp of when the quote
          was last edited, in unix milliseconds.
        </li>
        <li>
          <code>quoteNumber</code> (number): The quote’s number in the server it
          was exported from. This is included in exports, but ignored when
          importing, so imported quotes get new numbers in the server they’re
          imported into.
        </li>
      </ul>
      <p>
        <code>text</code> is the only required property, the rest are optional.
        The array must have at least one quote.
      </p>
      <h2 id="example">Example</h2>
      <pre className="bg-ink my-[1em] overflow-auto rounded-2xl p-6 font-[monospace]">
        <code className="bg-transparent p-0 font-[monospace] text-[0.9375rem] leading-[1.6] font-normal whitespace-pre text-white">{`[
    {
        "text": "This is a quote",
        "author": "Nick",
        "createdTimestamp": 1622812800000,
        "editedTimestamp": 1622812800000
    },
    {
        "text": "This is another quote",
        "author": "Nick",
        "createdTimestamp": 1622812800000,
        "editedTimestamp": 1622812800000
    }
]`}</code>
      </pre>
    </>
  );
}
