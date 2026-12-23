"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { startCursor, startScroll } from "@/lib/scroll";

/** Smooth scrolling and every scroll-driven scene below the hero. */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("anim")) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const $$ = (s: string, el: ParentNode = document) => gsap.utils.toArray<HTMLElement>(s, el as Element);
    const $ = (s: string) => document.querySelector<HTMLElement>(s)!;

    const { lenis, stop } = startScroll();
    const stopCursor = startCursor($(".cursor"));

    const mm = gsap.matchMedia();
    const wide = "(min-width: 861px) and (min-height: 540px)";

    // Projects: vertical scroll becomes a walk past the work.
    mm.add(wide, () => {
      const section = $(".projects"), track = $(".track");
      const dist = () => track.scrollWidth - window.innerWidth;
      const size = () => {
        section.style.height = `${dist() + window.innerHeight}px`;
      };
      size();
      ScrollTrigger.addEventListener("refreshInit", size);
      const walk = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
      });
      $$(".shot img", track).forEach((img) => {
        gsap.fromTo(img, { xPercent: -7 }, {
          xPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: img.parentElement!, containerAnimation: walk, start: "left right", end: "right left", scrub: true },
        });
      });
      $$(".panel-text", track).forEach((el) => {
        gsap.from(el.children, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: el, containerAnimation: walk, start: "left 88%", toggleActions: "play none none reverse" },
        });
      });
      gsap.from(".materials span", {
        scaleY: 0,
        transformOrigin: "50% 100%",
        duration: 0.9,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".materials", containerAnimation: walk, start: "left 80%" },
      });
      // Tabbing to a project that is off screen scrolls it into view.
      const focus = (e: FocusEvent) => {
        const el = e.target as HTMLElement;
        if (!el.matches(":focus-visible")) return;
        track.parentElement!.scrollLeft = 0;
        const r = el.getBoundingClientRect();
        if (r.left > 0 && r.right < window.innerWidth) return;
        const x = r.left - track.getBoundingClientRect().left;
        lenis.scrollTo(section.offsetTop + Math.min(dist(), Math.max(0, x - window.innerWidth * 0.2)));
      };
      track.addEventListener("focusin", focus);

      // Services: one niche, recut for each service.
      const stage = $(".svc-stage");
      $$(".svc-item").forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (!self.isActive) return;
            stage.dataset.active = String(i);
            $$(".svc-item").forEach((x) => x.classList.toggle("is-on", x === item));
          },
        });
      });
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", size);
        track.removeEventListener("focusin", focus);
        section.style.height = "";
      };
    });

    // Small screens keep a vertical flow, with each photo uncovered as it arrives.
    mm.add(`not all and ${wide}`, () => {
      $$(".track .shot, .svc-item .niche").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(18% 9% 0% 9%)" }, {
          clipPath: "inset(-1% -1% -1% -1%)",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 98%", end: "top 45%", scrub: true },
        });
      });
      $$(".track .shot img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -6 }, {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: img.parentElement!, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    mm.add("all", () => {
      // Process: scrolling turns the drawing into the finished room.
      const compare = $(".compare"), steps = $$(".steps li");
      ScrollTrigger.create({
        trigger: ".process-pin",
        start: "top top",
        end: "bottom bottom",
        onUpdate: ({ progress }) => {
          const p = gsap.utils.clamp(0, 1, (progress - 0.06) / 0.86);
          compare.style.setProperty("--v", `${(1 - p) * 100}%`);
          const on = Math.min(steps.length - 1, Math.floor(progress * steps.length));
          steps.forEach((s, i) => {
            s.classList.toggle("is-on", i === on);
            s.classList.toggle("is-done", i < on);
          });
        },
      });
      steps[0].classList.add("is-on");
      gsap.from(".time dd span", {
        scaleX: 0,
        transformOrigin: "0 50%",
        duration: 1.4,
        stagger: 0.15,
        ease: "expo.out",
        scrollTrigger: { trigger: ".time", start: "top 80%" },
      });

      // Studio: the portrait opens out of an arch.
      const photo = $(".studio-photo");
      const arch = () => {
        const r = photo.clientWidth * 0.34;
        return `inset(14% 16% 0% 16% round ${r}px ${r}px 0px 0px)`;
      };
      gsap.fromTo(photo, { clipPath: arch }, {
        clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
        ease: "none",
        scrollTrigger: { trigger: photo, start: "top 85%", end: "top 5%", scrub: true, invalidateOnRefresh: true },
      });
      gsap.fromTo(photo.querySelector("img"), { scale: 1.18 }, {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom bottom", scrub: true },
      });

      gsap.from("details", {
        y: 40,
        opacity: 0,
        stagger: 0.07,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".faq-list", start: "top 82%" },
      });
      gsap.from(".form > *", {
        y: 34,
        opacity: 0,
        stagger: 0.07,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".form", start: "top 85%" },
      });

      // Footer: the wordmark rises out of the wall.
      gsap.from(".mark svg path", {
        yPercent: 70,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: { trigger: ".mark", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
      });
    });

    let splits: SplitText[] = [];
    let gone = false;
    document.fonts.ready.then(() => {
      if (gone) return;
      mm.add("all", () => {
        splits = $$("[data-lines]").map((el) =>
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "ln",
            autoSplit: true,
            onSplit: (s) =>
              gsap.from(s.lines, {
                yPercent: 115,
                duration: 1.2,
                stagger: 0.1,
                ease: "expo.out",
                scrollTrigger: { trigger: el, start: "top 86%" },
              }),
          }),
        );
        $$("[data-words]").forEach((el) => {
          const s = SplitText.create(el, { type: "words" });
          splits.push(s);
          gsap.fromTo(s.words, { opacity: 0.16 }, {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: true },
          });
        });
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      gone = true;
      stopCursor();
      splits.forEach((s) => s.revert());
      mm.revert();
      stop();
    };
  }, []);

  return <div className="cursor" aria-hidden="true"><span>View</span></div>;
}
