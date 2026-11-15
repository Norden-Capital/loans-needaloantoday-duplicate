import font0 from "@/src/fonts/0c89a48fa5027cee-s.p.0rd3rjvnnhw7n.woff2?url";
import font1 from "@/src/fonts/5c285b27cdda1fe8-s.p.0yo6-5yoeeudq.woff2?url";
import font2 from "@/src/fonts/797e433ab948586e-s.p.08e28id.o-okb.woff2?url";
import font3 from "@/src/fonts/caa3a2e1cccd8315-s.p.09~u27dqhyhd6.woff2?url";

/**
 * The few things the old Next build added by itself, per site: the font
 * preloads, the favicon links and the share-image link of app/opengraph-image.png,
 * with the same cache keys (the "?…" part) the old site used.
 */
const preloadFont = (href: string) =>
  `<link rel="preload" href="${href}" as="font" crossorigin="" type="font/woff2"/>`;

export const site = {
  fontPreloads: [font0, font1, font2, font3].map(preloadFont).join(""),
  iconLinks:
    "<link rel=\"icon\" href=\"/favicon.ico?favicon.0-px7q.-vocnk.ico\" sizes=\"200x200\" type=\"image/x-icon\"/>" +
    "<link rel=\"icon\" href=\"/icon.png?icon.10p3u.q-kveqb.png\" sizes=\"48x48\" type=\"image/png\"/>" +
    "<link rel=\"icon\" href=\"/icon.svg?icon.16h96fy8gt0q~.svg\" sizes=\"any\" type=\"image/svg+xml\"/>",
  ogImageUrls: {

  } as Record<string, string>,
  /** The code Next added to some share-image routes (/blog/<slug>/opengraph-image-<code>). */
  ogRouteSuffix: {} as Record<string, string>,
};
