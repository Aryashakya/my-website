import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__mark">Arya Shakya</p>
        <p className="footer__legal">
          &copy; {new Date().getFullYear()} Arya Shakya. Built with Next.js, three.js and GSAP.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
