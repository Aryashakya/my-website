"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import HeroReel from "./HeroReel";
import HeroStream from "./HeroStream";

gsap.registerPlugin(useGSAP, SplitText);

// The resume on the first screen: who, now, built, research, stack, contact.
const COLUMNS = [
  {
    head: "Now",
    lines: ["MLExperts.ai", "Software Engineer (SD2)", "May 2024 to now"],
  },
  {
    head: "Built",
    lines: ["AI Tutor, auto-grading", "Orchire, candidate scoring", "ConsoliDocs, LLM evals", "Amortec, data pipeline"],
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
  const root = useRef(null);
  const caption = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".hero__statement", { type: "lines", mask: "lines" });
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hero__col", { y: 14, autoAlpha: 0, duration: 0.9, stagger: 0.06 }, 0)
          .from(split.lines, { yPercent: 105, duration: 1.2, stagger: 0.09 }, 0.15)
          .from(".hero__actions > *", { y: 10, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, 0.6)
          .from(".reel__caption", { autoAlpha: 0, duration: 0.8 }, 1.1);
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root}>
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

      <div className="reel">
        <div className="container reel__caption" ref={caption}>
          <span className="reel__dot" aria-hidden="true" />
          <span data-reel-title>Aakhah, Nepal Lipi text recognition</span>
          <a data-reel-link href="https://aakhah.vercel.app/demo" target="_blank" rel="noreferrer">
            Open the demo
          </a>
          <span className="reel__hint">Drag to look through the work</span>
        </div>
        <HeroReel captionRef={caption} />
      </div>
    </section>
  );
};

export default HeroSection;
