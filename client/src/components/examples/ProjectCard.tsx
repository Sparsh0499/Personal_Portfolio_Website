import { ProjectCard } from '../ProjectCard'

const mockProject = {
  name: "Realtime Geocoding API",
  summary: "Productionized a pre-sales PoC into a scalable, monitored API for high-volume geocoding.",
  impact: "40% faster responses, 2× concurrency; robust error handling and observability.",
  stack: ["Java", "Spring Boot", "PostgreSQL", "Docker"],
  githubUrl: "https://github.com/example/geocoding-api",
  liveUrl: "https://api.example.com"
}

export default function ProjectCardExample() {
  return (
    <div className="max-w-md">
      <ProjectCard project={mockProject} />
    </div>
  )
}