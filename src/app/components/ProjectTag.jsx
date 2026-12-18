import React from "react";

const ProjectTag = ({ name, onClick, isSelected }) => {
  return (
    <button
      type="button"
      className={isSelected ? "filter filter--active" : "filter"}
      aria-pressed={isSelected}
      onClick={() => onClick(name)}
    >
      {name}
    </button>
  );
};

export default ProjectTag;
