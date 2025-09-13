import { useQuery } from "@tanstack/react-query";
import { Timeline } from "@/components/Timeline";

export default function Experience() {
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
          <h1 className="text-4xl font-bold mb-4">Experience</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            My professional journey building reliable backend systems and data pipelines at scale.
          </p>
        </div>

        <Timeline experiences={siteData.experience} />
      </div>
    </div>
  );
}