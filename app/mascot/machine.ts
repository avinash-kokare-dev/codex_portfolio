export type State =
  | "IDLE"
  | "GRABBING"
  | "PULLING"
  | "STRUGGLING"
  | "RESTING"
  | "REVERSING"
  | "CELEBRATING";
export class Puller {
  state: State = "IDLE";
  since = 0;
  lastMove = -Infinity;
  started = 0;
  puzzledUntil = 0;
  tiredUntil = 0;
  direction = 0;
  speed = 0;
  atEnd = false;
  private travel = 0;
  private enter(next: State, now: number) {
    if (this.state !== next) {
      this.state = next;
      this.since = now;
    }
  }
  sample(delta: number, dt: number, now: number, remaining: number) {
    if (remaining <= 2) {
      this.atEnd = true;
      this.enter("CELEBRATING", now);
      this.speed = 0;
      return;
    }
    if (this.atEnd && remaining < 32) return;
    const leavingBottom = this.atEnd;
    this.atEnd = false;
    if (Math.abs(delta) > 0.1) {
      const fresh = leavingBottom || now - this.lastMove > 420;
      if (fresh) {
        this.started = now;
        this.travel = 0;
        this.direction = 0;
        this.enter(leavingBottom ? "REVERSING" : "GRABBING", now);
      }
      if (Math.sign(delta) !== Math.sign(this.travel)) this.travel = 0;
      this.travel += delta;
      if (Math.abs(this.travel) > 6) {
        if (
          this.direction &&
          this.direction !== Math.sign(delta) &&
          now - this.lastMove < 180
        )
          this.puzzledUntil = now + 465;
        this.direction = Math.sign(delta);
      }
      this.lastMove = now;
      if (now - this.started > 3400) this.tiredUntil = now + 1050;
    }
    const idle = now - this.lastMove;
    const v = Math.min(4, Math.abs(delta) / Math.max(dt, 6));
    this.speed +=
      (v - this.speed) * (1 - Math.exp(-dt / (v > this.speed ? 48 : 160)));
    if (idle > 195) {
      if (this.state !== "IDLE")
        this.enter(idle > 2300 ? "IDLE" : "RESTING", now);
    } else if (now - this.started >= 145) {
      const fast = this.speed > (this.state === "STRUGGLING" ? 0.95 : 1.55);
      this.enter(
        this.direction < 0 ? "REVERSING" : fast ? "STRUGGLING" : "PULLING",
        now,
      );
    }
  }
}

// Follow scroll independently of the page-driven paw positions.
export class RopeMotion {
  position = 0;
  private velocity = 0;
  private target = 0;
  private quiet = Infinity;
  private strength = 0;

  reset(progress: number) {
    this.target = this.position = progress;
    this.velocity = this.strength = 0;
    this.quiet = Infinity;
  }

  step(progress: number, dt: number, compact = false) {
    const change = progress - this.target;
    this.target = progress;
    this.quiet = change ? 0 : this.quiet + dt;

    // Exact critically damped spring, with time in milliseconds.
    const rate = compact ? 0.026 : 0.038;
    const decay = Math.exp(-rate * dt);
    const offset = this.position - progress;
    const slope = this.velocity + rate * offset;
    this.position = progress + (offset + slope * dt) * decay;
    this.velocity = (this.velocity - rate * slope * dt) * decay;

    const speed = Math.min(1, (Math.abs(change) * 3000) / dt);
    this.strength = Math.max(speed, this.strength * Math.exp(-dt / 230));
    const age = Math.max(0, this.quiet - 85);
    const bounce =
      age < 700
        ? 15 * this.strength * Math.exp(-age / 290) * Math.sin(age * 0.022)
        : 0;
    return { bounce, active: this.quiet < 785 };
  }
}
