import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TechBadge } from "./TechBadge";

interface ProjectCardProps {
  project: {
    name: string;
    summary: string;
    impact: string;
    stack: string[];
    liveUrl?: string;
    githubUrl?: string;
  };
}

export function ProjectCard({ project }: ProjectCardProps) {
  const handleLinkClick = (url: string, type: string) => {
    // Open external links in a new tab without logging details in production
    window.open(url, "_blank");
  };

  return (
    <Card className="hover-elevate transition-all duration-300 group h-full">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-xl group-hover:text-primary transition-colors">
            {project.name}
          </CardTitle>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {project.githubUrl && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleLinkClick(project.githubUrl!, "GitHub")}
                data-testid={`button-github-${project.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="h-8 w-8 hover-elevate"
              >
                <Github className="h-4 w-4" />
              </Button>
            )}
            {project.liveUrl && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleLinkClick(project.liveUrl!, "Live Demo")}
                data-testid={`button-demo-${project.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="h-8 w-8 hover-elevate"
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        <CardDescription className="text-base leading-relaxed">
          {project.summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
            Impact
          </h4>
          <p className="text-sm font-medium text-foreground">
            {project.impact}
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
            Technologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}