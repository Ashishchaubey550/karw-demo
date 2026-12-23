"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { startCursor, startScroll } from "@/lib/scroll";

/** Motion for the project pages. */
export default function ProjectMotion() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("anim")) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    root.classList.add("booted", "ready");
    const { stop } = startScroll();
    const stopCursor = startCursor(document.querySelector<HTMLElement>(".cursor")!);
    let gone = false;
    let ctx: gsap.Context | undefined;

    document.fonts.ready.then(() => {
      if (gone) return;
      ctx = gsap.context(() => {
        const title = SplitText.create(".case-hero h1", { type: "lines", mask: "lines", linesClass: "ln" });
        gsap.from(title.lines, { yPercent: 115, duration: 1.3, stagger: 0.1, ease: "expo.out", delay: 0.15 });
        gsap.from(".case-hero p", { opacity: 0, y: 20, duration: 1, delay: 0.6, ease: "power3.out" });
        gsap.fromTo(".case-hero img", { scale: 1.14 }, { scale: 1, duration: 2, ease: "expo.out" });
        gsap.to(".case-hero .case-photo", {
          yPercent: 16,
          ease: "none",
          scrollTrigger: { trigger: ".case-hero", start: "top top", end: "bottom top", scrub: true },
        });
        const lead = SplitText.create(".case-lead", { type: "words" });
        gsap.fromTo(lead.words, { opacity: 0.16 }, {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".case-lead", start: "top 85%", end: "bottom 55%", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>(".case-rooms > div").forEach((el) => {
          gsap.from(el.children, { y: 34, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
        });
        gsap.utils.toArray<HTMLElement>(".case-grid .shot").forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(14% 7% 0% 7%)" }, {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 98%", end: "top 55%", scrub: true },
          });
        });
        gsap.fromTo(".case-next img", { yPercent: -10 }, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: { trigger: ".case-next", start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      ScrollTrigger.refresh();
    });
    return () => {
      gone = true;
      ctx?.revert();
      stopCursor();
      stop();
    };
  }, []);
  return <div className="cursor" aria-hidden="true"><span>View</span></div>;
}
