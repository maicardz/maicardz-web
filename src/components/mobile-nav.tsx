"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menü öffnen" />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>{siteConfig.name}</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-1 px-4">
          {siteConfig.mainNav.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              className="justify-start"
              nativeButton={false}
              render={<Link href={item.href} onClick={() => setOpen(false)} />}
            >
              {item.title}
            </Button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
