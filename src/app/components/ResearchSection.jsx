import React from "react";

export const PAPERS = [
  {
    title:
      "Nepal Script Text Recognition from Ancient Artifacts: Challenges and Opportunities",
    venue: "LREC 2026, main conference, pages 3161 to 3170",
    body: "OCR for Nepal Script on stone inscriptions and manuscripts with YOLOv8, CRNN and CTC loss, trained on 5,219 curated text lines. It generalised to wooden and copper-plate inscriptions it had not seen.",
    figure: "12.61%",
    measure: "character error rate on 41,752 augmented samples",
    url: "https://lrec.elra.info/lrec2026-main-248",
    where: "the LREC 2026 site",
  },
  {
    title: "Nepal Script Text Recognition using CRNN CTC Architecture",
    venue: "SIGUL 2024, LREC-COLING",
    body: "A first research contribution toward digitising Nepal Script: a CRNN and CTC model with a dataset of handwritten and printed samples.",
    figure: "6.65%",
    measure: "character error rate, with 13.11% word error rate",
    url: "https://aclanthology.org/2024.sigul-1.29/",
    where: "the ACL Anthology",
  },
];

const ResearchSection = () => {
  return (
    <section className="research" id="research">
      <div className="container">
        <h2 className="research__title">Research</h2>
        <ul className="papers">
          {PAPERS.map((p) => (
            <li className="paper" key={p.title}>
              <p className="paper__venue">{p.venue}</p>
              <h3 className="paper__title">{p.title}</h3>
              <p className="paper__body">{p.body}</p>
              <p className="paper__figure">
                <span className="paper__num">{p.figure}</span>
                <span className="paper__measure">{p.measure}</span>
              </p>
              <a className="paper__link" href={p.url} target="_blank" rel="noreferrer">
                Read the paper <span className="paper__where">on {p.where}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ResearchSection;
