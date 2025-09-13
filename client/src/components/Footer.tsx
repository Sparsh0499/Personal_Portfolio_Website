import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FooterProps {
  siteData: {
    name: string;
    email: string;
    social: {
      github: string;
      linkedin: string;
    };
  };
}

export function Footer({ siteData }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (_platform: string, url: string) => {
    // Open the requested social link in a new tab without logging to console
    window.open(url, "_blank");
  };

  const handleEmailClick = () => {
    // Trigger the mailto action without logging to console
    window.location.href = `mailto:${siteData.email}`;
  };

  return (
    <footer className="border-t bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-semibold text-lg mb-2">{siteData.name}</h3>
            <p className="text-muted-foreground text-sm">
              Building reliable systems, one API at a time.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleEmailClick}
              data-testid="button-footer-email"
              className="hover-elevate"
            >
              <Mail className="h-5 w-5" />
              <span className="sr-only">Email</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleSocialClick("GitHub", siteData.social.github)}
              data-testid="button-footer-github"
              className="hover-elevate"
            >
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleSocialClick("LinkedIn", siteData.social.linkedin)}
              data-testid="button-footer-linkedin"
              className="hover-elevate"
            >
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </Button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {currentYear} {siteData.name}. Built with React and shadcn/ui.</p>
        </div>
      </div>
    </footer>
  );
}