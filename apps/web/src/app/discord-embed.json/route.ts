import { invite, support } from "@/links";
import { siteUrl } from "@/seo";

export const dynamic = "force-static";

/** @see https://docs.discord.com/developers/components/reference */
const types = {
  actionRow: 1,
  button: 2,
  container: 17,
  gallery: 12,
  section: 9,
  text: 10,
  thumbnail: 11,
};
const linkStyle = 5;

/**
 * The homepage's link preview in Discord. Some mistakes hide the preview
 * instead of falling back to Open Graph tags, so check changes with
 * https://discord.com/developers/embeds. It can't be over 3,000 bytes.
 *
 * @see https://docs.discord.com/developers/link-previews/component-embeds
 */
const embed = {
  component: {
    accent_color: 0x92_c9_ff,
    components: [
      {
        accessory: {
          description: "Quoter logo",
          media: { url: `${siteUrl}/discord-embed/logo.png` },
          type: types.thumbnail,
        },
        components: [
          {
            content: `## [Quoter](${siteUrl})\nA Discord bot for saving and sharing your friends’ funniest messages. Look up an old favorite, get a random one, or turn it into a poster.`,
            type: types.text,
          },
        ],
        type: types.section,
      },
      {
        items: [
          {
            description:
              "A person standing on a rock with their arms out, captioned “i’m not late, i’m on side quests” - miso",
            media: { url: `${siteUrl}/discord-embed/poster.jpg` },
          },
        ],
        type: types.gallery,
      },
      {
        content: "-# Made with `/inspire`",
        type: types.text,
      },
      {
        components: [
          {
            label: "Add to Discord",
            style: linkStyle,
            type: types.button,
            url: invite,
          },
          {
            label: "Support Server",
            style: linkStyle,
            type: types.button,
            url: support,
          },
        ],
        type: types.actionRow,
      },
    ],
    type: types.container,
  },
};

export function GET() {
  return Response.json(embed);
}
