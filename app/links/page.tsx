import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  GithubLogoIcon,
  GlobeIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { baseUrl, ogImageUrl, siteName } from "app/lib/constants";

const description = `Links to ${siteName}: website, LinkedIn, GitHub, X and Instagram.`;

export const metadata: Metadata = {
  title: "Links",
  description,
  alternates: { canonical: "/links" },
  openGraph: {
    title: `Links | ${siteName}`,
    description,
    url: "/links",
    type: "profile",
    images: [
      { url: ogImageUrl(siteName), width: 1200, height: 630, alt: siteName },
    ],
  },
};

const iconProps = { size: 24, weight: "light", "aria-hidden": true } as const;

const links = [
  {
    title: "Website",
    note: "you're here",
    url: baseUrl,
    internal: true,
    icon: <GlobeIcon {...iconProps} />,
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/v-domanskyi/",
    note: "@v-domanskyi",
    icon: <LinkedinLogoIcon {...iconProps} />,
  },
  {
    title: "GitHub",
    url: "https://github.com/domanskyi",
    note: "@domanskyi",
    icon: <GithubLogoIcon {...iconProps} />,
  },
  {
    title: "X",
    url: "https://x.com/_domanskyi",
    note: "@_domanskyi",
    icon: <XLogoIcon {...iconProps} />,
  },
  {
    title: "Instagram",
    url: "https://www.instagram.com/domanskyi_v/",
    note: "@domanskyi_v",
    icon: <InstagramLogoIcon {...iconProps} />,
  },
];

export default function Page() {
  return (
    <section className="w-full max-w-sm mx-auto px-4 py-16 flex flex-col items-center">
      <h1 className="mb-10 font-serif italic text-[24px] font-semibold tracking-tight text-center">
        Valentyn Domanskyi
      </h1>
      <ul className="w-full flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.url}>
            <Link
              href={link.internal ? "/" : link.url}
              target={link.internal ? undefined : "_blank"}
              rel={link.internal ? undefined : "me noopener noreferrer"}
              className="group flex items-center gap-3 w-full px-4 py-3 border border-neutral-200 dark:border-neutral-800 rounded-xs text-neutral-900 dark:text-neutral-100 hover:border-neutral-800 dark:hover:border-neutral-300 transition-colors"
            >
              {link.icon}
              <span className="flex-1">
                {link.title}
                {link.note && (
                  <span className="ml-2 text-xs text-neutral-500">
                    {link.internal ? `(${link.note})` : link.note}
                  </span>
                )}
              </span>
              {!link.internal && (
                <>
                  <ArrowUpRightIcon
                    size={20}
                    weight="light"
                    aria-hidden="true"
                    className="text-neutral-500 group-hover:text-inherit transition-colors"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
