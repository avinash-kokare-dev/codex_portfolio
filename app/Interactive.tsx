"use client";
import { useState } from "react";
import { achievements as metrics, flows, type Project } from "./projects";
import s from "./scene.module.css";

export function Team() {
  return (
    <div
      className={s.team}
      role="img"
      aria-label="Avinash connected to two junior engineers in blue and four interns in gold"
    >
      <svg viewBox="0 0 300 150" aria-hidden="true">
        {[
          [40, 30],
          [40, 120],
          [120, 18],
          [180, 132],
          [260, 30],
          [260, 120],
        ].map(([x, y], i) => (
          <g key={i}>
            <path d={`M150 75 L${x} ${y}`} stroke="#28679b" strokeWidth="2" />
            <circle cx={x} cy={y} r="17" fill={i < 2 ? "#23629b" : "#ffbe4a"} />
            <circle
              cx={x}
              cy={y - 5}
              r="5"
              fill={i < 2 ? "white" : "#102746"}
            />
            <path
              d={`M${x - 10} ${y + 9}q10 -18 20 0Z`}
              fill={i < 2 ? "white" : "#102746"}
            />
          </g>
        ))}
      </svg>
      <i />
    </div>
  );
}
function Traffic() {
  const [peak, setPeak] = useState(false),
    [miss, setMiss] = useState(false);
  return (
    <div className={s.flow}>
      <small>Illustrative request flow</small>
      <div>
        {["Normal traffic", "Peak traffic"].map((t, i) => (
          <button
            key={t}
            aria-pressed={peak === !!i}
            onClick={() => setPeak(!!i)}
          >
            {t}
          </button>
        ))}
      </div>
      <div>
        {["Cache hit", "Cache miss"].map((t, i) => (
          <button
            key={t}
            aria-pressed={miss === !!i}
            onClick={() => setMiss(!!i)}
          >
            {t}
          </button>
        ))}
      </div>
      <ol key={String(peak) + miss} className={peak ? s.peak : undefined}>
        {flows.traffic
          .filter((_, i) => miss || i !== 3)
          .map((t) => (
            <li key={t}>{t}</li>
          ))}
      </ol>
      <p aria-live="polite">
        {peak ? "Sale traffic. " : "Normal traffic. "}
        {miss
          ? "Redis has no matching entry. The service queries PostgreSQL and caches the result before responding."
          : "Redis has the result. The service responds without querying PostgreSQL."}
      </p>
    </div>
  );
}
function Store() {
  const [split, set] = useState(55);
  return (
    <div className={s.store}>
      <small>Illustrative storefront · reported results below</small>
      <div className={s.shop} aria-hidden>
        {["Shopify theme", "Hydrogen"].map((label, i) => (
          <div
            key={label}
            style={i ? { clipPath: `inset(0 ${100 - split}% 0 0)` } : undefined}
          >
            <b>{label}</b>
            <div>
              {["#ffbd45", "#8ea1fa", "#ff9360"].map((color) => (
                <i key={color} style={{ background: i ? color : "#b9c6d3" }} />
              ))}
            </div>
          </div>
        ))}
        <span style={{ left: split + "%" }} />
      </div>
      <label>
        Before{" "}
        <input
          type="range"
          value={split}
          min="0"
          max="100"
          aria-label="Reveal improved storefront"
          aria-valuetext={split + "% of improved illustration revealed"}
          onChange={(e) => set(Number(e.target.value))}
        />{" "}
        After
      </label>
      <div key={split >= 50 ? "after" : "before"} className={s.outcomes}>
        {metrics.slice(0, 3).map((m) => (
          <p key={m.title}>
            {m.title}{" "}
            <b>
              {m.before && (
                <>
                  <span className={split < 50 ? s.highlight : ""}>
                    {m.before}
                  </span>{" "}
                  →{" "}
                </>
              )}
              <span className={split >= 50 ? s.highlight : ""}>{m.after}</span>
            </b>
          </p>
        ))}
      </div>
    </div>
  );
}
function Sequence({ payment }: { payment: boolean }) {
  const [run, start] = useState(0),
    [fail, setFail] = useState(false);
  const steps = payment
    ? fail
      ? [...flows.payments.slice(0, 4), "Failure · order unconfirmed"]
      : flows.payments
    : flows.documents;
  return (
    <div className={s.flow}>
      <small>
        {payment
          ? "Offline simulation · fictional order #DEMO"
          : "Fictional document · sample-invoice.pdf"}
      </small>
      <div>
        {(payment ? ["Run success", "Run failure"] : ["Process document"]).map(
          (label, i) => (
            <button
              key={label}
              onClick={() => {
                setFail(i === 1);
                start((n) => n + 1);
              }}
            >
              {label}
            </button>
          ),
        )}
      </div>
      <ol key={run} className={run ? s.sequence : s.idle}>
        {steps.map((label, i) => (
          <li key={label} style={{ animationDelay: i * 0.4 + "s" }}>
            {label}
          </li>
        ))}
      </ol>
      <output
        key={"result" + run}
        style={{ animationDelay: steps.length * 0.4 + "s" }}
      >
        {run
          ? payment
            ? fail
              ? "Validation failed. No confirmation sent."
              : "Order confirmed."
            : "Processed output · sample-invoice.csv"
          : ""}
      </output>
    </div>
  );
}
export function Illustration({ kind }: { kind: Project["kind"] }) {
  return kind === "store" ? (
    <Store />
  ) : kind === "traffic" ? (
    <Traffic />
  ) : (
    <Sequence payment={kind === "payments"} />
  );
}
