"use client";
import { useState, type FormEvent } from "react";
import { profile, contactForm as text } from "./profile";
import s from "./scene.module.css";
export default function ContactForm() {
  const [state, set] = useState<"idle" | "sending" | "success" | "failure">(
    "idle",
  );
  const [draft, setDraft] = useState("");
  const pending = state === "sending";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget,
      data = new FormData(form);
    if (data.get("_honey")) return;
    for (const key of ["name", "email", "message"]) {
      const field = form.elements.namedItem(key) as
        HTMLInputElement | HTMLTextAreaElement;
      if (!field.value.trim()) {
        field.setCustomValidity("Please enter a value.");
        field.reportValidity();
        return;
      }
      data.set(key, field.value.trim());
    }
    // FormData retains the submitted values while the visible fields clear.
    form.reset();
    setDraft("");
    set("sending");
    try {
      const response = await fetch(text.endpoint.replace(".co/", ".co/ajax/"), {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw Error();
      set("success");
    } catch {
      for (const key of ["name", "email", "message"]) {
        const field = form.elements.namedItem(key) as
          HTMLInputElement | HTMLTextAreaElement;
        field.value = String(data.get(key) ?? "");
      }
      const body = [
        data.get("message"),
        "",
        data.get("name"),
        data.get("email"),
      ].join("\r\n");
      setDraft(
        "mailto:" +
          profile.contact.email +
          "?subject=" +
          encodeURIComponent(text.subject) +
          "&body=" +
          encodeURIComponent(body),
      );
      set("failure");
    }
  }
  return (
    <form
      method="post"
      action={text.endpoint}
      className={s.form}
      onSubmit={submit}
      onInput={(e) => {
        (e.target as HTMLInputElement).setCustomValidity("");
        if (!pending) set("idle");
      }}
    >
      <input type="hidden" name="_subject" value={text.subject} />
      <input name="_honey" hidden tabIndex={-1} autoComplete="off" />
      <label>
        {text.name}
        <input
          name="name"
          autoComplete="name"
          maxLength={100}
          required
          readOnly={pending}
        />
      </label>
      <label>
        {text.email}
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          readOnly={pending}
        />
      </label>
      <label>
        {text.message}
        <textarea
          name="message"
          placeholder={text.prompt}
          rows={4}
          maxLength={4000}
          required
          readOnly={pending}
        />
      </label>
      <div>
        <small>{text.note}</small>
        <button disabled={pending} type="submit">
          {pending ? text.sending : text.send} ↗
        </button>
      </div>
      <output aria-live="polite">
        {pending || state === "idle" ? "" : text[state]}
        {state === "failure" && (
          <>
            {" "}
            <a href={draft}>
              <u>Open email draft ↗</u>
            </a>
          </>
        )}
      </output>
    </form>
  );
}
