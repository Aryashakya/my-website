import React from "react";

const GUIDES = [
  { id: "ascender", label: "Ascender 800" },
  { id: "cap", label: "Cap height 700" },
  { id: "x", label: "x-height 520" },
  { id: "baseline", label: "Baseline 0" },
  { id: "descender", label: "Descender \u2212247" },
];

const HeroSection = () => {
  return (
    <section className="hero proof">
      <div className="container hero__inner">
        <div className="specimen">
          <h1 className="specimen__name">Arya Shakya</h1>
          <div className="guides" aria-hidden="true">
            {GUIDES.map((g, i) => (
              <span
                key={g.id}
                className={`guide guide--${g.id}`}
                style={{ "--i": i }}
              >
                <span className="guide__label">{g.label}</span>
              </span>
            ))}
          </div>
          <p className="specimen__note" aria-hidden="true">
            Hedvig Letters Serif, in units of 1000
          </p>
        </div>
        <div className="hero__foot">
          <p className="lead hero__lead">
            Software engineer at MLExperts.ai, building AI systems with LLMs,
            knowledge graphs and serverless infrastructure.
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
