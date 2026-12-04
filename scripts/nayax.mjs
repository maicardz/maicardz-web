// Hilfsskript für die Nayax-Anbindung. Liest NAYAX_API_TOKEN (und optional NAYAX_API_BASE_URL) aus .env.local.
//
//   pnpm nayax machines                 Alle Automaten mit MachineID → für src/content/machines.ts
//   pnpm nayax products <MachineID>     Rohdaten (Produktbelegung + Pickliste) zum Prüfen von Preisen und Namen
//   pnpm nayax products <MachineID> --json   dasselbe als komplettes JSON

const token = process.env.NAYAX_API_TOKEN;
const baseUrl = (process.env.NAYAX_API_BASE_URL || "https://lynx.nayax.com/operational").replace(/\/+$/, "");
const [command, machineId, flag] = process.argv.slice(2);

if (!token) {
  console.error("NAYAX_API_TOKEN fehlt. In .env.local eintragen (siehe .env.example).");
  process.exit(1);
}

async function get(path) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    signal: AbortSignal.timeout(15_000),
  });
  const text = await response.text();
  if (!response.ok) {
    console.error(`${response.status} ${response.statusText} für ${path}\n${text.slice(0, 500)}`);
    return undefined;
  }
  return text ? JSON.parse(text) : undefined;
}

if (command === "machines") {
  const machines = (await get("/v1/machines")) ?? [];
  console.table(
    machines.map((m) => ({
      MachineID: m.MachineID,
      MachineName: m.MachineName,
      DeviceSerialNumber: m.DeviceSerialNumber,
      ProductMapID: m.ProductMapID,
    })),
  );
} else if (command === "products" && machineId) {
  const [products, pickList] = await Promise.all([
    get(`/v1/machines/${machineId}/machineProducts`),
    get(`/v1/machines/${machineId}/pickList`),
  ]);

  if (flag === "--json") {
    console.log(JSON.stringify({ machineProducts: products, pickList }, null, 2));
  } else {
    console.log("\nProduktbelegung (machineProducts):");
    console.table(
      (products ?? []).map((p) => ({
        MDBCode: p.MDBCode,
        NayaxProductID: p.NayaxProductID,
        DEXProductName: p.DEXProductName,
        MachinePrice: p.MachinePrice,
        CreditCardPrice: p.CreditCardPrice,
        CashPrice: p.CashPrice,
        PAR: p.PAR,
        MissingStockByMDB: p.MissingStockByMDB,
      })),
    );
    console.log("\nPickliste (pickList):");
    console.table(
      (pickList ?? []).map((p) => ({
        SelectionID: p.SelectionID,
        MDBCode: p.MDBCode,
        NayaxProductID: p.NayaxProductID,
        ProductName: p.ProductName,
        MachinePrice: p.MachinePrice,
        OnHandStock: p.OnHandStock,
        PAR: p.PAR,
      })),
    );
    console.log(
      "\nPrüfen: Ist MachinePrice 6.5 (→ NAYAX_PRICE_UNIT=euro) oder 650 (→ NAYAX_PRICE_UNIT=cent)?" +
        "\nNayaxProductID ist der Schlüssel für src/content/products.ts.",
    );
  }
} else {
  console.log("Verwendung:\n  pnpm nayax machines\n  pnpm nayax products <MachineID> [--json]");
  process.exit(1);
}
