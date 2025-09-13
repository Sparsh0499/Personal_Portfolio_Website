import { Hero } from '../Hero'

const mockSiteData = {
  name: "Sparsh Shah",
  tagline: "Software Engineer II • Backend & Data • Spring Boot, Go, Postgres", 
  location: "Noida, India",
  hero: {
    headline: "I build reliable, high-throughput APIs and data pipelines.",
    subheadline: "Real-time geocoding, PostgreSQL craftsmanship, and production-grade Java at scale."
  },
  social: {
    github: "https://github.com/Sparsh0499",
    linkedin: "https://www.linkedin.com/in/sparsh--shah/"
  }
}

export default function HeroExample() {
  return <Hero siteData={mockSiteData} />
}