import React from "react";
const ink = "#142136",
  red = "#ff5016",
  skin = "#b95633";
function Wheel({ x }) {
  return (
    <g transform={`translate(${x} 155)`}>
      <circle r="42" stroke={ink} strokeWidth="6" fill="none" />
      <g className="spin">
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${36 * i})`}
            d="M0 0V-40"
            stroke={ink}
            opacity=".55"
          />
        ))}
      </g>
    </g>
  );
}
function createPedalPath(far) {
  return Array.from({ length: 33 }, (_, i) => {
    const a = (i * Math.PI) / 16 + (far ? Math.PI : 0),
      x = 18 + 17 * Math.cos(a),
      y = 73 + 17 * Math.sin(a);
    const k = Math.sqrt(48 ** 2 / (x * x + y * y) - 0.25);
    return `M65 82L${65 + x / 2 + y * k} ${82 + y / 2 - x * k}L${65 + x} ${82 + y}h12`;
  }).join(";");
}
const pedalPaths = [createPedalPath(false), createPedalPath(true)];
function Pedal({ far }) {
  const poses = pedalPaths[Number(Boolean(far))];
  return (
    <path
      stroke={far ? "#394359" : ink}
      strokeWidth="13"
      d={poses.split(";")[0]}
    >
      <animate
        attributeName="d"
        values={poses}
        dur="1.25s"
        repeatCount="indefinite"
      />
    </path>
  );
}
function Helmet() {
  return (
    <g>
      <path
        d="M121 28L132 46L140 43M134 27L131 41"
        stroke={ink}
        strokeWidth="2.7"
      />
      <path
        d="M108 27Q111 8 132 8Q150 8 153 27L134 30L123 36L112 33Z"
        fill="#ffef56"
        stroke={ink}
        strokeWidth="3"
      />
      <path d="M110 26L134 23L150 25L132 29L121 34L112 31Z" fill="#ff681d" />
      <path
        d="M116 21L123 15M127 20L134 14M138 20L142 17"
        stroke={ink}
        strokeWidth="3.5"
      />
      <path d="M127 31L149 30L146 38L138 39L134 34Z" fill={ink} />
      <path d="M139 33L146 32" stroke="#70eeff" strokeWidth="2" />
    </g>
  );
}
function RacingShoe({ far }) {
  return (
    <g strokeLinejoin="round">
      <path d="M0 31V40" stroke="#fff" strokeWidth="11" />
      <path d="M-5 33H5" stroke="#2458ec" strokeWidth="2" />
      <path
        d="M-7 37L0 40L6 36Q12 42 21 42Q26 42 26 47L15 51L-8 49Z"
        fill={far ? "#fb5015" : "#d9fe34"}
        stroke={ink}
        strokeWidth="1.8"
      />
      <path
        d="M-8 45Q9 49 26 44Q27 50 14 51H-7Z"
        fill="white"
        stroke={ink}
        strokeWidth="1.5"
      />
      <path d="M5 40L3 43M10 41L8 44" stroke={ink} strokeWidth="1.7" />
    </g>
  );
}
function Bike() {
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <Wheel x={27} />
      <Wheel x={153} />
      <Pedal far />
      <path
        stroke={ink}
        strokeWidth="5"
        d="M27 155L68 98H135L83 155H27M83 155L62 83M153 155L130 84H149q17 4 2 15M49 84H74"
      />
      <circle cx="83" cy="155" r="10" fill={ink} />
      <g className="rider">
        <path d="M65 79Q81 53 115 47" stroke={red} strokeWidth="29" />
        <path d="M113 48L126 74L149 83" stroke={skin} strokeWidth="10" />
        <path d="M112 47L120 62" stroke={red} strokeWidth="16" />
        <circle cx="132" cy="32" r="14" fill={skin} />
        <Helmet />
      </g>
      <Pedal />
    </g>
  );
}
function Limb({ arm, far }) {
  const color = far ? "#374359" : ink;
  return (
    <g transform={arm ? "translate(11 48)" : "translate(0 105)"}>
      <g className={(arm ? "arm" : "leg") + (far ? " far" : "")}>
        <path
          d={arm ? "M0 0V31" : "M0 0V46"}
          stroke={arm ? skin : color}
          strokeWidth={arm ? 11 : 19}
        />
        <g transform={arm ? "translate(0 31)" : "translate(0 46)"}>
          {arm ? (
            <path d="M0 0L29 -9" stroke={skin} strokeWidth="10" />
          ) : (
            <g className={"shin" + (far ? " far" : "")}>
              <path d="M0 0V44" stroke={color} strokeWidth="12" />
              <RacingShoe far={far} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
}
function Runner() {
  return (
    <g strokeLinecap="round" className="bounce">
      <Limb far arm />
      <Limb far />
      <Limb />
      <path d="M0 96L11 50" stroke="#1459ed" strokeWidth="33" />
      <circle cx="18" cy="21" r="14" fill={skin} />
      <path d="M4 27Q-2 1 19 5Q32 5 32 16H16L10 29Z" fill={ink} />
      <Limb arm />
    </g>
  );
}
function Scene({ mode, paused }) {
  const ref = React.useRef();
  React.useEffect(() => {
    const svg = ref.current;
    const update = () => {
      const active = !document.hidden && svg.dataset.visible !== "false";
      svg.classList.toggle("away", !active);
      if (paused || !active) svg.pauseAnimations();
      else svg.unpauseAnimations();
    };
    const observer = new IntersectionObserver(([entry]) => {
      svg.dataset.visible = String(entry.isIntersecting);
      update();
    });
    observer.observe(svg);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [paused]);
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 620 360"
      className={paused ? "scene paused" : "scene"}
    >
      <defs>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#ff5620" />
          <stop offset="1" stopColor="#ffca79" />
        </linearGradient>
        <linearGradient id="fade">
          <stop stopColor="var(--bg)" />
          <stop offset=".35" stopColor="var(--bg)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle className="day" cx="380" cy="155" r="137" fill="url(#sun)" />
      <g className="night">
        <path
          fill="#fff6cd"
          d="M412 15 A65 65 0 1 0 475 97 A65 65 0 0 1 412 15"
        />
        {Array.from({ length: 23 }, (_, i) => (
          <circle
            key={i}
            cx={140 + ((i * 71) % 474)}
            cy={7 + ((i * 31) % 96)}
            r={i % 3 === 0 ? 2 : 1}
            fill="white"
          />
        ))}
      </g>
      <path
        className="dusk"
        d="M248 147A132 132 0 0 1 512 147Z"
        fill="url(#sun)"
      />
      <path
        fill="var(--hill0)"
        d="M0 248L125 147L177 166L264 95L302 125L339 113L447 199L557 103L620 143V320H0Z"
      />
      <path
        fill="var(--hill1)"
        d="M0 218L102 177L212 230L305 175L379 203L516 135L620 189V320H0Z"
      />
      <path
        fill="var(--hill2)"
        d="M0 236L147 209L305 271L493 214L620 164V320H0Z"
      />
      <path
        className="wind"
        d="M0 184H900 M30 212H930"
        stroke="white"
        opacity=".33"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="32 118 14 76"
      />
      <path fill="var(--hill3)" d="M0 260L119 240L278 286L620 216V320H0Z" />
      {Array.from({ length: 49 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 13} 319) scale(${0.35 + ((i * 13) % 7) * 0.1 + Math.max(0, i - 37) * 0.11})`}
          fill="var(--trees)"
          d="M0 -76L-10 -44H-6L-15 -23H-9L-20 0H20L9 -23H15L6 -44H10Z"
        />
      ))}
      <path fill="var(--hill4)" d="M0 303Q240 288 620 304V360H0Z" />
      <path stroke={ink} strokeWidth="4" d="M0 303H620" />
      <path
        className="road"
        stroke="var(--hill5)"
        strokeWidth="3"
        strokeDasharray="51 45"
        d="M0 330H740"
      />
      <rect width="620" height="360" fill="url(#fade)" />
      <path
        className="flock"
        d="M125 89q9 -3 14 4q3 -9 13 -10M164 61q8 0 12 5q5 -9 12 -8M190 97q7 -1 11 5q5 -8 12 -7"
        fill="none"
        stroke="var(--fg)"
        strokeWidth="3"
      />
      {mode !== 2 && (
        <g
          transform={
            mode
              ? "translate(240 51) scale(1.25)"
              : "translate(175 81) scale(1.1)"
          }
        >
          <ellipse cx="90" cy="200" rx="112" ry="3" fill="black" opacity=".2" />
          <Bike />
        </g>
      )}
      {mode !== 1 && (
        <g
          transform={
            mode
              ? "translate(335 48) scale(1.26)"
              : "translate(466 80) scale(1.1)"
          }
        >
          <ellipse
            className="shadow"
            cx="0"
            cy="200"
            rx="30"
            ry="3"
            opacity=".22"
            fill="black"
          />
          <Runner />
        </g>
      )}
    </svg>
  );
}

export default React.memo(Scene);
