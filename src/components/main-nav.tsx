"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "cn";

import { siteConfig } from "@/lib/site";

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Hauptnavigation" className="hidden items-center gap-1 sm:flex">
      {siteConfig.mainNav.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
              active ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {item.title}
            {item.soon ? (
              <span className="rounded-full bg-accent px-1.5 py-px font-mono text-[0.625rem] font-semibold tracking-wide text-accent-foreground uppercase">
                bald
              </span>
            ) : null}
            {active ? (
              <motion.span
                layoutId="nav-underline"
                className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
