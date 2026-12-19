import React from "react";

const ROLES = [
  {
    company: "Ramailo Tech (OPC) Pvt. Ltd.",
    role: "Software Engineer (SD2)",
    dates: "May 2024 to now",
    summary:
      "Scalable AI systems with LLMs, knowledge graphs and agentic workflows, on async, high-concurrency serverless pipelines.",
    work: [
      {
        name: "AI Tutor",
        body: "Homework generation and auto-grading: curriculum-aligned question sets with marking schemes from chapter PDFs in under 60 seconds, and a two-stage grader for handwritten answers with partial credit.",
      },
      {
        name: "Orchire",
        url: "https://orchire.ai",
        body: "An agentic workflow for resume parsing and candidate scoring, built on LangChain, Django REST APIs, Celery and Redis.",
      },
      {
        name: "ConsoliDocs",
        url: "https://consolidocs.com",
        body: "On the AI team: LLM evaluations and tracing with Opik, fine-tuning datasets, and background tasks on Celery, Redis and Amazon SQS.",
      },
      {
        name: "Amortec",
        body: "A serverless financial data pipeline on AWS Lambda, S3 and EC2 for real-time ingestion of structured and semi-structured data.",
      },
    ],
  },
  {
    company: "Ramailo Tech (OPC) Pvt. Ltd.",
    role: "Full Stack Intern",
    dates: "Feb 2024 to Apr 2024",
    summary:
      "REST APIs with Django and DRF, and Celery with Redis for async tasks, to make the backend faster and steadier.",
    work: [],
  },
];

const ExperienceSection = () => {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <h2 className="experience__title">Experience</h2>
        <ol className="ledger">
          {ROLES.map((r) => (
            <li className="ledger__row" key={r.role}>
              <div className="ledger__when">
                <p className="ledger__dates">{r.dates}</p>
                <h3 className="ledger__role">{r.role}</h3>
                <p className="ledger__company">{r.company}</p>
              </div>
              <div className="ledger__what">
                <p className="ledger__summary">{r.summary}</p>
                {r.work.length > 0 && (
                  <ul className="ledger__work">
                    {r.work.map((w) => (
                      <li key={w.name}>
                        <h4 className="ledger__name">
                          {w.url ? (
                            <a href={w.url} target="_blank" rel="noreferrer">
                              {w.name}
                            </a>
                          ) : (
                            w.name
                          )}
                        </h4>
                        <p>{w.body}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
