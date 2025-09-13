import { Timeline } from '../Timeline'

const mockExperiences = [
  {
    title: "Software Engineer II",
    company: "Precisely",
    companyUrl: "https://www.precisely.com/",
    team: "Cloud-Native Team",
    teamUrl: "https://cloudnative.precisely.com/#/",
    period: "Jul 2022 – Present",
    bullets: [
      "Owning a multi-pass, real-time geocoding REST API (Spring Boot).",
      "Crafting and designing location-based solutions to help clients make better business decisions.",
      "Mentoring and onboarding developers in solution development, debugging, and programming best practices."
    ]
  },
  {
    title: "Software Engineer Intern", 
    company: "Precisely",
    companyUrl: "https://www.precisely.com/",
    period: "Jan 2022 – Jun 2022",
    bullets: [
      "Contributed to SaaS Platform Services in Go; built SendGrid templates for notifying 20+ clients.",
      "CI/CD with GitLab: ~40% faster deploys and higher release frequency via testing and pipeline optimizations."
    ]
  }
]

export default function TimelineExample() {
  return <Timeline experiences={mockExperiences} />
}