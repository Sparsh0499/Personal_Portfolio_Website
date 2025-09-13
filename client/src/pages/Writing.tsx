import { useQuery } from "@tanstack/react-query";
import { BlogList } from "@/components/BlogList";

// todo: remove mock functionality - replace with actual MDX data fetching
const mockPosts = [
  {
    title: "Building Reliable Java APIs: Lessons from Production",
    excerpt: "After maintaining production APIs at scale for over two years, I've learned that reliability isn't just about writing correct code—it's about anticipating failures and designing systems that gracefully handle them.",
    date: "March 15, 2024",
    slug: "java-api-reliability",
    readTime: "8 min read"
  },
  {
    title: "PostgreSQL Triggers: Best Practices from the Trenches",
    excerpt: "During my work on audit table implementation for a major client, I learned that PostgreSQL triggers are powerful tools—but with great power comes great responsibility.",
    date: "February 8, 2024",
    slug: "postgres-triggers-best-practices", 
    readTime: "6 min read"
  }
];

export default function Writing() {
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Writing</h1>
          <p className="text-xl text-muted-foreground">
            {siteData.writing_intro}
          </p>
        </div>

        <BlogList posts={mockPosts} showAll={true} />

        {/* Coming Soon Section */}
        <div className="mt-20 pt-12 border-t text-center">
          <h2 className="text-2xl font-semibold mb-4">More Coming Soon</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I'm currently working on articles about database optimization strategies, 
            microservices communication patterns, and lessons from debugging production incidents. 
            Follow me on LinkedIn to get notified when new posts are published.
          </p>
        </div>
      </div>
    </div>
  );
}