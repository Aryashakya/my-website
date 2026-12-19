"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="facts facts--skills">
        <li>Python</li>
        <li>JavaScript</li>
        <li>Django</li>
        <li>Django REST Framework</li>
        <li>LangChain</li>
        <li>Celery</li>
        <li>PostgreSQL</li>
        <li>MySQL</li>
        <li>AWS</li>
        <li>Docker</li>
        <li>Redis</li>
        <li>Git</li>
        <li>OpenCV</li>
        <li>Pandas</li>
        <li>NumPy</li>
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="facts">
        <li>B.E. in Computer Engineering, CGPA 3.8 of 4.0</li>
        <li>Kathmandu University, Dhulikhel, Kavre</li>
        <li>Aug 2019 to Dec 2024</li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();
  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="about" id="about">
      <div className="container about__grid">
        <figure className="portrait crop">
          <div
            className="portrait__slot"
            data-slot="portrait"
            data-alt="A portrait of Arya, head and shoulders, on a plain background"
          >
            <Image
              src="/images/arya-shakya.webp"
              width={600}
              height={600}
              alt="Arya Shakya"
            />
          </div>
        </figure>
        <div className="about__text">
          <h2>About Me</h2>
          <p className="about__body">
            I&apos;m a software engineer who builds AI systems that hold up in
            production: LLM pipelines, agentic workflows, Graph-based RAG and
            the async Celery and Redis infrastructure under them. I work across
            the stack in Django, and my research is on reading Nepal Script
            from ancient inscriptions.
          </p>
          <div className="tabs" role="tablist" aria-label="About Arya">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              Skills
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              Education
            </TabButton>
          </div>
          <div className="tabs__panel" role="tabpanel">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
