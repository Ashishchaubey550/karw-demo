"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { createWall, type Niche } from "@/lib/wall-gl";
import Logo from "./Logo";

const ROOM = { w: 1849, h: 1365, focal: 0.53 };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Opening scene. The niches are carved into the wall on load, then scrolling walks the
 * visitor through the arch and into the room. Without motion or WebGL2 the same niches
 * are drawn with CSS instead.
 */
export default function Hero() {
  const pin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("anim") || !pin.current) return;
    root.classList.add("booted"); // tells the check in layout.tsx that the scripts arrived in time
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const q = <T extends HTMLElement>(s: string) => pin.current!.querySelector<T>(s)!;
    const hero = q(".hero"), room = q(".room"), canvas = q<HTMLCanvasElement>("canvas");
    const text = q(".hero-text"), line = q(".hero-line"), intro = q(".intro");
    const cells = gsap.utils.toArray<HTMLElement>(".wall .niche", hero);
    let dead = false;
    let cleanup = () => {};

    const height = new window.Image();
    height.src = "/img/plaster-height.png";
    // Never hold the page back for a slow download: without the relief image the CSS wall is used.
    const ready = Promise.race([
      Promise.all([height.decode().catch(() => null), document.fonts.ready, room.querySelector("img")!.decode().catch(() => null)]),
      new Promise((r) => setTimeout(r, 2500)),
    ]);

    ready.then(() => {
      if (dead) return;
      const wall = height.complete && height.naturalWidth ? createWall(canvas, height) : null;
      if (wall) root.classList.add("gl");

      let W = 0, H = 0, Zend = 1, arch: Niche, others: { el: HTMLElement; l: number; t: number }[] = [];
      const light = { x: 0, y: 0, tx: 0, ty: 0 };
      const carve = { a: 0, b: 0, c: 0 };
      let progress = 0, dirty = true;

      const measure = () => {
        W = hero.clientWidth;
        H = hero.clientHeight;
        hero.style.top = `${Math.min(0, window.innerHeight - H)}px`;
        gsap.set([...cells, text], { clearProps: "transform" });
        const base = hero.getBoundingClientRect();
        const rects = cells.map((c) => {
          const r = c.getBoundingClientRect();
          return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
        });
        const niches: Niche[] = rects.map((r, i) =>
          i === 0 ? { ...r, h: r.h + 60, top: r.w / 2, bottom: 0 } : { ...r, top: r.w / 2, bottom: r.w / 2 },
        );
        arch = niches[0];
        others = [...cells.slice(1), text].map((el) => {
          const r = el.getBoundingClientRect();
          return { el, l: r.left - base.left, t: r.top - base.top };
        });
        const rim = Math.max(8, Math.min(15, W * 0.0105));
        // Smallest zoom at which the opening clears every corner of the screen.
        const iw = arch.w - rim * 2, ih = H - arch.y - rim;
        Zend = W / iw;
        while (Zend < 14) {
          const r = (iw * Zend) / 2, edge = W / 2;
          if (r > edge && ih * Zend - r + Math.sqrt(r * r - edge * edge) > H) break;
          Zend += 0.05;
        }
        Zend *= 1.06;
        wall?.resize(W, H, niches, rim);
        const k = Math.max((W * 1.08) / (2 * (1 - ROOM.focal)) / ROOM.w, (H * 1.04) / ROOM.h);
        gsap.set(room, { width: ROOM.w * k, height: ROOM.h * k });
        if (!light.tx) Object.assign(light, { tx: arch.x - W * 0.1, ty: H * 0.08, x: -W * 0.2, y: H * 0.5 });
        dirty = true;
      };

      const render = () => {
        light.x += (light.tx - light.x) * 0.07;
        light.y += (light.ty - light.y) * 0.07;
        if (Math.abs(light.tx - light.x) + Math.abs(light.ty - light.y) > 0.4) dirty = true;
        if (!dirty) return;
        dirty = false;

        const t = clamp(progress / 0.74);
        const zoom = Math.pow(Zend, t);
        const cx = arch.x + arch.w / 2;
        const shift = (W / 2 - cx) * (Zend > 1 ? (zoom - 1) / (Zend - 1) : 0) * 0.35 + (W / 2 - cx) * 0.65 * t;
        const at = cx + shift;
        const map = (x: number, y: number) => [(x - cx) * zoom + at, (y - H) * zoom + H];
        for (const o of others) {
          const [x, y] = map(o.l, o.t);
          o.el.style.transformOrigin = "0 0";
          o.el.style.transform = t ? `translate(${x - o.l}px, ${y - o.t}px) scale(${zoom})` : "";
          o.el.style.visibility = t >= 1 ? "hidden" : "";
        }
        text.style.opacity = String(1 - clamp(t / 0.34));

        // The room drifts forward more slowly than the wall, which gives the depth.
        const rw = room.offsetWidth, rh = room.offsetHeight;
        const top = Math.max(0, H - (H - arch.y) * zoom);
        const bottom = lerp(H + 16, H + (rh - H) * 0.5, t);
        const need = (bottom - top) / rh;
        const s = Math.max(lerp(((H - arch.y) * 1.05) / rh, 1, 1 - (1 - t) ** 2), need);
        room.style.transform = `translate(${at - rw * ROOM.focal * s}px, ${bottom - rh * s}px) scale(${s})`;

        const l = clamp((progress - 0.66) / 0.2);
        line.style.setProperty("--scrim", String(l));
        canvas.style.visibility = t >= 1 ? "hidden" : "visible";
        if (t < 1) wall?.draw({ zoom, shift, lx: light.x, ly: light.y, carve: [carve.a, carve.b, carve.c] });
      };

      const ctx = gsap.context(() => {
        if (!wall) return;
        measure();
        ScrollTrigger.create({
          trigger: pin.current,
          start: () => Math.max(0, hero.clientHeight - window.innerHeight),
          end: () => pin.current!.offsetHeight - window.innerHeight,
          onUpdate: (self) => {
            progress = self.progress;
            dirty = true;
          },
          onRefresh: (self) => {
            measure();
            progress = self.progress;
          },
        });
        const split = SplitText.create(line.querySelector("h2")!, { type: "lines", mask: "lines", linesClass: "ln" });
        gsap.from(split.lines, {
          yPercent: 115,
          stagger: 0.12,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: pin.current,
            start: () => (pin.current!.offsetHeight - window.innerHeight) * 0.72,
            toggleActions: "play none none reverse",
          },
        });
        gsap.ticker.add(render);
      });

      // Intro: the wordmark is cut into the wall, then moves up to become the header logo.
      const mark = intro.querySelector("svg")!;
      const target = document.querySelector(".header-logo svg")!.getBoundingClientRect();
      const from = mark.getBoundingClientRect();
      const h1 = SplitText.create(text.querySelector("h1")!, { type: "lines", mask: "lines", linesClass: "ln" });
      const quick = window.scrollY > 40 || !!location.hash;
      const cut = mark.getAnimations()[0];
      const left = cut ? Number(cut.effect!.getComputedTiming().endTime) - Number(cut.currentTime) : 0;
      const go = Math.max(0, left / 1000) + 0.1;
      const tl = gsap.timeline({
        onUpdate: () => {
          dirty = true;
        },
        onComplete: () => {
          h1.revert();
          intro.remove();
          ScrollTrigger.refresh();
        },
      });
      gsap.set(".header-logo", { opacity: 0 });
      gsap.set(text, { visibility: "visible" });
      root.classList.add("ready");
      tl.to(mark, {
          x: target.left - from.left,
          y: target.top - from.top,
          scale: target.width / from.width,
          transformOrigin: "0 0",
          duration: 1.05,
          ease: "expo.inOut",
        }, go)
        .set(".header-logo", { opacity: 1 })
        .set(intro, { display: "none" })
        .to(carve, { a: 1, duration: 1.7, ease: "power3.inOut" }, go + 0.25)
        .to(carve, { b: 1, duration: 1.4, ease: "power3.inOut" }, go + 0.55)
        .to(carve, { c: 1, duration: 1.3, ease: "power3.inOut" }, go + 0.75)
        .from(h1.lines, { yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.1 }, go + 0.65)
        .from(text.querySelectorAll(":scope > p, .hero-actions"), { y: 26, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12 }, go + 1.05)
        .from(".header-nav, .header-cta, .header-toggle", { opacity: 0, y: -14, duration: 0.8, ease: "power3.out", stagger: 0.08, clearProps: "all" }, go + 1.1);
      if (quick) tl.progress(1);

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = hero.getBoundingClientRect();
        light.tx = e.clientX - r.left;
        light.ty = e.clientY - r.top;
      };
      hero.addEventListener("pointermove", move);
      cleanup = () => {
        hero.removeEventListener("pointermove", move);
        gsap.ticker.remove(render);
        tl.kill();
        ctx.revert();
        wall?.destroy();
      };
    });

    return () => {
      dead = true;
      cleanup();
    };
  }, []);

  return (
    <div className="hero-pin" id="top" ref={pin}>
      <section className="hero plaster">
        <div className="room" aria-hidden="true">
          <Image src="/img/nvt-dining.webp" alt="" fill preload quality={78} sizes="110vw" />
        </div>
        <div className="hero-text">
          <h1>Interiors carved around the way you live</h1>
          <p>
            KARW, pronounced <em>carve</em>, is an interior and architecture studio in Bengaluru. We
            design your space, build it and hand it over ready to move in.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#contact">Book a consultation</a>
            <a className="link" href="#projects">See our projects</a>
          </div>
        </div>
        <div className="wall">
          <div className="niche niche-arch">
            <div>
              <Image src="/img/nvt-dining.webp" alt="Dining room with a slatted timber ceiling and arched glass cabinets, NVT Symphony of Orchards" fill quality={78} sizes="110vw" />
            </div>
          </div>
          <div className="niche niche-pill">
            <div>
              <Image src="/img/nvt-stair.webp" alt="Cascading staircase light at NVT Symphony of Orchards" fill loading="eager" quality={78} sizes="(max-width: 860px) 40vw, 30vw" />
            </div>
          </div>
          <div className="niche niche-round">
            <div>
              <Image src="/img/nvt-ceiling.webp" alt="Leaf-shaped ceiling light set in a carved timber ceiling" fill loading="eager" quality={78} sizes="(max-width: 860px) 60vw, 34vw" />
            </div>
          </div>
        </div>
        <canvas aria-hidden="true" />
        <div className="hero-line">
          <h2>Every project carves its own story</h2>
        </div>
        <div className="intro" aria-hidden="true">
          <Logo />
        </div>
      </section>
    </div>
  );
}
