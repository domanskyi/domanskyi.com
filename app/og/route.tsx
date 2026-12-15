import { ImageResponse } from "next/og";
import { siteName } from "app/lib/constants";

const MAX_TITLE_LENGTH = 120;
const EMOJI_RE = new RegExp(
  "[\\p{Extended_Pictographic}\\u{FE0F}\\u{200D}\\u{1F1E6}-\\u{1F1FF}]",
  "gu",
);

// The default ImageResponse font has no Cyrillic glyphs, so Ukrainian post
// titles would render as boxes. Load a tiny IBM Plex Sans subset covering just the
// characters we draw.
async function loadFont(text: string, weight: number) {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@${weight}&text=${encodeURIComponent(text)}`,
        {
          // An old UA makes Google Fonts answer with TTF, which satori needs.
          headers: { "User-Agent": "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1" },
        },
      )
    ).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    const res = await fetch(src[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  // Strip emoji: satori can't draw them without fetching extra assets.
  let title = (url.searchParams.get("title") || siteName)
    .replace(EMOJI_RE, "")
    .replace(/\s+/g, " ")
    .trim() || siteName;
  if (title.length > MAX_TITLE_LENGTH) {
    title = `${title.slice(0, MAX_TITLE_LENGTH - 1).trimEnd()}…`;
  }
  const isHome = title === siteName;
  const fontSize = title.length > 70 ? 56 : title.length > 40 ? 68 : 80;

  const [semibold, regular] = await Promise.all([
    loadFont(`${title}${siteName}`, 600),
    loadFont(`${siteName} software engineer, learner and adventurer`, 400),
  ]);
  const fonts: { name: string; data: ArrayBuffer; weight: 400 | 600 }[] = [];
  if (semibold) fonts.push({ name: "IBM Plex Sans", data: semibold, weight: 600 });
  if (regular) fonts.push({ name: "IBM Plex Sans", data: regular, weight: 400 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000",
          color: "#fff",
          padding: "72px 80px",
          fontFamily: "IBM Plex Sans",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#a3a3a3",
            fontWeight: 400,
          }}
        >
          {isHome ? "software engineer, learner and adventurer" : siteName}
        </div>
        <div
          style={{
            display: "flex",
            fontSize,
            fontWeight: 600,
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            height: 2,
            width: "100%",
            background: "#404040",
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: fonts.length ? fonts : undefined,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate",
      },
    },
  );
}
