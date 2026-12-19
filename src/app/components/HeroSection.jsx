import React from "react";
import HeroStream from "./HeroStream";

// The resume on the first screen: who, now, built, research, stack, contact.
const COLUMNS = [
  {
    head: "Now",
    lines: ["MLExperts.ai", "Software Engineer (SD2)", "May 2024 to now"],
  },
  {
    head: "Built",
    lines: ["AI Tutor, auto-grading", "Orchire, candidate scoring", "LLM evals and tracing", "Amortec, data pipeline"],
  },
  {
    head: "Research",
    lines: ["LREC 2026, Nepal Script on stone", "SIGUL 2024, Nepal Script OCR", "B.E., Kathmandu University"],
  },
  {
    head: "Stack",
    lines: ["Python, Django, DRF", "LangChain, OpenAI SDK", "Celery, Redis, PostgreSQL", "AWS Lambda, SQS, ECS"],
  },
];

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__cols">
          <div className="hero__col hero__col--who">
            <h1 className="hero__name">Arya Shakya</h1>
            <p className="hero__role">Software engineer, AI systems</p>
          </div>
          {COLUMNS.map((c) => (
            <div className={`hero__col hero__col--${c.head.toLowerCase()}`} key={c.head}>
              <p className="hero__head">{c.head}</p>
              <ul className="hero__lines">
                {c.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <HeroStream />

        <div className="hero__middle">
          <p className="hero__statement">
            I build AI systems that hold up in production, and I teach machines
            to read Nepal Script cut in stone.
          </p>
          <div className="hero__actions">
            <a href="mailto:ryaashakya@gmail.com" className="btn btn--primary">
              Contact Me
            </a>
            <a
              href="AryaShakyaResume.pdf"
              download="AryaShakyaResume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
