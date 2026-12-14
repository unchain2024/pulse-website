"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { routing } from "@/i18n/routing";

const HOME = new RegExp(`^/(${routing.locales.join("|")})/?$`);

/**
 * The homepage brings its own header and footer (src/components/site/homepage);
 * every other page keeps the site-wide Navbar and Footer passed in here.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  if (HOME.test(pathname)) return null;
  return <>{children}</>;
}
