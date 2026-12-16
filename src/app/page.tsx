"use client";
import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { Header } from "./header";
import { StackArt } from "./stack-art";
import { projects, skills, experience, resume, email } from "./profile";

const stories = [
  [
    "How does a call reach a worker?",
    "A candidate call enters the queue. A burst of calls can wait here until capacity opens up.",
    "A free worker takes the next call. Other workers can keep handling separate calls.",
    "The worker finishes the job and becomes available for another candidate.",
  ],
  [
    "Which stop comes next?",
    "Search indexed locations in Algolia to find places for the itinerary.",
    "Compare travel times between stops using a route matrix. Walking and driving can give different answers.",
    "Use the chosen mode and travel times to plan the next leg of the trip.",
  ],
  [
    "What if checkout closes early?",
    "A customer submits a payment but closes the checkout before the confirmation arrives.",
    "The server checks payment status with the provider. A missing browser response alone cannot establish failure.",
    "A verified payment can be recognized when the customer returns.",
  ],
  [
    "How does a lesson remember you?",
    "A student starts a video lesson on their phone.",
    "The student leaves halfway through. Saving playback progress keeps a bookmark for that lesson.",
    "When the lesson opens again, the player can seek to the saved position.",
  ],
];
const stages = [
  ["Queue", "Worker", "Complete"],
  ["Search", "Compare", "Route"],
  ["Checkout", "Verify", "Confirm"],
  ["Play", "Save", "Resume"],
];
function Project({ index: i }: { index: number }) {
  const p = projects[i],
    ref = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  return (
    <article>
      <button
        className="card"
        onClick={() => {
          setStep(0);
          ref.current?.showModal();
        }}
      >
        <svg
          viewBox="0 0 500 200"
          fill="none"
          stroke="currentColor"
          aria-hidden
        >
          {Array.from({ length: 55 }, (_, n) => {
            const y = 100 + n - 27;
            if (i === 0)
              return (
                <path
                  key={n}
                  d={`M-10 ${y} C120 ${y} 130 ${-180 + n * 6} 250 100 S390 ${y} 510 ${y}`}
                />
              );
            if (i === 1)
              return (
                <path
                  key={n}
                  d={`M-10 ${270 - n * 5} Q100 ${30 - n * 4} 200 ${153 - n * 3} T350 ${100 - n * 4} T520 ${180 - n * 5}`}
                />
              );
            if (i === 2)
              return (
                <ellipse
                  key={n}
                  cx="250"
                  cy="100"
                  rx="120"
                  ry="44"
                  transform={`rotate(${n * 3.27} 250 100)`}
                />
              );
            return (
              <rect
                key={n}
                x={70 + n * 5}
                y={30 + n * 0.6}
                width="100"
                height="132"
                rx="9"
                transform={`rotate(${n - 27} 250 100)`}
              />
            );
          })}
        </svg>
        <strong>
          {p.name}
          <ArrowUpRight />
        </strong>
        {p.category}
      </button>
      <dialog ref={ref} aria-label={p.name}>
        <form method="dialog">
          <button>Close ×</button>
        </form>
        <small>{p.category}</small>
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <p className="tools">{p.tools.join(" · ")}</p>
        <h4>{stories[i][0]}</h4>
        <div className="flow">
          {stages[i].map((x, n) => (
            <button
              key={x}
              aria-pressed={step === n}
              onClick={() => setStep(n)}
            >
              {x}
            </button>
          ))}
        </div>
        <p aria-live="polite">{stories[i][step + 1]}</p>
        <div className="row">
          <button className="primary" onClick={() => setStep((step + 1) % 3)}>
            {step === 2 ? "Restart" : "Next step"} <ArrowRight size={16} />
          </button>
          {p.url && (
            <a href={p.url} target="_blank" rel="noopener">
              Visit project ↗
            </a>
          )}
        </div>
      </dialog>
    </article>
  );
}
function Lab() {
  const [jobs, setJobs] = useState(5),
    [done, setDone] = useState(0),
    [workers, setWorkers] = useState(2);
  return (
    <section id="lab">
      <small>02 / Interactive</small>
      <h2>The lab</h2>
      <div className="box">
        <h3>Queue simulator</h3>
        <p>
          Each worker takes one job per round. Change the worker count to see
          how quickly a backlog clears.
        </p>
        <div className="row">
          <label>
            Workers{" "}
            <select
              value={workers}
              onChange={(e) => setWorkers(Number(e.target.value))}
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <output>
            {jobs - done} waiting · {done} complete
          </output>
        </div>
        <div className="queue">
          {Array.from({ length: jobs }, (_, i) => (
            <i
              key={i}
              data-state={
                i < done ? "done" : i < done + workers ? "next" : "waiting"
              }
            >
              {i < done ? "✓" : i + 1}
            </i>
          ))}
        </div>
        <div className="row">
          <button
            className="primary"
            disabled={jobs === done}
            onClick={() => setDone(Math.min(jobs, done + workers))}
          >
            Run round <ArrowRight size={16} />
          </button>
          <button disabled={jobs >= 20} onClick={() => setJobs(jobs + 1)}>
            + Add job
          </button>
          <button
            aria-label="Reset simulation"
            onClick={() => {
              setDone(0);
              setJobs(5);
              setWorkers(2);
            }}
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
export default function Page() {
  return (
    <div id="top">
      <Header />
      <main className="wrap">
        <div className="hero">
          <div>
            <small>
              <b /> Full-stack software engineer
            </small>
            <h1>
              Shivam
              <br />
              Kakkar<span>.</span>
            </h1>
            <p>
              I build web and mobile products, from the interfaces people use to
              the systems behind them.
            </p>
            <div className="row">
              <a className="primary" href="#work">
                Explore work <ArrowDown size={17} />
              </a>
              <a className="secondary" href={resume} target="_blank">
                View résumé <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <StackArt />
        </div>
        <section id="work">
          <small>01 / Portfolio</small>
          <h2>Selected work</h2>
          <div className="grid">
            {projects.map((p, i) => (
              <Project key={p.name} index={i} />
            ))}
          </div>
        </section>
        <Lab />
        <section id="about">
          <small>03 / About</small>
          <h2>Behind the work</h2>
          <div className="row">
            <MapPin size={17} /> New Delhi, India
          </div>
          <p>
            I lead backend development for Evality at ThinkJS. A question I keep
            coming back to is what happens when a user leaves halfway through a
            task, whether it’s paying for a session or watching a lesson.
          </p>
          {experience.map((e) => (
            <div className="job" key={e.company}>
              <small>{e.period}</small>
              <h3>{e.company}</h3>
              {e.role} · {e.location}
              <p>{e.summary}</p>
            </div>
          ))}
          <details>
            <summary>Technical skills</summary>
            {skills.map(([title, ...items]) => (
              <p key={title}>
                <strong>{title}</strong> {items.join(", ")}
              </p>
            ))}
          </details>
          <details>
            <summary>Education</summary>
            <p>
              B.Tech in Information Technology · Maharaja Surajmal Institute of
              Technology, New Delhi · 2017–2021
            </p>
          </details>
        </section>
        <section id="contact">
          <small>04 / Contact</small>
          <h2>
            Get in touch<span>.</span>
          </h2>
          <div className="row">
            <a href={"mailto:" + email}>{email} ↗</a>
            <a href="https://github.com/shivam-kakkar">GitHub ↗</a>
            <a href={resume} download>
              Download résumé ↓
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
        </section>
      </main>
    </div>
  );
}
