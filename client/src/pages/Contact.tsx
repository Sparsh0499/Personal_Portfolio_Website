import { useQuery } from "@tanstack/react-query";
import { ContactForm } from "@/components/ContactForm";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type SiteData = {
  name: string;
  tagline: string;
  location: string;
  email: string;
  phone?: string;
  social: {
    github: string;
    linkedin: string;
  };
  contact: {
    blurb: string;
    successMessage: string;
  };
};

export default function Contact() {
  const { data: siteData } = useQuery<SiteData>({
    queryKey: ['/api/site'],
  });

  const handleSocialClick = (_platform: string, url: string) => {
    // Open the social link in a new tab without logging to the console
    window.open(url, "_blank");
  };

  const handleEmailClick = (email: string) => {
    // Trigger a mailto link without logging to the console
    window.location.href = `mailto:${email}`;
  };

  if (!siteData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {siteData?.contact?.blurb}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardContent className="p-6 space-y-6">
                <h2 className="text-xl font-semibold">Let's Connect</h2>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <span className="text-foreground">{siteData?.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <span className="text-foreground">{siteData?.phone}</span>
                  </div>
                  
                  <Button
                    variant="ghost"
                    className="w-full justify-start p-0 h-auto hover-elevate"
                    onClick={() => handleEmailClick(siteData?.email!)}
                    data-testid="button-direct-email"
                  >
                    <Mail className="h-5 w-5 text-muted-foreground mr-3" />
                    <span className="text-foreground">{siteData?.email}</span>
                  </Button>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-4">Find me elsewhere</h3>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleSocialClick("GitHub", siteData?.social?.github!)}
                      data-testid="button-contact-github"
                      className="hover-elevate"
                    >
                      <Github className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleSocialClick("LinkedIn", siteData?.social?.linkedin!)}
                      data-testid="button-contact-linkedin"
                      className="hover-elevate"
                    >
                      <Linkedin className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Response Time</h3>
                <p className="text-sm text-muted-foreground">
                  I typically respond to messages within 24-48 hours. For urgent matters, 
                  feel free to reach out via LinkedIn for faster response.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm successMessage={siteData?.contact?.successMessage || 'Thanks! I\'ll get back within 48 hours.'} />
          </div>
        </div>
      </div>
    </div>
  );
}