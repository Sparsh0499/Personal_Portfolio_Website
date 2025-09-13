import { Footer } from '../Footer'

const mockSiteData = {
  name: "Sparsh Shah",
  email: "sparshshah1090@gmail.com",
  social: {
    github: "https://github.com/Sparsh0499",
    linkedin: "https://www.linkedin.com/in/sparsh--shah/"
  }
}

export default function FooterExample() {
  return <Footer siteData={mockSiteData} />
}