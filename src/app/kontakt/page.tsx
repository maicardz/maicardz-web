import type { Metadata } from "next";
import { MailIcon } from "lucide-react";

import { BrandName } from "@/components/brand";
import { ContactForm } from "@/components/contact-form";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { FadeIn } from "@/components/motion/fade-in";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Fragen, Produktwünsche oder Kooperationen? Schreib maicardz eine Nachricht.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 gap-10 px-4 py-16 md:grid-cols-[1fr_1.3fr] md:items-start">
      <FadeIn className="flex flex-col items-start gap-6">
        <span className="font-mono text-xs tracking-wide text-brand uppercase">Kontakt</span>
        <h1 className="text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">Schreib uns.</h1>
        <p className="max-w-md text-lg text-muted-foreground">
          Du suchst ein bestimmtes Produkt, hast eine Frage zum Automaten oder möchtest mit{" "}
          <BrandName className="font-semibold" /> zusammenarbeiten? Wir freuen uns auf deine Nachricht.
        </p>
        <ul className="flex flex-col gap-3 text-sm">
          <li>
            <a href={`mailto:${siteConfig.email}`} className="group flex items-center gap-2.5 font-medium">
              <span className="flex size-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <MailIcon className="size-4" />
              </span>
              <span className="transition-colors group-hover:text-brand">{siteConfig.email}</span>
            </a>
          </li>
          <li>
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 font-medium"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <InstagramIcon className="size-4" />
              </span>
              <span className="transition-colors group-hover:text-brand">
                <span className="sr-only">Instagram: </span>@{siteConfig.instagram.handle}
              </span>
            </a>
          </li>
        </ul>
      </FadeIn>
      <FadeIn delay="short">
        <ContactForm />
      </FadeIn>
    </div>
  );
}
