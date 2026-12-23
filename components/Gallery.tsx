"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Project } from "@/lib/content";

/** A button that opens a full-screen, swipeable gallery of one project. */
export default function Gallery({
  project,
  className,
  start = 0,
  children,
}: {
  project: Project;
  start?: number;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const total = project.shots.length;

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    if (strip.current) strip.current.scrollLeft = start * strip.current.clientWidth;
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("karw:lock", { detail: true }));
    return () => {
      document.documentElement.style.overflow = "";
      window.dispatchEvent(new CustomEvent("karw:lock", { detail: false }));
    };
  }, [open, start]);

  const go = (i: number) => {
    const el = strip.current;
    if (!el) return;
    const next = Math.max(0, Math.min(total - 1, i));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          setIndex(start);
          setOpen(true);
        }}
      >
        {children}
      </button>
      {open && (
        <dialog
          ref={dialog}
          className="gallery"
          data-lenis-prevent
          aria-label={project.name}
          onClose={() => setOpen(false)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            go(index + (e.key === "ArrowRight" ? 1 : -1));
          }}
        >
          <div className="gallery-top">
            <p>
              <strong>{project.name}</strong>
              <span>{project.meta}</span>
            </p>
            <button type="button" className="gallery-btn" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
          <div
            className="gallery-strip"
            ref={strip}
            onScroll={(e) => {
              const el = e.currentTarget;
              setIndex(Math.round(el.scrollLeft / el.clientWidth));
            }}
          >
            {project.shots.map((shot, i) => (
              <figure key={shot.src}>
                <Image
                  src={shot.src}
                  alt={shot.caption}
                  width={shot.w}
                  height={shot.h}
                  unoptimized // files are already web-sized; skips the first-visit resize delay
                  loading={Math.abs(i - index) <= 2 ? "eager" : "lazy"}
                />
              </figure>
            ))}
          </div>
          <div className="gallery-bar">
            <p aria-live="polite">
              {project.shots[index].caption}
              <span>
                {index + 1} of {total} {project.kind}
              </span>
            </p>
            <div>
              <button type="button" className="gallery-btn" disabled={index === 0} onClick={() => go(index - 1)}>
                Previous
              </button>
              <button type="button" className="gallery-btn" disabled={index === total - 1} onClick={() => go(index + 1)}>
                Next
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
