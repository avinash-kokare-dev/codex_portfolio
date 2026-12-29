"use client";
import { useState } from "react";
import { comments, profile as p } from "./profile";
export default function Demo() {
  const [filter, set] = useState(p.all);
  const rows = comments.filter(([key]) => filter === p.all || key === filter);
  return (
    <div>
      <strong>{p.sample}</strong>
      <div>
        {[p.all, ...new Set(comments.map((c) => c[0]))].map((k) => (
          <button key={k} aria-pressed={filter === k} onClick={() => set(k)}>
            {k}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {rows.length} {p.count}
        <ul key={filter}>
          {rows.map(([, v]) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
