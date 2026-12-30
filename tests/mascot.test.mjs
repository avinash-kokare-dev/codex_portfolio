import test from "node:test";
import assert from "node:assert/strict";
import { Puller, RopeMotion } from "../app/mascot/machine.ts";
test("grab, pull, strain, reverse, recover and idle", () => {
  const m = new Puller();
  let time = 0;
  const run = (delta, frames) => {
    for (let i = 0; i < frames; i++) m.sample(delta, 16, (time += 16), 2000);
  };
  run(0, 10);
  assert.equal(m.state, "IDLE");
  run(12, 1);
  assert.equal(m.state, "GRABBING");
  run(12, 15);
  assert.equal(m.state, "PULLING");
  run(50, 20);
  assert.equal(m.state, "STRUGGLING");
  run(-1, 1);
  assert.equal(m.direction, 1);
  run(-16, 18);
  assert.equal(m.state, "REVERSING");
  assert.equal(m.direction, -1);
  assert.ok(m.puzzledUntil > time);
  run(0, 18);
  assert.equal(m.state, "RESTING");
  run(0, 150);
  assert.equal(m.state, "IDLE");
});
test("victory plays once across small bottom bounces", () => {
  const m = new Puller();
  m.sample(50, 16, 500, 0);
  for (const remaining of [0, 1, 9, 0, 20]) m.sample(0, 16, 1000, remaining);
  assert.equal(m.state, "CELEBRATING");
  assert.equal(m.since, 500);
  m.sample(-40, 16, 1300, 40);
  assert.equal(m.state, "REVERSING");
});
test("long scroll activates fatigue and then recovers", () => {
  const m = new Puller();
  for (let t = 0; t <= 4000; t += 16) m.sample(8, 16, t, 300);
  assert.ok(m.tiredUntil > 4000);
  m.sample(0, 16, 6800, 300);
  assert.ok(m.tiredUntil < 6800);
});

import { stackProgress, pullStroke, stackFrame } from "../app/stack.ts";

test("pulls follow the visible page and hold through tall content", () => {
  const stops = [
    { start: 800, available: 800 },
    { start: 2000, available: 700 },
  ];
  for (const mobile of [true, false]) {
    for (const y of [0, 760, 800, 1100, 1300, 1930, 2000, 760, 0]) {
      const pages = stackProgress(y, stops, mobile);
      const expected = stops.reduce((sum, { start, available }) => {
        const shift = mobile ? 0 : stackFrame(start - y, available, 0, 0).shift;
        return (
          sum + Math.max(0, Math.min(1, 1 - (start - y + shift) / available))
        );
      }, 0);
      assert.equal(pages, expected);
    }
  }
});

test("each alternating grip travels exactly with the rope in either direction", () => {
  for (let i = 0; i < 24; i++) {
    for (const fraction of [0.01, 0.5, 0.99, 0.25]) {
      const { phase, rope } = pullStroke((i + fraction) / 4);
      const step = phase + (i % 2) * Math.PI;
      assert.ok(Math.cos(step) > 0);
      assert.ok(Math.abs(rope - 54 * i - 27 * (1 + Math.sin(step))) < 1e-9);
    }
  }
});

test("rope smooths jumps, rebounds once scrolling stops and settles", () => {
  for (const dt of [8, 16, 32]) {
    const motion = new RopeMotion();
    motion.reset(0.2);
    for (const target of [0.9, 0.1]) {
      const start = motion.position;
      motion.step(target, dt);
      assert.ok((motion.position - start) / (target - start) > 0);
      assert.ok((motion.position - start) / (target - start) < 1);
      const samples = [];
      for (let t = dt; t < 900; t += dt) {
        const { bounce, active } = motion.step(target, dt);
        samples.push(bounce);
        if (t < 85 || t >= 785) assert.equal(bounce, 0);
        if (t >= 785) assert.equal(active, false);
      }
      assert.ok(Math.max(...samples) < 10 && Math.max(...samples) > 4);
      assert.ok(Math.min(...samples) < -1);
      assert.ok(Math.abs(motion.position - target) < 1e-9);
    }
  }
});

test("mobile rope follows more gently and settles after a quick reversal", () => {
  for (const dt of [8, 16, 32]) {
    const phone = new RopeMotion();
    const desktop = new RopeMotion();
    phone.step(1, dt, true);
    desktop.step(1, dt);
    assert.ok(phone.position > 0 && phone.position < desktop.position);
    for (let t = 0; t < 1000; t += dt) {
      phone.step(0, dt, true);
      assert.ok(phone.position >= 0 && phone.position <= 1);
    }
    assert.ok(phone.position < 1e-8);
  }
});

import { clearTop } from "../app/mascot/clearPath.ts";
test("full-size mascot avoids overlapping lines and stays inside the viewport", () => {
  const blocks = [
    [80, 160],
    [150, 230],
    [380, 470],
  ];
  assert.equal(clearTop(75, 420, blocks), 75);
  assert.equal(clearTop(117, 420, blocks), 80);
  assert.equal(clearTop(196, 420, blocks), 230);
  assert.equal(clearTop(400, 420, blocks), 380);
});
