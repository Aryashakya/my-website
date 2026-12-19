import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import ResearchSection, { PAPERS } from "./components/ResearchSection";
import ProjectsSection from "./components/ProjectsSection";
import EmailSection from "./components/EmailSection";
import Footer from "./components/Footer";
const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

// Structured data, so search engines can tell who the site is about.
const person = {
  "@type": "Person",
  "@id": `${base}/#arya`,
  name: "Arya Shakya",
  url: `${base}/`,
  image: `${base}/images/arya-shakya.webp`,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "MLExperts.ai" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Kathmandu University" },
  knowsAbout: ["Large language models", "Agentic workflows", "Optical character recognition", "Nepal Script"],
  sameAs: ["https://github.com/Aryashakya", "https://www.linkedin.com/in/aryashakya/"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    ...PAPERS.map((p) => ({
      "@type": "ScholarlyArticle",
      headline: p.title,
      name: p.title,
      url: p.url,
      datePublished: p.venue.match(/\d{4}/)[0],
      author: { "@id": person["@id"] },
    })),
  ],
};

export default function Home() {
  return (
    <main className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ResearchSection />
      <ProjectsSection />
      <EmailSection />
      <Footer />
    </main>
  );
}
