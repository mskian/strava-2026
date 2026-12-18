import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import {
  Bike,
  Footprints,
  Pause,
  Play,
  Mountain,
  Timer,
  Activity,
  Route,
  ChevronsUp,
} from "lucide-react";
import "./style.css";
import Scene from "./Scene";
import { ThemePicker, Share } from "./Controls";
import { loadStats } from "./stats";
const client = new QueryClient();
const num = (n) => n.toLocaleString("en-US");
const time = (n) => Math.floor(n / 60) + "h " + (n % 60) + "m";
function App() {
  const [mode, set] = useState(() =>
      Math.max(
        0,
        ["all", "cycling", "running"].indexOf(
          new URLSearchParams(location.search).get("sport"),
        ),
      ),
    ),
    [paused, toggle] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const {
    data: result,
    error,
    refetch,
  } = useQuery({
    queryKey: ["stats"],
    staleTime: Infinity,
    retry: 1,
    queryFn: loadStats,
  });
  if (!result)
    return (
      <main className="py-10" role="status">
        {error ? (
          <>
            <p>Check the date and sport values in stats.json.</p>
            <button onClick={() => refetch()}>Retry</button>
          </>
        ) : (
          "Loading recap…"
        )}
      </main>
    );
  const data = result.sports;
  const rows = mode ? [data[mode - 1]] : data;
  const sum = (k) => rows.reduce((n, r) => n + r[k], 0);
  const text =
    "My 2026 on Strava • " +
    num(sum("km")) +
    " km · " +
    sum("count") +
    " " +
    ["activities", "rides", "runs"][mode] +
    " · " +
    time(sum("minutes"));
  return (
    <main>
      <header className="flex items-center gap-3">
        <div className="brand mr-auto">
          <ChevronsUp strokeWidth={3} />
        </div>
        <ThemePicker />
        <Share text={text} mode={mode} />
      </header>
      <section className="hero relative overflow-hidden">
        <div className="relative z-10">
          <small>
            <span className="highlight">STRAVA</span>　/　YEAR TO DATE
          </small>
          <h1>
            MY 2026
            <br />
            IN MOTION<span className="highlight">.</span>
          </h1>
          <nav className="flex gap-1">
            {["All", "Cycling", "Running"].map((name, i) => {
              const Icon = [Activity, Bike, Footprints][i];
              return (
                <button
                  key={name}
                  aria-pressed={mode === i}
                  className={mode === i ? "primary" : ""}
                  onClick={() => {
                    set(i);
                  }}
                >
                  <Icon />
                  {name}
                </button>
              );
            })}
          </nav>
        </div>
        <Scene mode={mode} paused={paused} />
        <button
          className="play"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => toggle(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </section>
      <div key={mode} className="appear">
        <section className="grid grid-cols-2 md:grid-cols-4 summary">
          {[
            [Route, "Distance", num(sum("km")) + " km"],
            [Activity, ["Activities", "Rides", "Runs"][mode], sum("count")],
            [Timer, "Total time", time(sum("minutes"))],
            [Mountain, "Elevation gain", num(sum("gain")) + " m"],
          ].map(([Icon, label, value]) => (
            <div key={label}>
              <small>
                <Icon />
                {label}
              </small>
              <b>{value}</b>
            </div>
          ))}
        </section>
        <section className={"grid gap-5 " + (!mode ? "md:grid-cols-2" : "")}>
          {rows.map((r) => {
            const ride = r === data[0],
              Icon = ride ? Bike : Footprints;
            const pace = Math.round((60 * r.minutes) / r.km);
            return (
              <article key={r.name} className={ride ? "ride" : "run"}>
                <div className="flex items-center gap-3">
                  <Icon size={30} />
                  <h2 className="font-bold text-xl">{r.name}</h2>
                  <strong className="ml-auto text-sm">
                    {r.count} {ride ? "rides" : "runs"}
                  </strong>
                </div>
                <svg
                  className="contours"
                  viewBox="0 0 240 140"
                  aria-hidden="true"
                >
                  {Array.from({ length: 14 }, (_, i) => (
                    <path
                      key={i}
                      transform={`translate(0 ${i * 6})`}
                      d="M0 80 Q60 81 94 38 T160 24 T240 0"
                    />
                  ))}
                </svg>
                <b>
                  {num(r.km)} <span className="text-2xl">km</span>
                </b>
                <div className="flex justify-between border-t divider pt-4">
                  {[
                    ["Time", time(r.minutes)],
                    ["Elevation", num(r.gain) + " m"],
                    ride
                      ? [
                          "Avg speed",
                          !r.minutes
                            ? "—"
                            : ((60 * r.km) / r.minutes).toFixed(1) + " km/h",
                        ]
                      : [
                          "Avg pace",
                          !r.km || !r.minutes
                            ? "—"
                            : Math.floor(pace / 60) +
                              ":" +
                              String(pace % 60).padStart(2, "0") +
                              " /km",
                        ],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <p>{k}</p>
                      <strong>{v}</strong>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </section>
      </div>
      <footer className="py-8 text-sm  text-center">
        Santhosh · Strava snapshot · {result.date}
      </footer>
    </main>
  );
}
createRoot(document.querySelector("#root")).render(
  <QueryClientProvider client={client}>
    <App />
  </QueryClientProvider>,
);
