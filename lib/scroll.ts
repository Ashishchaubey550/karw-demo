import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/** Smooth scrolling, the hide-on-scroll header and the gallery scroll lock. Returns a cleanup. */
export function startScroll() {
  const lenis = new Lenis({ lerp: 0.095 });
  const raf = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  const lock = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
  window.addEventListener("karw:lock", lock);

  // The header gets out of the way while reading and returns on the way up.
  const header = document.querySelector<HTMLElement>(".header")!;
  lenis.on("scroll", ({ scroll, direction }: Lenis) => {
    ScrollTrigger.update();
    header.classList.toggle("is-solid", scroll > 40);
    header.classList.toggle("is-away", scroll > 160 && direction === 1 && header.dataset.open !== "true");
  });

  // Menu links glide to their section when it is on this page.
  const click = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const link = (e.target as Element).closest?.("a");
    if (!link?.hash || link.origin !== location.origin || link.pathname !== location.pathname) return;
    const target = document.querySelector<HTMLElement>(link.hash);
    if (!target) return;
    e.preventDefault();
    settled();
    history.pushState(null, "", link.hash);
    lenis.scrollTo(target, { duration: 1.6, force: true });
  };
  document.addEventListener("click", click);

  // Arriving from another page: scenes change the page height as they set up, so hold the
  // requested section in place until the visitor takes over.
  const arrive = () => {
    const target = location.hash.length > 1 && document.querySelector<HTMLElement>(location.hash);
    if (!target) return;
    lenis.resize(); // the page may have grown since the last measurement
    lenis.scrollTo(target, { immediate: true, force: true });
  };
  const takeover = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
  const grown = new ResizeObserver(arrive);
  const settled = () => {
    ScrollTrigger.removeEventListener("refresh", arrive);
    grown.disconnect();
    takeover.forEach((n) => window.removeEventListener(n, settled));
  };
  ScrollTrigger.addEventListener("refresh", arrive);
  grown.observe(document.body);
  takeover.forEach((n) => window.addEventListener(n, settled, { passive: true }));

  const stop = () => {
    settled();
    document.removeEventListener("click", click);
    window.removeEventListener("karw:lock", lock);
    gsap.ticker.remove(raf);
    lenis.destroy();
  };
  return { lenis, stop };
}

/** The "View" label that follows the mouse over photos. */
export function startCursor(cursor: HTMLElement) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const x = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3" });
  const y = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3" });
  const move = (e: PointerEvent) => {
    x(e.clientX);
    y(e.clientY);
    cursor.classList.toggle("is-on", !!(e.target as Element).closest?.(".shot"));
  };
  window.addEventListener("pointermove", move);
  return () => window.removeEventListener("pointermove", move);
}
