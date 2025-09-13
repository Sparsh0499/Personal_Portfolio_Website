import { useQuery } from "@tanstack/react-query";
import { TechBadge } from "@/components/TechBadge";
import { Download, MapPin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  const { data: siteData } = useQuery({
    queryKey: ['/content/site.json'],
    queryFn: async () => {
      const response = await fetch('/content/site.json');
      return response.json();
    },
  });

  const handleResumeDownload = () => {
    console.log("Resume download clicked");
    window.open("/Sparsh_Shah_Resume.pdf", "_blank");
  };

  const handleEmailClick = () => {
    console.log("Email clicked");
    window.location.href = `mailto:${siteData?.email}`;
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          {/* Profile Section */}
          <div className="lg:col-span-1 space-y-8">
            <div className="text-center lg:text-left">
              <div className="relative inline-block group mb-8">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                <img
                  src="/profile.jpg"
                  alt="Portrait of Sparsh Shah"
                  className="relative w-48 h-48 rounded-full object-cover border-4 border-background shadow-xl hover:scale-102 transition-transform duration-300"
                  data-testid="img-about-profile"
                />
              </div>
              
              <h1 className="text-3xl font-bold mb-2">{siteData.name}</h1>
              <p className="text-xl text-muted-foreground mb-4">{siteData.tagline}</p>
              
              <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground mb-6">
                <MapPin className="h-4 w-4" />
                <span>{siteData.location}</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={handleEmailClick}
                  className="hover-elevate active-elevate-2"
                  data-testid="button-email-contact"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Get in touch
                </Button>
                <Button
                  variant="outline"
                  onClick={handleResumeDownload}
                  data-testid="button-about-resume"
                  className="hover-elevate active-elevate-2"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Resume
                </Button>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="lg:col-span-2 space-y-12">
            {/* Bio */}
            <section>
              <h2 className="text-2xl font-bold mb-6">About Me</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  I'm a passionate Software Engineer II with over 3 years of experience building 
                  reliable backend systems and data pipelines. Currently at Precisely, I own a 
                  multi-pass, real-time geocoding API that serves high-volume traffic with robust 
                  error handling and observability.
                </p>
                <p>
                  My expertise lies in crafting production-grade Java applications using Spring Boot, 
                  designing efficient PostgreSQL schemas, and implementing cloud-native solutions on AWS. 
                  I have a strong analytical mindset for debugging complex production issues and a 
                  curiosity for solving problems at scale.
                </p>
                <p>
                  Beyond writing code, I enjoy mentoring fellow developers, optimizing CI/CD pipelines, 
                  and sharing insights about building reliable systems. I'm particularly interested in 
                  the intersection of data engineering and backend development, where performance and 
                  reliability are paramount.
                </p>
              </div>
            </section>

            {/* Core Strengths */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Core Strengths</h2>
              <div className="space-y-4">
                {siteData.highlights.map((highlight: string, index: number) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Technical Skills</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-muted-foreground">Backend & Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Java", "Spring Boot", "Go", "Python"].map((skill) => (
                      <TechBadge key={skill} tech={skill} variant="default" />
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-muted-foreground">Data & Storage</h3>
                  <div className="flex flex-wrap gap-2">
                    {["PostgreSQL", "Airflow", "Spark"].map((skill) => (
                      <TechBadge key={skill} tech={skill} variant="secondary" />
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-muted-foreground">Cloud & DevOps</h3>
                  <div className="flex flex-wrap gap-2">
                    {["AWS", "Shell scripting", "Cloud-native"].map((skill) => (
                      <TechBadge key={skill} tech={skill} variant="outline" />
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-muted-foreground">Fundamentals</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Data Structures & Algorithms"].map((skill) => (
                      <TechBadge key={skill} tech={skill} variant="secondary" />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Personal Interests */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Beyond Code</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  When I'm not debugging production issues or optimizing database queries, you'll find me 
                  exploring new backend technologies, contributing to open-source projects, or writing about 
                  the lessons learned from building systems at scale.
                </p>
                <p>
                  I'm always eager to connect with fellow engineers, share knowledge, and collaborate on 
                  interesting technical challenges. Whether it's discussing database design patterns or 
                  troubleshooting complex system architectures, I believe in the power of community and 
                  continuous learning.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}