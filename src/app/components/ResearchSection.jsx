import React from "react";

const PAPERS = [
  {
    title:
      "Nepal Script Text Recognition from Ancient Artifacts: Challenges and Opportunities",
    venue: "LREC 2026, main conference, pages 3161 to 3170",
    body: "OCR for Nepal Script on stone inscriptions and manuscripts with YOLOv8, CRNN and CTC loss, trained on 5,219 curated text lines. It generalised to wooden and copper-plate inscriptions it had not seen.",
    figure: "12.61%",
    measure: "character error rate on 41,752 augmented samples",
  },
  {
    title: "Nepal Script Text Recognition using CRNN CTC Architecture",
    venue: "SIGUL 2024, LREC-COLING",
    body: "The first research contribution toward digitising Nepal Script: a CRNN and CTC model with a dataset of handwritten and printed samples.",
    figure: "6.65%",
    measure: "character error rate, with 13.11% word error rate",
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
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ResearchSection;
