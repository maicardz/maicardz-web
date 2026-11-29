const priceFormatter = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

const dateTimeFormatter = new Intl.DateTimeFormat("de-DE", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Berlin",
});

export function formatPrice(cents: number): string {
  return priceFormatter.format(cents / 100);
}

export function formatDateTime(iso: string): string {
  return `${dateTimeFormatter.format(new Date(iso))} Uhr`;
}
