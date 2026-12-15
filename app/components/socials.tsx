"use client";

import Link from "next/link";
import {
  GithubLogoIcon,
  LinkedinLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react";

const socials = [
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/v-domanskyi/",
    icon: <LinkedinLogoIcon size={24} className="inline" weight="light" aria-hidden="true" />,
  },
  {
    title: "GitHub",
    url: "https://github.com/domanskyi",
    icon: <GithubLogoIcon size={24} className="inline" weight="light" aria-hidden="true" />,
  },
  {
    title: "X",
    url: "https://x.com/_domanskyi",
    icon: <XLogoIcon size={24} className="inline" weight="light" aria-hidden="true" />,
  },
];

const Socials = () => (
  <nav aria-label="Social links" className="flex items-center gap-2">
    {socials.map((social) => (
      <Link
        href={social.url}
        key={social.url}
        target="_blank"
        rel="me noopener noreferrer"
        aria-label={`${social.title} (opens in a new tab)`}
        title={social.title}
      >
        {social.icon}
      </Link>
    ))}
  </nav>
);

export { Socials };
