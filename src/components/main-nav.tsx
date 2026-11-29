"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "cn";

import { siteConfig } from "@/lib/site";

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Hauptnavigation" className="flex items-center sm:gap-1">
      {siteConfig.mainNav.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-9 items-center gap-1.5 rounded-md px-2 text-sm sm:px-3 font-medium transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
              active ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {item.title}
            {item.soon ? (
              <span className="hidden rounded-full bg-accent px-1.5 py-px font-mono text-[0.625rem] font-semibold tracking-wide text-accent-foreground uppercase sm:inline">
                bald
              </span>
            ) : null}
            {active ? (
              <motion.span
                layoutId="nav-underline"
                className="absolute inset-x-2 -bottom-px sm:inset-x-3 h-0.5 rounded-full bg-brand"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
