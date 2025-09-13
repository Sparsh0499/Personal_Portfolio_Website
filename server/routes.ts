import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { ZodError } from "zod";
import { promises as fs } from "fs";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      console.log(`New contact submission from ${submission.email}: ${submission.subject}`);
      
      res.json({ 
        success: true, 
        message: "Message sent successfully!",
        id: submission.id 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  // REMOVED: Contact submissions endpoint for security
  // Admin access to submissions should be implemented separately with proper authentication

  // Serve site content
  app.get("/api/site", async (req, res) => {
    try {
      const siteDataPath = path.join(process.cwd(), "content", "site.json");
      const siteData = await fs.readFile(siteDataPath, "utf-8");
      res.json(JSON.parse(siteData));
    } catch (error) {
      console.error("Error loading site data:", error);
      res.status(500).json({ 
        success: false, 
        message: "Could not load site data" 
      });
    }
  });

  // Serve blog posts list
  app.get("/api/blog", async (req, res) => {
    try {
      const writingPath = path.join(process.cwd(), "content", "writing");
      const files = await fs.readdir(writingPath);
      const mdxFiles = files.filter(file => file.endsWith('.mdx'));
      
      const posts = await Promise.all(
        mdxFiles.map(async (file) => {
          const filePath = path.join(writingPath, file);
          const content = await fs.readFile(filePath, "utf-8");
          const slug = file.replace('.mdx', '');
          
          // Extract title and date from content (basic parsing)
          const titleMatch = content.match(/^# (.+)$/m);
          const dateMatch = content.match(/\*Posted on (.+)\*/m);
          const firstParagraph = content.split('\n\n').find(p => 
            p.trim() && !p.startsWith('#') && !p.startsWith('*')
          ) || '';
          
          // Parse date more robustly
          let parsedDate = new Date();
          if (dateMatch?.[1]) {
            const dateStr = dateMatch[1];
            const parsed = new Date(dateStr);
            if (!isNaN(parsed.getTime())) {
              parsedDate = parsed;
            }
          }
          
          return {
            title: titleMatch?.[1] || slug,
            excerpt: firstParagraph.substring(0, 200) + (firstParagraph.length > 200 ? '...' : ''),
            date: dateMatch?.[1] || parsedDate.toLocaleDateString(),
            slug,
            readTime: Math.ceil(content.split(' ').length / 200) + ' min read',
            sortDate: parsedDate
          };
        })
      );
      
      res.json(posts.sort((a, b) => b.sortDate.getTime() - a.sortDate.getTime()).map(({ sortDate, ...post }) => post));
    } catch (error) {
      console.error("Error loading blog posts:", error);
      res.status(500).json({ 
        success: false, 
        message: "Could not load blog posts" 
      });
    }
  });

  // Serve individual blog post
  app.get("/api/blog/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const filePath = path.join(process.cwd(), "content", "writing", `${slug}.mdx`);
      const content = await fs.readFile(filePath, "utf-8");
      
      res.json({ content, slug });
    } catch (error) {
      console.error(`Error loading blog post ${req.params.slug}:`, error);
      res.status(404).json({ 
        success: false, 
        message: "Blog post not found" 
      });
    }
  });

  // Generate sitemap.xml
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const baseUrl = req.protocol + "://" + req.get("host");
      const sitePages = [
        { url: "/", priority: "1.0", changefreq: "monthly" },
        { url: "/about", priority: "0.8", changefreq: "monthly" },
        { url: "/experience", priority: "0.8", changefreq: "monthly" },
        { url: "/projects", priority: "0.8", changefreq: "monthly" },
        { url: "/writing", priority: "0.8", changefreq: "weekly" },
        { url: "/contact", priority: "0.6", changefreq: "monthly" },
      ];

      // Add blog posts to sitemap
      const writingPath = path.join(process.cwd(), "content", "writing");
      const files = await fs.readdir(writingPath);
      const mdxFiles = files.filter(file => file.endsWith('.mdx'));
      
      const blogPages = mdxFiles.map(file => ({
        url: `/writing/${file.replace('.mdx', '')}`,
        priority: "0.7",
        changefreq: "yearly"
      }));

      const allPages = [...sitePages, ...blogPages];

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(page => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <priority>${page.priority}</priority>
    <changefreq>${page.changefreq}</changefreq>
  </url>`).join('\n')}
</urlset>`;

      res.set('Content-Type', 'application/xml');
      res.send(sitemap);
    } catch (error) {
      console.error("Error generating sitemap:", error);
      res.status(500).send("Error generating sitemap");
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
