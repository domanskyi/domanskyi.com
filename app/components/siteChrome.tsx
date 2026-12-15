"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";

// Pages that render standalone, without the site navbar and footer.
const chromeFreePaths = ["/links"];

export function SiteChrome({
  navbar,
  footer,
  children,
}: {
  navbar: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname()?.replace(/\/$/, "") || "/";

  if (chromeFreePaths.includes(pathname)) {
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="outline-none antialiased"
      >
        {children}
      </main>
    );
  }

  return (
    <div className="flex flex-col min-h-dvh justify-between">
      <div className="blur" aria-hidden="true" />
      <div className="antialiased w-full max-w-xl mt-8 mx-auto">
        <div className="flex-auto min-w-0 mt-6 flex flex-col px-4 md:px-0">
          {navbar}
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
        </div>
      </div>
      {footer}
    </div>
  );
}
