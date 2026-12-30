import { useEffect, type RefObject } from "react";
import { measureSheet, stackProgress, pullStroke } from "../stack";
import { mobilePath } from "./mobilePath";
import { Puller, RopeMotion } from "./machine";
const { sin, cos, PI } = Math;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function useMascotAnimation(ref: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const svg = ref.current!;
    const original = Array.from(
      svg.querySelectorAll<SVGElement>("[data-part]"),
    );
    const parts = Object.fromEntries(original.map((p) => [p.dataset.part!, p]));
    const initial = original.map((p) =>
      [...p.attributes].map((a) => [a.name, a.value] as const),
    );
    const enabled = matchMedia(
      "(prefers-reduced-motion:no-preference) and (min-height: 300px)",
    );
    const mobile = matchMedia("(max-width: 900px)");
    const sheets = Array.from(
      document.querySelectorAll('[data-level]:not([data-level="0"])'),
    );
    let path: ReturnType<typeof mobilePath> | undefined;
    let stops: ReturnType<typeof measureSheet>[] = [];
    const machine = new Puller();
    const motion = new RopeMotion();
    let frame = 0,
      timer = 0,
      last = performance.now(),
      pages = 0,
      range = 0,
      pivot = 0,
      maxTravel = 0,
      tablet = false;
    const progressAt = (y: number) => clamp(y / Math.max(1, range));
    let bounce = 0;
    let effort = 0,
      reverse = 0,
      release = 0,
      sway = 0,
      head = 0,
      grip = 0,
      rest = 0;
    const attr = (name: string, key: string, value: string | number) =>
      parts[name].setAttribute(key, String(value));
    const pose = (name: string, value: string) =>
      attr(name, "transform", value);
    function measure() {
      if (!enabled.matches) return;
      range = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      tablet = innerWidth <= 1100;
      // Convert the available rail below the mascot to SVG units. Keep
      // the entire rig in view, including the knot and room for sway.
      const bounds = svg.getBoundingClientRect();
      const units = bounds.width ? 144 / bounds.width : 0;
      pivot = bounds.top * units;
      maxTravel = Math.max(0, innerHeight * 0.94 - bounds.bottom) * units;
      path = mobile.matches ? mobilePath(bounds) : undefined;
      stops = sheets.map(measureSheet);
      pages = stackProgress(scrollY, stops, mobile.matches);
      wake();
    }
    function tick(now: number) {
      frame = 0;
      const dt = Math.max(1, Math.min(60, now - last));
      last = now;
      const y = scrollY;
      const next = stackProgress(y, stops, mobile.matches);
      const delta = (next - pages) * innerHeight;
      pages = next;
      const { phase, rope } = pullStroke(pages);

      machine.sample(delta, dt, now, range ? range - y : Infinity);
      const { state, since } = machine;
      if (svg.dataset.state !== state) svg.dataset.state = state;
      const age = now - since;
      const win = state === "CELEBRATING",
        idle = state === "IDLE";
      const pulling =
        state === "PULLING" || state === "STRUGGLING" || state === "REVERSING";
      const approach = (v: number, target: number, ms = 95) =>
        v + (target - v) * (1 - Math.exp(-dt / ms));
      effort = approach(effort, state === "STRUGGLING" ? 1 : 0);
      reverse = approach(reverse, state === "REVERSING" ? 1 : 0);
      rest = approach(rest, state === "RESTING" ? 1 : 0, 220);
      // A fast jump away from the bottom must finish the wave before
      // the next pull. Ease back onto the rope for short reversals.
      const wave = approach(release, win && age < 1350 ? 1 : 0, 80);
      release = Math.min(wave, clamp(1 - (range - y) / 96));
      grip = approach(grip, pulling ? 1 : 0, 95);
      const breath = sin(now * 0.0036) + rest * sin(now * 0.011) * 1.8;
      const jump = state === "GRABBING" ? sin(PI * clamp(age / 145)) * 10 : 0;
      const cheer = win ? sin(PI * clamp(age / 780)) * 19 : 0;
      const compact = mobile.matches;
      const strength = compact ? 0.18 : tablet ? 0.48 : 1;
      // Pay out rope even while reading a tall page between hand pulls.
      const movement = motion.step(progressAt(y), dt, compact);
      bounce = approach(bounce, movement.bounce, 28);
      const desired = maxTravel * motion.position + bounce;
      const travel = path?.(y, desired) ?? desired;
      // Rotate the common rig about the point where the rope meets the viewport.
      sway = approach(
        sway,
        strength *
          (grip * (sin(phase) * 4 + reverse * 4 - 2) +
            sin(now * 0.0019) * 1.1 +
            release * 4),
        115,
      );
      const angle = (-Math.atan2(sway, pivot + travel + 100) * 180) / PI;
      const ropeX = compact ? 121 : 117;
      pose("rope", `translate(${ropeX - 117} 0)`);
      pose("rig", `rotate(${angle} ${ropeX} ${-pivot}) translate(0 ${travel})`);
      const lean =
        strength * (grip * (cos(phase) * 5 - 4 + reverse * 8) + rest * 3);
      const lift =
        bounce * 0.45 +
        breath -
        jump -
        cheer +
        strength * grip * (4 + sin(phase * 2) * 4) +
        rest * 4;
      const stretch = compact
        ? 1
        : 1 +
          strength *
            (jump * 0.004 + grip * 0.037 * cos(phase * 2) - rest * 0.025);
      // Bring the shoulders closer to the rope on phones so the full head
      // fits beside the text without changing the rig scale or paw positions.
      const bx = compact ? 18 : release * 4 - grip * 3;
      pose(
        "body",
        `translate(${bx} ${lift}) rotate(${lean} 65 115) translate(0 115) scale(1 ${stretch}) translate(0 -115)`,
      );
      head = approach(
        head,
        -lean * 0.55 + sin(now * 0.002) * 2 + rest * 6 - release * 6,
        135,
      );
      pose("head", `rotate(${compact ? head * 0.36 : head} 58 94)`);
      pose(
        "tail",
        `rotate(${sin(now * 0.004) * 8 + grip * 12 * cos(phase)} 54 137)`,
      );
      const tired = now < machine.tiredUntil || rest > 0.5;
      const confused = now < machine.puzzledUntil;
      const blink = Math.pow(Math.max(0, cos(now * 0.00158)), 450);
      const look = idle ? clamp((sin(now * 0.0012) - 0.4) * 3) : grip;
      for (let i = 0; i < 2; i++) {
        const side = i ? 1 : -1;
        const step = phase + i * PI;
        pose(
          "leg" + i,
          `translate(${i ? 75 : 54} 143) rotate(${-side * (23 + release * 23) + strength * grip * sin(step) * 24 + breath * 2})`,
        );
        pose(
          "eye" + i,
          `translate(${i ? 78 : 40} 68) scale(1 ${Math.max(0.075, 1 - blink - effort * 0.55 - (tired ? 0.32 : 0))})`,
        );
        pose("look" + i, `translate(${look * 3.3} ${-look * 2.7 + rest * 2})`);
        pose(
          "brow" + i,
          `translate(0 ${confused ? side * 5 : tired ? 4 : 0}) rotate(${side * (-effort * 32 + rest * 14)} ${i ? 78 : 40} 51)`,
        );
        // One paw stays on the cord while the other comes around it for the next stroke.
        const reach = Math.max(0, -cos(step));
        const px =
          ropeX -
          reach * 23 +
          release * (i ? (compact ? -92 : -103) : -8 + sin(age * 0.021) * 12);
        const py = 103 + sin(step) * 27 + release * (i ? -53 : -43);
        const ax = (i ? 54 : 82) + bx,
          ay = (i ? 120 : 112) + lift;
        const elbowX = (ax + px) / 2 + (i ? -3 : 9);
        const elbowY = (ay + py) / 2 + 14 + grip * 5;
        const arm = `M${ax} ${ay} Q${elbowX} ${elbowY} ${px} ${py}`;
        const armName = i ? "near" : "far";
        attr(armName, "d", arm);
        attr(armName + "Fur", "d", arm);
        pose(
          "paw" + i,
          `translate(${px} ${py}) rotate(${release * (i ? -22 : sin(age * 0.021) * 25)})`,
        );
      }
      attr("fiber", "stroke-dashoffset", -(rope % 9));
      pose(
        "end",
        `rotate(${sin(now * 0.005) * 3 + grip * sin(phase) * 9} 117 188)`,
      );
      const mouth =
        confused || tired
          ? "M55 89a4 5 0 1 0 8 0a4 5 0 1 0 -8 0"
          : effort > 0.4
            ? "M49 92Q59 81 69 92Z"
            : release > 0.2
              ? "M47 86Q59 106 71 86Z"
              : "M51 87Q59 96 67 87";
      attr("mouth", "d", mouth);
      attr(
        "mouth",
        "fill",
        effort > 0.4 || release > 0.2 || tired ? "#e77268" : "none",
      );
      const drop = (age % 1080) / 1080;
      attr(
        "sweat",
        "opacity",
        !tablet && state === "STRUGGLING" ? sin(drop * PI) : 0,
      );
      pose("sweat", `translate(0 ${drop * 20})`);
      attr("stars", "opacity", release);
      pose("stars", `translate(${compact ? 16 : 0} ${-cheer})`);
      if (!movement.active && (idle || (win && age > 2200))) {
        timer = window.setTimeout(wake, 50);
      } else wake();
    }
    function wake() {
      clearTimeout(timer);
      if (enabled.matches && !document.hidden && !frame)
        frame = requestAnimationFrame(tick);
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      clearTimeout(timer);
      if (!enabled.matches) {
        original.forEach((part, i) => {
          part.removeAttribute("transform");
          part.removeAttribute("stroke-dashoffset");
          initial[i].forEach(([key, value]) => part.setAttribute(key, value));
        });
        delete svg.dataset.state;
        return;
      }
      measure();
      motion.reset(progressAt(scrollY));
      bounce = 0;
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    sheets.forEach((sheet) => observer.observe(sheet));
    enabled.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", wake, { passive: true });
    reset();
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      observer.disconnect();
      enabled.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", wake);
    };
  }, [ref]);
}
