import ScrollMascot from "./mascot/ScrollMascot";
import ContactForm from "./ContactForm";
import Sheet from "./Sheet";
import s from "./scene.module.css";
import {
  profile as p,
  chapters,
  areas,
  headings,
  education,
  lab,
} from "./profile";
import { roles, skills } from "./career";
import { existsSync } from "node:fs";
import Demo from "./Demo";
function Lettering({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span
          key={i}
          className={s.word}
          style={{ "--order": i } as React.CSSProperties}
        >
          {i > 0 ? " " : ""}
          <span>
            {word}
            {i === words.length - 1 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 180 14"
                preserveAspectRatio="none"
              >
                <path
                  pathLength="1"
                  d="M3 10 Q71 -2 176 6 Q140 6 121 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </span>
        </span>
      ))}
    </>
  );
}
function cord() {
  return (
    <svg
      aria-hidden
      className={s.cord}
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
    >
      {["#573b27", "#c18e55", "#ffe0a1"].map((stroke, i) => (
        <path
          key={stroke}
          d="M-400 -164 Q500 322 1400 -164"
          fill="none"
          stroke={stroke}
          strokeWidth={[5, 3, 1.6][i]}
          strokeDasharray={i === 2 ? "2 4" : undefined}
        />
      ))}
    </svg>
  );
}
export default function Page() {
  return (
    <main id="top" className={s.main}>
      <ScrollMascot />
      <div className={s.story}>
        <Sheet level={0}>
          <div className={s.stage} id="stage">
            <header>
              <svg aria-label="AK" width="66" height="44" viewBox="0 0 66 44">
                <path
                  fill="currentColor"
                  d="M0 39L18 5H27L43 39H32L22 16L16 29H23L27 39ZM32 5H42V18L54 5H66L50 22L66 39H53L42 26V34L32 13Z"
                />
              </svg>
              <nav>
                {chapters.map(([id, name]) => (
                  <a key={id} href={"#" + id}>
                    {name}
                  </a>
                ))}
              </nav>
              <a href="#contact">{p.connect} ↘</a>
            </header>
            <div className={s.title}>
              <h1>
                <Lettering text={p.name} />
              </h1>
              <strong>
                {p.role} · {p.experience}
              </strong>
              <span>⌖ {p.city}</span>
              <p>
                <b>{p.intro}</b>
              </p>
              <div className={s.description}>{p.description}</div>
            </div>
            <div className={s.line}>
              {cord()}
              {cord()}
              {chapters.map(([id, name], i) => (
                <a
                  key={id}
                  href={"#" + id}
                  style={
                    {
                      "--i": i,
                      "--angle": [-8, 5, -5, 8][i] + "deg",
                    } as React.CSSProperties
                  }
                >
                  <i />
                  <div>
                    <div
                      style={{
                        backgroundImage:
                          "url(/" + (id === "journey" ? "work" : id) + ".svg)",
                      }}
                    />
                    {name}
                  </div>
                </a>
              ))}
            </div>
            <small>
              <a href="#journey">{p.explore} ↓</a>
            </small>
          </div>
        </Sheet>
        {chapters.map(([id, name, title, body], i) => (
          <div className={s.group} key={id}>
            <Sheet id={id} level={i === 3 ? 5 : i + 1}>
              {id !== "journey" && (
                <section className={s.chapter}>
                  <div
                    className={s.inline}
                    style={{ backgroundImage: "url(/" + id + ".svg)" }}
                  />
                  <article>
                    <b>{name}</b>
                    <h2>
                      <Lettering text={title} />
                    </h2>
                    {body && <p>{body}</p>}
                    {i === 0 && (
                      <ul className={s.areas}>
                        {areas.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    )}
                    {i === 2 &&
                      skills.map((skill, j) => (
                        <details
                          key={skill.name}
                          open={skill.name === "Frontend"}
                          style={{ "--order": j } as React.CSSProperties}
                        >
                          <summary>{skill.name}</summary>
                          <p>{skill.items.join(" · ")}</p>
                        </details>
                      ))}
                    {i === 3 && (
                      <>
                        <h3>{lab.title}</h3>
                        <b>{lab.status}</b>
                        <p>{lab.body}</p>
                        <Demo />
                      </>
                    )}
                  </article>
                </section>
              )}
              {id === "journey" && (
                <section className={s.history}>
                  <h2>
                    <Lettering text={headings.journey} />
                  </h2>
                  {roles.map((role) => (
                    <div key={role.dates} className={s.entry}>
                      <div>
                        <strong>{role.company}</strong>
                        <br />
                        {role.dates}
                        <br />
                        {role.location}
                      </div>
                      <div>
                        <h3>{role.title}</h3>
                        <p>{role.focus}</p>
                        <details>
                          <summary>Work details</summary>
                          <ul>
                            {role.tasks.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                          <p>
                            <b>{role.stack.join(" · ")}</b>
                          </p>
                        </details>
                      </div>
                    </div>
                  ))}
                </section>
              )}
            </Sheet>
            {i === 2 && (
              <Sheet level={4} id="education">
                <section className={s.chapter}>
                  <div className={s.degree}>
                    <svg viewBox="0 0 120 78" width="106" aria-hidden>
                      <path
                        d="M24 40V57Q60 82 96 57V40L60 54Z M3 28L60 5L117 28L60 49Z"
                        fill="currentColor"
                      />
                      <path
                        d="M60 26L108 30V64"
                        stroke="#d58b17"
                        strokeWidth="4"
                        fill="none"
                      />
                    </svg>
                    {education.dates}
                  </div>
                  <article>
                    <h2>
                      <Lettering text={headings.school} />
                    </h2>
                    <b>{education.degree}</b>
                    <p>
                      {education.school}
                      <br />
                      {education.university}
                    </p>
                  </article>
                </section>
              </Sheet>
            )}
          </div>
        ))}
        <Sheet id="contact" level={6}>
          <section className={s.contact}>
            <h2>
              <Lettering text={p.closing} />
            </h2>
            <p>{p.invitation}</p>
            <div className={s.signature}>
              <strong>{p.name}</strong> · {p.role} · {p.city}
            </div>
            <ContactForm />
            <footer>
              <a href={"mailto:" + p.contact.email}>{p.contact.email}</a>
              <a href={"tel:" + p.contact.phone.replace(/\s/g, "")}>
                {p.contact.phone}
              </a>
              <a href={p.contact.linkedin}>LinkedIn ↗</a>
              {p.contact.github && <a href={p.contact.github}>GitHub ↗</a>}
              {p.resumeApproved &&
                existsSync(process.cwd() + "/public" + p.resume) && (
                  <a href={p.resume} download>
                    Download résumé
                  </a>
                )}
            </footer>
          </section>
        </Sheet>
      </div>
    </main>
  );
}
