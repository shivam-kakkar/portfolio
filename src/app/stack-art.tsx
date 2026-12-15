"use client";

import { useState } from "react";

const face =
  "M -160 -7 L -14 -88 Q 0 -96 14 -88 L 160 -7 Q 173 0 160 7 L 14 88 Q 0 96 -14 88 L -160 7 Q -173 0 -160 -7Z";
const edge =
  "M -166.5 0 V 22 Q -166 26 -160 29 L -14 110 Q 0 118 14 110 L 160 29 Q 166.5 26 166.5 22 V 0";
const layers = [
  { id: "base", y: 316, top: "#44464a", left: "#282a2e", right: "#141517" },
  { id: "middle", y: 223, top: "#ff8049", left: "#ff6022", right: "#e54b12" },
  { id: "lid", y: 130, top: "#fffefa", left: "#ecebe6", right: "#d4d3ce" },
];

export function StackArt() {
  const [compact, setCompact] = useState(false);
  return (
    <button
      type="button"
      className="art"
      aria-label={
        compact ? "Expand illustration layers" : "Collapse illustration layers"
      }
      onClick={() => setCompact(!compact)}
    >
      <svg viewBox="0 0 520 470" aria-hidden="true" fill="none">
        <defs>
          <pattern
            id="grid"
            width="72"
            height="40"
            patternUnits="userSpaceOnUse"
            x="8"
            y="3"
          >
            <path
              d="M0 0L72 40 M0 40L72 0"
              stroke="currentColor"
              strokeOpacity=".17"
              strokeWidth=".8"
            />
            <circle cx="36" cy="20" r="1.4" fill="currentColor" opacity=".35" />
          </pattern>
          <radialGradient id="fade">
            <stop offset=".5" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="gridMask">
            <ellipse cx="260" cy="235" rx="265" ry="243" fill="url(#fade)" />
          </mask>
          <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          {layers.map((l) => (
            <linearGradient id={l.id} key={l.id}>
              <stop offset=".46" stopColor={l.left} />
              <stop offset=".54" stopColor={l.right} />
            </linearGradient>
          ))}
        </defs>
        <rect
          width="520"
          height="470"
          fill="url(#grid)"
          mask="url(#gridMask)"
        />
        <g stroke="currentColor" strokeWidth="1.4">
          <path d="M74 83h12m-6 -6v12 M434 83h12m-6 -6v12 M74 383h12m-6 -6v12 M434 383h12m-6 -6v12" />
          <path
            d="M80 89v288 M440 89v288 M260 12v445"
            strokeDasharray="3 5"
            strokeWidth=".8"
            opacity=".48"
          />
        </g>
        <g
          transform="translate(260 0)"
          stroke="#222220"
          strokeWidth="1.6"
          strokeLinejoin="round"
        >
          <path
            d={face}
            transform="translate(0 358)"
            fill="#151515"
            opacity=".2"
            filter="url(#blur)"
          />
          {!compact &&
            [-146, 146].map((x) => (
              <path
                key={x}
                d={`M${x} 130V316`}
                strokeDasharray="4 5"
                opacity=".65"
              />
            ))}
          {layers.map(({ id, y, top }, i) => (
            <g
              key={id}
              className="plate"
              style={{
                transform: `translateY(${y + (compact ? i * 67 : 0)}px)`,
              }}
            >
              <path d={edge} fill={`url(#${id})`} />
              <path d={face} fill={top} />
              {i === 2 ? (
                <g>
                  <path
                    d={face}
                    transform="scale(.92)"
                    stroke="#cdcbc3"
                    strokeWidth="1"
                  />
                  <g
                    transform="matrix(1 .55 -1 .55 0 0)"
                    stroke="#1e1e1d"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M-27 -21L-49 0L-27 21 M27 -21L49 0L27 21M10 -33L-10 33" />
                  </g>
                  {[
                    [0, -71],
                    [0, 71],
                    [128, 0],
                    [-128, 0],
                  ].map(([x, y]) => (
                    <ellipse
                      key={x + "," + y}
                      cx={x}
                      cy={y}
                      rx="3.5"
                      ry="2"
                      fill="#96968e"
                      stroke="none"
                    />
                  ))}
                </g>
              ) : (
                <path
                  d={face}
                  transform="translate(0 -15) scale(.9)"
                  fill="#000"
                  opacity=".22"
                  filter="url(#blur)"
                />
              )}
              <g transform="matrix(1 .55 0 1 -145 26)">
                {[0, 11, 22].map((x) => (
                  <circle
                    key={x}
                    cx={x}
                    r="3"
                    fill={i === 1 ? "#fff" : x === 0 ? "#ff641e" : "#70716e"}
                    strokeWidth="1"
                  />
                ))}
              </g>
              <g
                transform="matrix(1 -.55 0 1 93 48)"
                strokeLinecap="round"
                stroke={i === 0 ? "#666" : "#282826"}
                strokeWidth="2.5"
              >
                {Array.from({ length: 10 }, (_, j) => (
                  <path key={j} d={`M${j * 5} 0v8`} />
                ))}
              </g>
            </g>
          ))}
        </g>
      </svg>
    </button>
  );
}
