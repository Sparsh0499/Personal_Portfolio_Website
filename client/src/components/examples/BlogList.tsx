import { BlogList } from '../BlogList'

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
]

export default function BlogListExample() {
  return <BlogList posts={mockPosts} />
}