import { TechBadge } from '../TechBadge'

export default function TechBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <TechBadge tech="Java" />
      <TechBadge tech="Spring Boot" />
      <TechBadge tech="PostgreSQL" variant="outline" />
      <TechBadge tech="Docker" variant="default" />
    </div>
  )
}