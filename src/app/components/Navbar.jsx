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
          Arya Shakya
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
      {navbarOpen ? <MenuOverlay links={navLinks} /> : null}
    </nav>
  );
};

export default Navbar;
