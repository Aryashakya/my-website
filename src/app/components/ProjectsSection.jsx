import React from "react";
import ProjectCard from "./ProjectCard";

const projectsData = [
  {
    id: 1,
    title: "Aakhah: Nepal Lipi Text Recognition System",
    description:
      "A system for recognizing handwritten as well as typed texts in Nepal Lipi and converting physical documents into a digital version using the CRNN CTC architecture.",
    image: "/images/projects/aakhah.png",
    kind: null,
    gitUrl: null,
  },
  {
    id: 2,
    title: "HeritageKunja Mobile Application",
    description:
      " A cross-platform mobile application built using Flutter and Firebase that provides a medium to learn and share information related to cultural heritage.",
    image: "",
    kind: "Mobile",
    gitUrl: null,
  },
  {
    id: 3,
    title: "Food Delivery Website",
    description:
      "A food delivery website built using MongoDB, Expressjs, and NodeJS for viewing and ordering food, along with an admin panel to manage orders.",
    image: "/images/projects/laptey.webp",
    kind: "Web",
    gitUrl: "https://github.com/ashutoshbr/Laptey",
  },
  {
    id: 4,
    title: "eLedger",
    description:
      "A transaction management system built using Qt for a graphical user interface and SQLite as a database that allows users to store and view their transactions.",
    image: "/images/projects/eledger.png",
    kind: "Desktop",
    gitUrl: "https://github.com/ashutoshbr/e-Ledger",
  },
  {
    id: 5,
    title: "Financial Calculator",
    description:
      "A mobile application built using Flutter that calculates taxes such as income taxes and vehicle taxes, and interest payments (EMI).",
    image: "",
    kind: "Mobile",
    gitUrl: "https://github.com/SarinSthapit/Financial-Calculator",
  },
  {
    id: 6,
    title: "Text Summarization System",
    description:
      "An abstractive text summarization system built using the encoder-decoder Transformer model to generate a concise summary of lengthy texts.",
    image: "",
    kind: null,
    gitUrl: "https://github.com/SarinSthapit/Text-Summarization-System",
  },
];

const pictured = projectsData.filter((p) => p.image);
const smaller = projectsData.filter((p) => !p.image);

const ProjectsSection = () => {
  return (
    <section className="work" id="projects">
      <div className="container">
        <h2 className="work__title">Projects</h2>
        <ul className="index">
          {pictured.map((project, index) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              kind={project.kind}
              lead={index === 0}
            />
          ))}
        </ul>
        <h3 className="work__sub">Smaller projects</h3>
        <ul className="index index--small">
          {smaller.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description.trim()}
              gitUrl={project.gitUrl}
              kind={project.kind}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProjectsSection;
