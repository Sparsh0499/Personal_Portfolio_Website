import { Badge } from "@/components/ui/badge";

interface TechBadgeProps {
  tech: string;
  variant?: "default" | "secondary" | "outline";
}

export function TechBadge({ tech, variant = "secondary" }: TechBadgeProps) {
  return (
    <Badge variant={variant} className="font-mono text-xs">
      {tech}
    </Badge>
  );
}