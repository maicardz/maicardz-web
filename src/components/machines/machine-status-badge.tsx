import { Badge } from "@/components/ui/badge";
import type { MachineStatus } from "@/lib/machines/types";

const statusConfig = {
  aktiv: { label: "In Betrieb", variant: "default" },
  wartung: { label: "Wartung", variant: "destructive" },
  geplant: { label: "Demnächst", variant: "secondary" },
} as const;

export function MachineStatusBadge({ status }: { status: MachineStatus }) {
  const { label, variant } = statusConfig[status];
  return <Badge variant={variant}>{label}</Badge>;
}
