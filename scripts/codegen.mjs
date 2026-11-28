// Erzeugt die GraphQL-Typen für Storefront- und Admin-API (siehe .graphqlrc.ts).
//
// Startet graphql-codegen aus dem echten Pfad des Projekts. Unter Windows lädt Node Module
// sonst doppelt, wenn die Schreibweise des Laufwerks abweicht (d:\ vs. D:\), und graphql
// bricht mit „Cannot use GraphQLSchema … from another module or realm“ ab.
import { spawnSync } from "node:child_process";
import { realpathSync } from "node:fs";
import path from "node:path";

const root = realpathSync.native(path.join(import.meta.dirname, ".."));
const bin = path.join(root, "node_modules", "@graphql-codegen", "cli", "cjs", "bin.js");

for (const project of ["default", "admin"]) {
  const result = spawnSync(process.execPath, [bin, "--project", project], {
    cwd: root,
    stdio: "inherit",
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
