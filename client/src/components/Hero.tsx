import { ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface HeroProps {
  siteData: {
    name: string;
    tagline: string;
    location: string;
    hero: {
      headline: string;
      subheadline: string;
    };
    social: {
      github: string;
      linkedin: string;
    };
  };
}

export function Hero({ siteData }: HeroProps) {
  const handleResumeDownload = () => {
    // Download the resume in a new tab without logging to the console
    window.open("/Sparsh_Shah_Resume.pdf", "_blank");
  };

  const handleSocialClick = (_platform: string, url: string) => {
    // Open the social link in a new tab without logging to the console
    window.open(url, "_blank");
  };

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{siteData.location}</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-foreground">
                {siteData.name}
              </h1>
              <p className="text-xl text-muted-foreground font-medium">
                {siteData.tagline}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl lg:text-3xl font-semibold text-foreground leading-tight">
                {siteData.hero.headline}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {siteData.hero.subheadline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" data-testid="link-contact-cta">
                <Button size="lg" className="hover-elevate active-elevate-2 group">
                  Get in touch
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                onClick={handleResumeDownload}
                data-testid="button-resume-download"
                className="hover-elevate active-elevate-2"
              >
                <Download className="mr-2 h-4 w-4" />
                Resume
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick("GitHub", siteData.social.github)}
                data-testid="button-github"
                className="hover-elevate"
              >
                <Github className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick("LinkedIn", siteData.social.linkedin)}
                data-testid="button-linkedin"
                className="hover-elevate"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              <img
                src="/profile.jpg"
                alt="Portrait of Sparsh Shah"
                className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-background shadow-xl hover:scale-102 transition-transform duration-300"
                style={{ viewTransitionName: "profile-photo" }}
                data-testid="img-profile"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}