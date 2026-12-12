import type { ReactNode } from "react";

export type MilitaryKind =
  | "infantry"
  | "armor"
  | "mechanized"
  | "artillery"
  | "fixedWing"
  | "headquarters";

type Actor =
  | "pla"
  | "rus"
  | "nato"
  | "usa"
  | "jpn"
  | "rus-right"
  | "civil"
  | "donaldson";

const infantry = <path d="M8 13L116 81 M116 13L8 81" />;
const armor = <ellipse cx="62" cy="47" rx="29" ry="14" />;

const glyphs: Record<MilitaryKind, ReactNode> = {
  infantry,
  armor,
  mechanized: (
    <>
      {infantry}
      {armor}
    </>
  ),
  artillery: <circle cx="62" cy="47" r="8" fill="currentColor" stroke="none" />,
  fixedWing: (
    <path
      d="M62 46C50 45 38 35 26 35C17 35 14 40 14 47C14 55 18 60 27 60C38 60 51 49 62 48C73 49 86 60 97 60C106 60 110 55 110 47C110 40 106 35 98 35C86 35 74 45 62 46Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  headquarters: <path d="M8 81V101" />,
};

// These reference frames identify the domain in the legend. The actor
// nameplate is independent of an APP-6 affiliation or operational status.
export const MilitarySymbol = ({ kind }: { kind: MilitaryKind }) => (
  <svg
    className="military-symbol"
    viewBox="0 0 124 106"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    aria-hidden="true"
  >
    {kind === "fixedWing" ? (
      <path d="M6 78V44L34 13H90L118 44V78Z" />
    ) : (
      <rect x="8" y="13" width="108" height="68" />
    )}
    {kind === "fixedWing" ? (
      <g transform="translate(19 15) scale(.7)">{glyphs.fixedWing}</g>
    ) : (
      glyphs[kind]
    )}
  </svg>
);

export const ActorTag = ({
  actor,
  children,
}: {
  actor: Actor;
  children: ReactNode;
}) => (
  <span className="actor-tag" data-actor={actor}>
    {children}
  </span>
);

const starPoints = "24,1 30,16 47,17 34,28 38,46 24,36 10,46 14,28 1,17 18,16";

export const PersonMark = ({
  actor,
  shape = "circle",
}: {
  actor: Actor;
  shape?: "circle" | "star";
}) => (
  <svg
    className="person-mark"
    data-actor={actor}
    viewBox="0 0 48 48"
    aria-hidden="true"
  >
    {shape === "star" ? (
      <polygon points={starPoints} fill="currentColor" />
    ) : (
      <circle cx="24" cy="24" r="15" fill="currentColor" />
    )}
  </svg>
);
