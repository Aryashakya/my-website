"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Smooth wheel and trackpad scrolling with Lenis. People who ask their system
// for less motion keep the browser's own scrolling, and touch stays native.
const SmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.12 });

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const id = decodeURIComponent(link.getAttribute("href").slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      event.preventDefault();
      history.pushState(null, "", `#${id}`);
      // Wait a frame so the phone menu has closed and the layout has settled.
      // Lenis reads the CSS scroll-padding-top itself, so the sticky nav never
      // covers a section after a jump.
      requestAnimationFrame(() => lenis.scrollTo(target));
      // Move keyboard focus to the section, as a normal anchor jump does.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      lenis.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;
