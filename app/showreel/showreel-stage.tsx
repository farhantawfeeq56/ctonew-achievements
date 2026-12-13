"use client";

import { useEffect, useReducer } from "react";
import "./showreel.css";

// shortcut: hand-built timed stage instead of the stageshow kit Stage/Act
// (kit targets React 18 + lucide + its own CSS; one demo doesn't justify the
// port). Upgrade to kit/ when a second animated demo lands.

type Beat = 0 | 1 | 2 | 3 | 4;

type State = {
  beat: Beat;
  cursor: { x: number; y: number };
  pressing: boolean;
  toast: "hidden" | "daily" | "speed";
  toastLeaving: boolean;
  sidebarHot: boolean;
  count: number;
  teaser: boolean;
  caption: number;
};

const CAPTIONS = [
  "A quiet workspace. Achievements live somewhere in the sidebar.",
  "An achievement unlocks — the toast drains, then vanishes. Nothing connects it back.",
  "Fix 1: the sidebar remembers. Achievements holds attention until you visit.",
  "Fix 2: near a secret, a hint stirs — no checklist, no name revealed.",
  "The secret lands in the same loop: Speed limit, +100. Acknowledged, calm.",
];

const START: State = {
  beat: 0,
  cursor: { x: 30, y: 62 },
  pressing: false,
  toast: "hidden",
  toastLeaving: false,
  sidebarHot: false,
  count: 1,
  teaser: false,
  caption: 0,
};

// Beat timeline (ms into the 13s loop). Each entry is the visible cause of
// the next change: press → toast, exit → sidebar heat, visit → calm.
const TIMELINE: Array<{ at: number; patch: Partial<State> }> = [
  { at: 900, patch: { beat: 1, cursor: { x: 72, y: 47 }, caption: 1 } },
  { at: 1500, patch: { pressing: true } },
  { at: 1700, patch: { pressing: false, toast: "daily" } },
  {
    at: 4300,
    patch: { toastLeaving: true, caption: 2 },
  },
  {
    at: 4700,
    patch: { toast: "hidden", toastLeaving: false, sidebarHot: true },
  },
  { at: 5200, patch: { beat: 2, cursor: { x: 15, y: 47 } } },
  { at: 6000, patch: { pressing: true } },
  {
    at: 6200,
    patch: { pressing: false, sidebarHot: false, caption: 3, beat: 3 },
  },
  { at: 6800, patch: { cursor: { x: 55, y: 62 }, teaser: true } },
  {
    at: 8600,
    patch: { beat: 4, cursor: { x: 72, y: 47 }, caption: 4, teaser: false },
  },
  { at: 9200, patch: { pressing: true } },
  {
    at: 9400,
    patch: { pressing: false, toast: "speed", sidebarHot: false },
  },
  { at: 10600, patch: { cursor: { x: 84, y: 24 } } },
  { at: 11100, patch: { pressing: true } },
  {
    at: 11300,
    patch: {
      pressing: false,
      toast: "hidden",
      sidebarHot: false,
      count: 2,
    },
  },
];

const LOOP_MS = 13200;

function apply(state: State, patch: Partial<State>): State {
  return { ...state, ...patch };
}

