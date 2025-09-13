import { useQuery } from "@tanstack/react-query";
import { Hero } from "@/components/Hero";
import { TechBadge } from "@/components/TechBadge";
import { ProjectCard } from "@/components/ProjectCard";
import { BlogList } from "@/components/BlogList";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Database, Cloud } from "lucide-react";
import { Link } from "wouter";

// Fallback placeholder posts.  These are used only if no blog data is available from the API.
const fallbackPosts = [
  {
    title: "Building Reliable Java APIs: Lessons from Production",
    excerpt:
      "After maintaining production APIs at scale for over two years, I've learned that reliability isn't just about writing correct code—it's about anticipating failures and designing systems that gracefully handle them.",
    date: "March 15, 2024",
    slug: "java-api-reliability",
    readTime: "8 min read",
  },
  {
    title: "PostgreSQL Triggers: Best Practices from the Trenches",
    excerpt:
      "During my work on audit table implementation for a major client, I learned that PostgreSQL triggers are powerful tools—but with great power comes great responsibility.",
    date: "February 8, 2024",
    slug: "postgres-triggers-best-practices",
    readTime: "6 min read",
  },
];

export default function Home() {
  const { data: siteData } = useQuery({
    queryKey: ['/api/site'],
  });

  const { data: blogPosts } = useQuery({
    queryKey: ['/api/blog'],
  });

  if (!siteData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  // Generate JSON-LD for Person schema
  const personJsonLd = siteData ? {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": siteData.name,
    "url": window.location.origin,
    "jobTitle": "Software Engineer II",
    "worksFor": {
      "@type": "Organization",
      "name": "Precisely"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": siteData.location
    },
    "email": siteData.email,
    "sameAs": [
      siteData.social.github,
      siteData.social.linkedin
    ],
    "description": siteData.hero.headline,
    "image": `${window.location.origin}/profile.jpg`,
    "knowsAbout": siteData.skills
  } : null;

  // Determine which posts to display: use data from API when available
  const posts = (blogPosts && blogPosts.length > 0 ? blogPosts : fallbackPosts) as any[];

  return (
    <div className="min-h-screen">
      <SEO
        title={`${siteData?.name} - ${siteData?.tagline}`}
        description={`${siteData?.hero.headline} ${siteData?.hero.subheadline}`}
        type="profile"
        image={`${window.location.origin}/profile.jpg`}
        url={window.location.href}
        jsonLd={personJsonLd}
      />
      <Hero siteData={siteData!} />

      {/* Highlights Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What I Bring</h2>
            <p className="text-xl text-muted-foreground">
              {siteData?.writing_intro}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center space-y-4 group">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                <Code className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Backend Engineering</h3>
              <p className="text-muted-foreground">
                Production-grade Java and Spring Boot applications with focus on reliability and performance.
              </p>
            </div>
            <div className="text-center space-y-4 group">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                <Database className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Data Systems</h3>
              <p className="text-muted-foreground">
                PostgreSQL expertise, data pipeline design, and real-time processing at scale.
              </p>
            </div>
            <div className="text-center space-y-4 group">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                <Cloud className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Cloud Native</h3>
              <p className="text-muted-foreground">
                AWS infrastructure, containerization, and CI/CD pipeline optimization.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-center">Core Strengths</h3>
            <ul className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {siteData?.highlights?.map((highlight: string, index: number) => (
                <li key={index} className="flex items-start gap-3 p-4 bg-background rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-center mb-8">Technical Skills</h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {siteData?.skills?.map((skill: string) => (
                <TechBadge key={skill} tech={skill} variant="outline" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
            <p className="text-xl text-muted-foreground">
              Key projects that showcase my backend engineering expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {siteData?.projects?.slice(0, 3).map((project: any, index: number) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/projects">
              <Button variant="outline" size="lg" className="hover-elevate active-elevate-2" data-testid="button-view-all-projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Writing */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Recent Writing</h2>
            <p className="text-xl text-muted-foreground">
              {siteData?.writing_intro}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <BlogList posts={posts} />
          </div>
        </div>
      </section>
    </div>
  );
}