"use client";
import React, { useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import MenuOverlay from "./MenuOverlay";

const navLinks = [
  {
    title: "About",
    path: "#about",
  },
  {
    title: "Experience",
    path: "#experience",
  },
  {
    title: "Research",
    path: "#research",
  },
  {
    title: "Projects",
    path: "#projects",
  },
  {
    title: "Contact",
    path: "#contact",
  },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  return (
    <nav className="slab">
      <div className="container slab__row">
        <Link href={"/"} className="slab__mark" aria-label="Arya Shakya, home">
          {/* The name in Nepal Script (Newa), read into English as a line passes over it */}
          <span className="mark__word" aria-hidden="true">
            <span className="mark__newa" lang="new">{"\u{11401}\u{1142C}\u{11442}\u{1142B}"}</span>
            <span className="mark__latin">Arya</span>
          </span>
          <span className="mark__word" aria-hidden="true">
            <span className="mark__newa" lang="new">{"\u{11431}\u{11435}\u{1140E}\u{11442}\u{1142B}"}</span>
            <span className="mark__latin">Shakya</span>
          </span>
          <span className="mark__scan" aria-hidden="true" />
        </Link>
        <div className="mobile-menu slab__toggle">
          {!navbarOpen ? (
            <button
              type="button"
              onClick={() => setNavbarOpen(true)}
              className="slab__button"
              aria-label="Open the menu"
              aria-expanded="false"
            >
              <Bars3Icon className="slab__icon" aria-hidden="true" data-slot={undefined} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setNavbarOpen(false)}
              className="slab__button"
              aria-label="Close the menu"
              aria-expanded="true"
            >
              <XMarkIcon className="slab__icon" aria-hidden="true" data-slot={undefined} />
            </button>
          )}
        </div>
        <div className="menu slab__menu" id="navbar">
          <ul className="slab__links">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink href={link.path} title={link.title} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {navbarOpen ? <MenuOverlay links={navLinks} onPick={(e) => { if (e.target.closest("a")) setNavbarOpen(false); }} /> : null}
    </nav>
  );
};

export default Navbar;
