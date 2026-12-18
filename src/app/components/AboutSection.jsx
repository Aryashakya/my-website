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
        <li>Flutter</li>
        <li>Node.js</li>
        <li>Express</li>
        <li>React</li>
        <li>Javascript</li>
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="facts">
        <li>BE in Computer Engineering</li>
        <li>Kathmandu University, Dhulikhel</li>
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="facts">
        <li>Python</li>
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
              src="/images/heroimage.png"
              width={500}
              height={500}
              alt="Arya Shakya"
            />
          </div>
        </figure>
        <div className="about__text">
          <h2>About Me</h2>
          <p className="about__body">
            I have always been curious and fascinated by technology. During the
            learning process, I have learned about different programming
            languages and technologies like C++, JavaScript, Flutter,etc. by
            working on related projects. Currently, I am exploring Machine
            Learning and Deep Learning as well.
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
            <TabButton
              selectTab={() => handleTabChange("certifications")}
              active={tab === "certifications"}
            >
              Certifications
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