export function ShowreelStage() {
  const [s, dispatch] = useReducer(
    (state: State, patch: Partial<State>) => apply(state, patch),
    { ...START, caption: 0 },
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Poster: the payoff frame. Most people only ever see this.
      dispatch({
        beat: 4,
        cursor: { x: 30, y: 62 },
        toast: "hidden",
        sidebarHot: false,
        count: 2,
        teaser: false,
        caption: 4,
      });
      return;
    }
    const timers = TIMELINE.map(({ at, patch }) =>
      window.setTimeout(() => dispatch(patch), at),
    );
    const loop = window.setInterval(() => {
      dispatch({ ...START });
      TIMELINE.forEach(({ at, patch }) => {
        window.setTimeout(() => dispatch(patch), at);
      });
    }, LOOP_MS);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(loop);
    };
  }, []);

  return (
    <section aria-label="cto.new achievement showreel" className="sr-stage-wrap">
      <div className="sr-stage" role="img" aria-label={CAPTIONS[s.caption]}>
        {/* window chrome */}
        <div className="sr-chrome">
          <span className="sr-dot" />
          <span className="sr-dot" />
          <span className="sr-dot" />
          <span className="sr-url">cto.new/sentina</span>
        </div>

        <div className="sr-body">
          {/* sidebar */}
          <aside className="sr-side">
            <div className="sr-logo">cto</div>
            <div className="sr-repo">sentina</div>
            <div className="sr-nav">
              <span className="sr-navrow" />
              <span className="sr-navrow" />
              <span className="sr-navrow" />
            </div>
            <button
              type="button"
              tabIndex={-1}
              aria-hidden
              data-hot={s.sidebarHot}
              className="sr-ach"
            >
              <span className="sr-ach-icon" aria-hidden>
                <svg viewBox="0 -960 960 960" width="12" height="12" fill="currentColor" aria-hidden>
                  <path d="M313.85-147.27v-55.96h138.27v-139.5q-50.43-9.92-89.16-42.29t-54.69-81.06q-67.38-8.23-114.19-56.34-46.81-48.12-46.81-115.16v-40q0-22.87 16.54-39.41 16.55-16.55 39.42-16.55h94.69v-79.19h364.16v79.19h94.69q22.87 0 39.42 16.55 16.54 16.54 16.54 39.41v40q0 67.04-46.81 115.16-46.81 48.11-114.04 56.34-15.98 48.69-54.78 81.06-38.79 32.37-89.02 42.29v139.5h138.26v55.96H313.85Z" />
                </svg>
              </span>
              <span className="sr-ach-label">Achievements</span>
              <span className="sr-ach-meta">
                {s.sidebarHot && <span className="sr-ach-dot" />}
                <span className="sr-ach-count" data-hot={s.sidebarHot}>
                  {s.count}/28
                </span>
              </span>
            </button>
            <div className="sr-nav">
              <span className="sr-navrow" />
              <span className="sr-navrow" />
            </div>
            <div className="sr-side-foot" />
          </aside>

          {/* workspace */}
          <div className="sr-main">
            <div className="sr-topbar">
              <span className="sr-title">sentina</span>
              <span className="sr-pill">Project</span>
            </div>
            <div className="sr-composer">
              <p className="sr-prompt">How can I help you?</p>
              <div className="sr-composer-foot">
                <span className="sr-model">GPT 5.3 Codex</span>
                <span
                  className="sr-start"
                  data-pressing={s.beat === 1 && s.pressing}
                >
                  Start session ↑
                </span>
              </div>
            </div>
            <div className="sr-stats">
              {["Agent Sessions", "Repositories", "Tasks"].map((label, i) => (
                <div key={label} className="sr-stat">
                  <span>{label}</span>
                  <strong>{i === 1 ? "1" : "0"}</strong>
                </div>
              ))}
            </div>
            <div className="sr-empty">
              <p>No recent sessions</p>
              <span>Work with the agent to run tasks on your repositories</span>
            </div>

            {/* teaser: one quiet line at the workspace edge */}
            <div className="sr-teaser" data-show={s.teaser}>
              Something stirs when you push the limit…
            </div>
          </div>
        </div>

        {/* toast: one object, retained + re-toned, never swapped mid-flight */}
        <div
          className="sr-toast"
          data-show={s.toast !== "hidden"}
          data-leaving={s.toastLeaving}
          data-tone={s.toast === "speed" ? "secret" : "plain"}
        >
          <span className="sr-toast-icon" aria-hidden>
            <svg viewBox="0 -960 960 960" width="18" height="18" fill="#32E871" aria-hidden>
              <path d="M313.85-147.27v-55.96h138.27v-139.5q-50.43-9.92-89.16-42.29t-54.69-81.06q-67.38-8.23-114.19-56.34-46.81-48.12-46.81-115.16v-40q0-22.87 16.54-39.41 16.55-16.55 39.42-16.55h94.69v-79.19h364.16v79.19h94.69q22.87 0 39.42 16.55 16.54 16.54 16.54 39.41v40q0 67.04-46.81 115.16-46.81 48.11-114.04 56.34-15.98 48.69-54.78 81.06-38.79 32.37-89.02 42.29v139.5h138.26v55.96H313.85Z" />
            </svg>
          </span>
          <span className="sr-toast-text">
            <span className="sr-toast-head">
              {s.toast === "speed" ? "Speed limit" : "First session linked"}
              <em>{s.toast === "speed" ? "+100" : "+50"}</em>
            </span>
            <span className="sr-toast-sub">
              {s.toast === "speed"
                ? "You hit your daily limit"
                : "Repository connected"}
            </span>
          </span>
          {s.toast !== "hidden" && !s.toastLeaving && (
            <span className="sr-toast-bar" key={s.toast} />
          )}
        </div>

        {/* cursor: one object, glides beat to beat, presses with cause */}
        <div
          className="sr-cursor"
          data-pressing={s.pressing}
          style={{ left: `${s.cursor.x}%`, top: `${s.cursor.y}%` }}
          aria-hidden
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
            <path
              d="M6 3l14 7.5-6.2 1.4L10 18 6 3z"
              fill="#fff"
              stroke="#0B0B10"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <p className="sr-caption" aria-live="polite" key={s.caption}>
        {CAPTIONS[s.caption]}
      </p>
    </section>
  );
}
