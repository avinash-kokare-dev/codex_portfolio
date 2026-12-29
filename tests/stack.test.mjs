import test from "node:test";
import assert from "node:assert/strict";
import { stackFrame } from "../app/stack.ts";

for (const [width, height] of [
  [320, 568],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
]) {
  test(`Stack geometry at ${width} × ${height}`, () => {
    const strip = Math.max(26, Math.min(34, height * 0.039));
    for (let level = 0; level < 7; level++) {
      const room = height - level * strip;
      for (const overflow of [0, 35, 420, 1600]) {
        const at = (remaining) => stackFrame(remaining, room, overflow, strip);
        for (const delta of [0, 1, 12, 42, 80, 120, 180, 300]) {
          const y = delta + at(delta).shift;
          assert.ok(y >= 0 && y <= delta);
          assert.ok(delta + 1 + at(delta + 1).shift >= y);
        }
        for (const remaining of [room, 0, -overflow / 2, -overflow]) {
          const frame = at(remaining);
          assert.equal(frame.stacked, false);
          assert.equal(frame.hidden, false);
          assert.equal(frame.cut, Math.abs(Math.min(0, remaining)));
        }
        const end = strip - room - overflow;
        assert.equal(at(end + 64).stacked, false);
        assert.equal(at(end).stacked, true);
        assert.equal(at(end).hidden, true);
        assert.equal(at(end).cut, overflow);
        assert.equal(at(0).hidden, false);
      }
    }
  });
}
