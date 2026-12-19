"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import HeroStone from "./HeroStone";

gsap.registerPlugin(useGSAP);

const HeroSection = () => {
  const root = useRef(null);
  const name = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hero__lead", { y: 20, autoAlpha: 0, duration: 1.2 }, 2.4)
          .from(".hero__actions > *", { y: 14, autoAlpha: 0, duration: 1, stagger: 0.1 }, 2.6);
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root}>
      <HeroStone nameRef={name} />
      <div className="container hero__inner">
        <h1 className="hero__name" ref={name}>
          <span className="hero__word">Arya</span>{" "}
          <span className="hero__word">Shakya</span>
        </h1>
        <div className="hero__foot">
          <p className="lead hero__lead">
            Software engineer at MLExperts.ai, building AI systems with LLMs,
            knowledge graphs and serverless infrastructure. My research teaches
            machines to read Nepal Script cut in stone.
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
