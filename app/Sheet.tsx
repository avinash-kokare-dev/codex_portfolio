"use client";
import { useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import { stackLabels } from "./profile";
import { measureSheet, stackFrame } from "./stack";
import s from "./scene.module.css";

export default function Sheet({
  id,
  level,
  children,
}: {
  id?: string;
  level: number;
  children: ReactNode;
}) {
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sheet.current!;
    const content = el.querySelector<HTMLElement>("[data-content]")!;
    const anchor = el.previousElementSibling as HTMLElement | null;
    const mobile = matchMedia("(max-width: 900px)");
    const motion = matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-height: 300px)",
    );
    let available = 0,
      frame = 0,
      start = 0,
      overflow = 0,
      strip = 0;

    function paint() {
      frame = 0;
      const { stacked, hidden, shift, cut } = stackFrame(
        start - window.scrollY,
        available,
        overflow,
        strip,
      );
      el.toggleAttribute("data-stacked", stacked);
      if (content.inert !== hidden) content.inert = hidden;
      el.style.translate = !mobile.matches && shift ? `0 ${shift}px` : "";
      el.style.setProperty("--cut", cut + "px");
      el.style.clipPath = cut
        ? `inset(${cut}px 0 0 round var(--radius) var(--radius) 0 0)`
        : "";
    }
    function queue() {
      if (!frame && available) frame = requestAnimationFrame(paint);
    }
    function measure() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!motion.matches) {
        available = 0;
        el.style.removeProperty("--cut");
        el.removeAttribute("data-stacked");
        content.inert = false;
        el.style.translate = "";
        el.style.clipPath = "";
        return;
      }
      const height = el.getBoundingClientRect().height;
      el.style.setProperty("--sheet-height", height + "px");
      ({ available, start } = measureSheet(el));
      overflow = Math.max(0, height - available);
      strip = parseFloat(
        getComputedStyle(el.querySelector("[data-return]")!).height,
      );
      paint();
    }
    // Animate individual blocks as they enter. Content stays visible without JS.
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-entered", "");
          } else if (
            motion.matches &&
            !mobile.matches &&
            entry.boundingClientRect.top >= window.innerHeight - 24
          ) {
            entry.target.removeAttribute("data-entered");
          }
        }
      },
      { rootMargin: "0px 0px -24px 0px" },
    );
    if (id) {
      content
        .querySelectorAll(
          `.${s.inline}, .${s.degree}, .${s.entry}, h2, article > p, article > h3, article > b, article > details, article > div, .${s.areas}, .${s.contact} > p, form, footer`,
        )
        .forEach((node) => reveal.observe(node));
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    // Earlier disclosures can move this page without resizing it.
    if (anchor) observer.observe(el.closest("main")!);
    const viewport = window.visualViewport;
    viewport?.addEventListener("resize", measure);
    mobile.addEventListener("change", measure);
    motion.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", queue, { passive: true });
    measure();
    return () => {
      viewport?.removeEventListener("resize", measure);
      reveal.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      mobile.removeEventListener("change", measure);
      motion.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", queue);
    };
  }, [id]);
  return (
    <>
      {id && (
        <div
          id={id}
          className={s.anchor}
          style={{ "--level": level } as CSSProperties}
        />
      )}
      <div
        className={s.sheet}
        data-level={level}
        ref={sheet}
        style={{ "--level": level } as CSSProperties}
        onFocus={(event) => {
          const el = event.currentTarget;
          const target = event.target;
          if (target.matches("[data-return]")) return;
          if (
            !target.matches(":focus-visible") ||
            getComputedStyle(el).position !== "sticky"
          )
            return;
          const rect = target.getBoundingClientRect();
          const next =
            el.nextElementSibling?.getBoundingClientRect().top ?? Infinity;
          if (
            rect.bottom > next ||
            rect.top <
              (el.previousElementSibling
                ? parseFloat(
                    getComputedStyle(el.previousElementSibling).scrollMarginTop,
                  )
                : 0) ||
            rect.bottom > innerHeight
          ) {
            const start =
              el.previousElementSibling?.getBoundingClientRect().top ??
              -scrollY;
            window.scrollBy({
              top:
                start +
                Math.max(
                  0,
                  rect.top - el.getBoundingClientRect().top - innerHeight / 3,
                ),
              behavior: "instant",
            });
          }
        }}
      >
        <a data-return="" className={s.returnLink} href={"#" + (id ?? "top")}>
          {stackLabels[id ?? "top"]}
          <span aria-hidden>↑</span>
        </a>
        <div data-content="" className={s.sheetContent}>
          {children}
        </div>
      </div>
    </>
  );
}
