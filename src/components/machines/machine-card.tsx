import Link from "next/link";
import { ChevronRightIcon, MapPinIcon } from "lucide-react";

import { MachineStatusBadge } from "@/components/machines/machine-status-badge";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Machine } from "@/lib/machines/types";

export function MachineCard({ machine }: { machine: Machine }) {
  return (
    <Link href={`/automaten/${machine.slug}`} className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
      <Card className="h-full transition-colors group-hover:bg-muted/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {machine.name}
            <MachineStatusBadge status={machine.status} />
          </CardTitle>
          <CardDescription className="flex items-start gap-1.5">
            <MapPinIcon className="mt-0.5 size-4 shrink-0" />
            {machine.address.street}, {machine.address.postalCode} {machine.address.city}
          </CardDescription>
          <CardAction>
            <ChevronRightIcon className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </CardAction>
        </CardHeader>
      </Card>
    </Link>
  );
}
