import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
  readTime: string;
}

interface BlogListProps {
  posts: BlogPost[];
  showAll?: boolean;
}

export function BlogList({ posts, showAll = false }: BlogListProps) {
  const displayPosts = showAll ? posts : posts.slice(0, 2);

  const handlePostClick = (_slug: string) => {
    // Intentionally left blank.  In production we avoid logging internal events to the console.
  };

  return (
    <div className="space-y-6">
      {displayPosts.map((post, index) => (
        <Card key={index} className="hover-elevate transition-all duration-300 group">
          <CardHeader className="space-y-3">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <CardTitle className="text-xl group-hover:text-primary transition-colors">
              {post.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>
            <Link href={`/writing/${post.slug}`}>
              <Button
                variant="ghost"
                className="p-0 h-auto font-semibold hover:text-primary group hover-elevate"
                onClick={() => handlePostClick(post.slug)}
                data-testid={`button-read-post-${post.slug}`}
              >
                Read more
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}

      {!showAll && posts.length > 2 && (
        <div className="text-center pt-6">
          <Link href="/writing">
            <Button variant="outline" className="hover-elevate active-elevate-2" data-testid="button-view-all-posts">
              View all posts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}