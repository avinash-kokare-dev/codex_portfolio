"use client";
import { useRef } from "react";
import MascotCharacter from "./MascotCharacter";
import { useMascotAnimation } from "./useMascotAnimation";
import s from "./mascot.module.css";

export default function ScrollMascot() {
  const svg = useRef<SVGSVGElement>(null);
  useMascotAnimation(svg);
  return (
    <svg
      ref={svg}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 144 222"
      className={s.puller}
    >
      <g data-part="rig">
        <MascotCharacter />
      </g>
    </svg>
  );
}
