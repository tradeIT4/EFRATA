"use client";

import { useEffect } from "react";

const revealSelectors = [
  ".hero-copy",
  ".floating-ui .glass-card",
  ".section-heading",
  ".content-card",
  ".value-pill",
  ".trust-metrics > div",
];

export default function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    body.classList.add("motion-enhanced");

    const revealItems = Array.from(document.querySelectorAll(revealSelectors.join(",")));
    revealItems.forEach((item, index) => {
      item.classList.add("reveal-item");
      item.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.16 }
    );

    revealItems.forEach((item) => observer.observe(item));

    let ticking = false;
    const updateScrollMotion = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = window.scrollY / maxScroll;
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
      root.style.setProperty("--parallax-y", `${Math.min(window.scrollY * 0.22, 180).toFixed(1)}px`);
      root.style.setProperty("--hero-card-shift", `${Math.min(window.scrollY * -0.08, 0).toFixed(1)}px`);
      ticking = false;
    };

    const requestScrollUpdate = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollMotion);
        ticking = true;
      }
    };

    updateScrollMotion();
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", requestScrollUpdate);
      window.removeEventListener("resize", requestScrollUpdate);
      body.classList.remove("motion-enhanced");
    };
  }, []);

  return null;
}
