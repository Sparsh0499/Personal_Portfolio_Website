import { useQuery } from "@tanstack/react-query";
import { ProjectCard } from "@/components/ProjectCard";

export default function Projects() {
  const { data: siteData } = useQuery({
    queryKey: ['/content/site.json'],
    queryFn: async () => {
      const response = await fetch('/content/site.json');
      return response.json();
    },
  });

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
          <h1 className="text-4xl font-bold mb-4">Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my expertise in building scalable backend systems, 
            optimizing database performance, and solving complex technical challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteData.projects.map((project: any, index: number) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>

        {/* Additional Projects Section */}
        <div className="mt-20 pt-20 border-t">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Additional Work</h2>
            <p className="text-lg text-muted-foreground">
              Other notable projects and contributions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-muted/30 rounded-lg hover-elevate">
              <h3 className="text-xl font-semibold mb-3">Database Migration Automation</h3>
              <p className="text-muted-foreground mb-4">
                Created automated scripts for migrating legacy database schemas to modern PostgreSQL setups, 
                reducing manual effort by 80% and eliminating migration errors.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-background rounded text-sm font-mono">Python</span>
                <span className="px-2 py-1 bg-background rounded text-sm font-mono">PostgreSQL</span>
                <span className="px-2 py-1 bg-background rounded text-sm font-mono">Shell scripting</span>
              </div>
            </div>

            <div className="p-6 bg-muted/30 rounded-lg hover-elevate">
              <h3 className="text-xl font-semibold mb-3">CI/CD Pipeline Optimization</h3>
              <p className="text-muted-foreground mb-4">
                Redesigned GitLab CI/CD pipelines for microservices deployment, achieving 40% faster build times 
                and improving deployment reliability across multiple environments.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-background rounded text-sm font-mono">GitLab CI</span>
                <span className="px-2 py-1 bg-background rounded text-sm font-mono">Docker</span>
                <span className="px-2 py-1 bg-background rounded text-sm font-mono">AWS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}