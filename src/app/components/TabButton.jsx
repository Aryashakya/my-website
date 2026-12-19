import React from "react";

const TabButton = ({ active, selectTab, children }) => {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={active ? "tab tab--active" : "tab"}
      onClick={selectTab}
    >
      {children}
    </button>
  );
};

export default TabButton;
