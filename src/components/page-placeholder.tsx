import { Badge } from "@/components/ui/badge";

type PagePlaceholderProps = {
  title: string;
  description?: string;
};

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-16">
      <Badge variant="secondary">In Arbeit</Badge>
      <h1 className="font-heading text-3xl font-bold tracking-tight">{title}</h1>
      {description ? <p className="max-w-2xl text-muted-foreground">{description}</p> : null}
    </div>
  );
}
