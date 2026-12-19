"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import HeroGraph from "./HeroGraph";

gsap.registerPlugin(useGSAP);

const HeroSection = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hero__name", { y: 28, autoAlpha: 0, duration: 1.2 }, 0.1)
          .from(".hero__lead", { y: 18, autoAlpha: 0, duration: 1.1 }, 0.3)
          .from(".hero__actions > *", { y: 12, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.45);
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root}>
      <HeroGraph />
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 className="hero__name">Arya Shakya</h1>
          <p className="lead hero__lead">
            Software engineer at MLExperts.ai. I build LLM systems, agentic
            workflows and knowledge graphs, and my research teaches machines to
            read Nepal Script.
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
              className="btn btn--on-stone"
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
