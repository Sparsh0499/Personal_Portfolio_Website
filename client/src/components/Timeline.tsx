import { ExternalLink, MapPin, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ExperienceItem {
  title: string;
  company: string;
  companyUrl?: string;
  team?: string;
  teamUrl?: string;
  period: string;
  bullets: string[];
}

interface TimelineProps {
  experiences: ExperienceItem[];
}

export function Timeline({ experiences }: TimelineProps) {
  const handleCompanyClick = (url: string, _company: string) => {
    // Open the company or team link in a new tab without logging to console
    window.open(url, "_blank");
  };

  return (
    <div className="space-y-8">
      {experiences.map((experience, index) => (
        <div key={index} className="relative pl-8">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
          
          {/* Timeline dot */}
          <div className="absolute left-0 top-6 w-2 h-2 bg-primary rounded-full -translate-x-0.5" />

          <Card className="hover-elevate transition-all duration-300">
            <CardHeader className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div className="space-y-1">
                  <CardTitle className="text-xl">{experience.title}</CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{experience.period}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  {experience.companyUrl ? (
                    <Button
                      variant="ghost"
                      className="p-0 h-auto font-semibold text-base hover:text-primary hover-elevate"
                      onClick={() => handleCompanyClick(experience.companyUrl!, experience.company)}
                      data-testid={`button-company-${experience.company.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {experience.company}
                      <ExternalLink className="ml-1 h-4 w-4" />
                    </Button>
                  ) : (
                    <span className="font-semibold text-base">{experience.company}</span>
                  )}
                </div>

                {experience.team && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {experience.teamUrl ? (
                      <Button
                        variant="ghost"
                        className="p-0 h-auto text-sm hover:text-primary hover-elevate"
                        onClick={() => handleCompanyClick(experience.teamUrl!, experience.team!)}
                        data-testid={`button-team-${experience.team!.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {experience.team}
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </Button>
                    ) : (
                      <span>{experience.team}</span>
                    )}
                  </div>
                )}
              </div>
            </CardHeader>

            <CardContent>
              <ul className="space-y-3">
                {experience.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-foreground leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}