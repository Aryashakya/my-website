import React from "react";
import Link from "next/link";

const linkLabel = (gitUrl) => {
  if (gitUrl.startsWith("https://github.com")) return "Source on GitHub";
  if (gitUrl.startsWith("http")) return "Open the demo";
  return "View project";
};

const ProjectCard = ({ imgUrl, title, description, gitUrl, kind, lead }) => {
  const hasImage = Boolean(imgUrl);
  const classes = [
    "project",
    hasImage ? "project--pictured" : "project--text",
    lead ? "project--lead" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <li className={classes}>
      <div className="project__text">
        <h3 className="project__title">{title}</h3>
        {kind ? <p className="project__kind">{kind}</p> : null}
        <p className="project__body">{description}</p>
        {gitUrl ? (
          <Link href={gitUrl} className="project__link">
            {linkLabel(gitUrl)}
          </Link>
        ) : null}
      </div>
      {hasImage ? (
        <figure className="project__shot crop">
          <div
            className="project__slot"
            data-slot={`shot-${title.split(" ")[0].toLowerCase()}`}
            data-kind="product"
            data-alt={`A screenshot of ${title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgUrl}
              alt={`${title}, screenshot`}
              loading="lazy"
              width="1600"
              height="1000"
            />
          </div>
        </figure>
      ) : null}
    </li>
  );
};

export default ProjectCard;
