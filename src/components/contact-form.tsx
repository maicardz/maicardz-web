"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CheckIcon, LoaderCircleIcon, SendIcon, TriangleAlertIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Kontaktformular über Netlify Forms. Die Vorlage für die Erkennung liegt in public/__forms.html,
 * dorthin geht auch der POST (URL-kodiert, kein JSON). Lokal mit `next dev` schlägt das Senden fehl.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString(),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-start gap-4 rounded-2xl border bg-card p-6"
          role="status"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-brand text-brand-foreground">
            <CheckIcon className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <p className="font-heading text-xl font-bold">Danke für deine Nachricht!</p>
            <p className="text-muted-foreground">Wir melden uns so schnell wie möglich bei dir.</p>
          </div>
          <Button variant="outline" className="rounded-full" onClick={() => setStatus("idle")}>
            Weitere Nachricht schreiben
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 rounded-2xl border bg-card p-6"
        >
          <input type="hidden" name="form-name" value="kontakt" />
          {/* Honeypot gegen Spam-Bots: für Menschen unsichtbar, muss leer bleiben. */}
          <p className="hidden" aria-hidden>
            <label>
              Nicht ausfüllen: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="kontakt-name">Name</Label>
              <Input id="kontakt-name" name="name" autoComplete="name" required className="h-10" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="kontakt-email">E-Mail</Label>
              <Input id="kontakt-email" name="email" type="email" autoComplete="email" required className="h-10" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="kontakt-nachricht">Nachricht</Label>
            <Textarea
              id="kontakt-nachricht"
              name="nachricht"
              required
              rows={6}
              placeholder="Wunschprodukt, Frage zum Automaten, Kooperation …"
              className="min-h-36"
            />
          </div>

          {status === "error" ? (
            <p className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive" role="alert">
              <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" />
              <span>
                Das hat leider nicht geklappt. Versuch es bitte noch einmal oder schreib uns direkt an{" "}
                <a href={`mailto:${siteConfig.email}`} className="font-medium underline underline-offset-2">
                  {siteConfig.email}
                </a>
                .
              </span>
            </p>
          ) : null}

          <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Wir nutzen deine Angaben nur, um deine Anfrage zu beantworten. Mehr dazu in der{" "}
              <Link href="/datenschutz" className="underline underline-offset-2 hover:text-foreground">
                Datenschutzerklärung
              </Link>
              .
            </p>
            <Button type="submit" size="lg" className="h-11 shrink-0 rounded-full px-5" disabled={status === "sending"}>
              {status === "sending" ? (
                <LoaderCircleIcon data-icon="inline-start" className="animate-spin motion-reduce:animate-none" />
              ) : (
                <SendIcon data-icon="inline-start" />
              )}
              {status === "sending" ? "Wird gesendet …" : "Nachricht senden"}
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
