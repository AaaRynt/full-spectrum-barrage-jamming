import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  Easing,
  Interactive,
  Sequence,
  Track,
  interpolate,
  staticFile,
  useCurrentFrame,
  useDelayRender,
  useVideoConfig,
} from "remotion";
import { ActorTag, MilitarySymbol, PersonMark } from "./MilitarySymbol";
import type { MilitaryKind } from "./MilitarySymbol";
import tokens from "./visual-tokens.json";
import "./video.css";

const theme = Object.fromEntries(
  tokens.map(({ property, value }) => [property, value]),
) as CSSProperties;
const fontFaces = `
  @font-face {
    font-family: Aldrich;
    src: url("${staticFile("fonts/Aldrich-Regular.woff2")}") format("woff2");
    font-style: normal;
    font-weight: 400;
    font-display: block;
  }
  @font-face {
    font-family: "TNO Local CJK";
    src: url("${staticFile("fonts/fzzhengheis.ttf")}") format("truetype");
    font-style: normal;
    font-weight: 400;
    font-display: block;
    unicode-range: U+2E80-303F, U+31C0-31EF, U+3400-9FFF, U+F900-FAFF, U+FF00-FFEF, U+20000-2FA1F;
  }
`;

const VideoSurface = ({ children }: { children: ReactNode }) => {
  const { delayRender, continueRender } = useDelayRender();
  const [fontHandle] = useState(() =>
    delayRender("Loading archival typography"),
  );

  useEffect(() => {
    void Promise.allSettled([
      document.fonts.load("400 32px Aldrich", "NATO"),
      document.fonts.load('400 32px "TNO Local CJK"', "全频带阻塞干扰"),
    ]).then(() => continueRender(fontHandle));
  }, [continueRender, fontHandle]);

  return (
    <div lang="zh-CN" className="review-video" style={theme}>
      <style>{fontFaces}</style>
      {children}
    </div>
  );
};

const signalBars = Array.from({ length: 21 }, (_, index) => ({
  y: 76 + index * 38,
  left: 198 + ((index * 17) % 8) * 27,
  right: 798 + ((index * 7) % 10) * 30,
}));

const SignalField = ({ reveal }: { reveal: number }) => (
  <div className="title-field crt-square" aria-hidden="true">
    <svg viewBox="0 0 1200 920" fill="none" className="signal-drawing">
      <path
        d="M80 40V880 M1090 40V880 M80 880H1090 M80 40H1090"
        className="signal-outline"
      />
      <g opacity={reveal}>
        {signalBars.map(({ y, left, right }, index) => (
          <g key={y}>
            <path
              d={["M", left, y, "H", 560 + ((index * 11) % 9) * 14].join(" ")}
              className="signal-bar"
            />
            <path
              d={["M", 704 + ((index * 3) % 7) * 24, y, "H", right + 140].join(
                " ",
              )}
              className="signal-bar"
              opacity={0.55 + (index % 3) * 0.15}
            />
          </g>
        ))}
      </g>
      <path d="M664 56V864" className="signal-axis" />
      <path d="M646 458H682 M664 440V476" className="signal-cross" />
      <path
        d="M80 56V40H96 M1074 40H1090V56 M80 864V880H96 M1074 880H1090V864"
        className="signal-cross"
      />
    </svg>
  </div>
);

const TitlePanel = ({ reveal }: { reveal: number }) => (
  <div data-shot="title" className="title-panel">
    <SignalField reveal={reveal} />
    <div className="title-copy">
      <Interactive.H1 name="片名" className="title-main">
        全频带阻塞干扰
      </Interactive.H1>
      <Interactive.P name="副题" className="title-sub">
        想象与现实
      </Interactive.P>
    </div>
  </div>
);

export const Cover = () => (
  <VideoSurface>
    <TitlePanel reveal={1} />
  </VideoSurface>
);

const Opening = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <TitlePanel
      reveal={interpolate(frame, [0, 1.2 * fps], [0.15, 1], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })}
    />
  );
};

const SceneHeading = ({
  context,
  title,
}: {
  context: string;
  title: string;
}) => (
  <header className="scene-heading">
    <p className="scene-context">{context}</p>
    <Interactive.H1 name="段落标题">{title}</Interactive.H1>
  </header>
);

const symbolKey: { kind: MilitaryKind; label: string }[] = [
  { kind: "infantry", label: "步兵" },
  { kind: "armor", label: "装甲" },
  { kind: "mechanized", label: "机械化步兵" },
  { kind: "artillery", label: "炮兵" },
  { kind: "fixedWing", label: "固定翼航空" },
  { kind: "headquarters", label: "指挥部" },
];

const Editions = () => (
  <div className="archive-scene" data-shot="editions">
    <SceneHeading context="小说版本对照" title="两版的联盟关系" />
    <div className="archive-pair editions-pair">
      <section className="archive-panel edition-card" aria-label="CN 版">
        <h2>CN 版</h2>
        <ul>
          <li>
            <div className="actor-tags">
              <ActorTag actor="nato">NATO</ActorTag>
              <ActorTag actor="jpn">JPN</ActorTag>
            </div>
            <span>北约联军、日本自卫队</span>
          </li>
          <li>
            <div className="actor-tags">
              <ActorTag actor="rus-right">RUS</ActorTag>
            </div>
            <span>俄方入约，保留停火选择</span>
          </li>
          <li>
            <div className="actor-tags">
              <ActorTag actor="pla">PLA</ActorTag>
            </div>
            <span>北线与南线的守方</span>
          </li>
        </ul>
      </section>
      <section className="archive-panel edition-card" aria-label="俄罗斯版">
        <h2>俄罗斯版</h2>
        <ul>
          <li>
            <div className="actor-tags">
              <ActorTag actor="nato">NATO</ActorTag>
            </div>
            <span>西线的北约联军</span>
          </li>
          <li>
            <div className="actor-tags">
              <ActorTag actor="rus-right">右联</ActorTag>
            </div>
            <span>东线的国内右翼联盟</span>
          </li>
          <li>
            <div className="actor-tags">
              <ActorTag actor="rus">RUS</ActorTag>
            </div>
            <span>俄共政府指挥的部队</span>
          </li>
        </ul>
      </section>
    </div>

    <figure className="symbol-reference">
      <figcaption>
        <span>兵种符号</span>
        <span>APP-06 · 图例</span>
      </figcaption>
      <ul>
        {symbolKey.map(({ kind, label }) => (
          <li key={kind}>
            <MilitarySymbol kind={kind} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </figure>
  </div>
);

const WarehousePlan = () => (
  <figure className="warehouse-plan crt-square" aria-label="库房正交俯视图">
    <figcaption className="figure-label">抽象示意</figcaption>
    <svg
      className="figure-diagram"
      viewBox="0 0 1100 640"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path d="M142 98H929V508H793 M644 508H142V98" className="room-wall" />
      <path
        d="M155 112H916V494H793 M644 494H155V112"
        className="room-wall-inner"
      />
      <path d="M644 501H793" className="doorway" />
      <rect x="188" y="153" width="166" height="88" className="room-console" />
      <path
        d="M206 219H336 M234 175H309 M210 178H222 M320 178H333"
        className="room-console-detail"
      />
      <path d="M418 272H588V339 M645 339H757" className="diagram-connector" />
      <path
        d="M112 98H95V114 M110 508H95V492 M961 98H978V114 M961 508H978V492"
        className="room-guides"
      />
    </svg>
    <div className="console-label">遥控台</div>
    <div className="plan-person lin-yun">
      <PersonMark actor="pla" />
      <span>
        林云<span className="plan-rank">少校</span>
      </span>
    </div>
    <div className="plan-person donaldson">
      <PersonMark actor="donaldson" shape="star" />
      <span>
        唐纳森<span className="plan-rank">上尉</span>
      </span>
    </div>
    <div className="plan-person us-soldiers">
      <PersonMark actor="usa" />
      <PersonMark actor="usa" />
      <PersonMark actor="usa" />
      <span>美军士兵</span>
    </div>
  </figure>
);

const WarehouseQuotes = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hasResponse = frame >= 4 * fps;
  return (
    <aside className="archive-panel room-quotes" aria-label="库房原文摘录">
      <div
        className="quote-card"
        data-emphasis={hasResponse ? "secondary" : "current"}
      >
        <p className="quote-speaker">
          <ActorTag actor="donaldson">USA</ActorTag>唐纳森上尉
        </p>
        <Interactive.P name="唐纳森短引" className="quote-copy">
          「这是一场文明的战争」
        </Interactive.P>
      </div>
      {hasResponse && (
        <div className="quote-card" data-emphasis="current">
          <p className="quote-speaker">
            <ActorTag actor="pla">PLA</ActorTag>林云少校
          </p>
          <Interactive.P name="林云短引" className="quote-copy">
            「上尉，我尽责任。」
          </Interactive.P>
        </div>
      )}
      <p className="quote-source">CN 版 · 1 月 10 日</p>
    </aside>
  );
};

const Warehouse = () => (
  <div className="archive-scene" data-shot="warehouse">
    <SceneHeading context="小说情节" title="库房里的对话" />
    <div className="warehouse-layout">
      <WarehousePlan />
      <WarehouseQuotes />
    </div>
  </div>
);

const LinkDiagram = ({
  dim,
  localObservation,
}: {
  dim: number;
  localObservation: boolean;
}) => (
  <svg
    viewBox="0 0 730 342"
    className="link-diagram"
    fill="none"
    aria-hidden="true"
  >
    <g opacity={dim} className="relay-links">
      <path d="M147 73H254V171H312 M147 269H254V171 M418 171H476V73H583 M476 171V269H583" />
      <path d="M365 118V78 M365 224V264" strokeDasharray="6 9" />
    </g>
    <g opacity={localObservation ? 0.48 + 0.52 * dim : dim}>
      <rect x="71" y="50" width="76" height="46" className="link-node" />
      <rect x="71" y="246" width="76" height="46" className="link-node" />
    </g>
    <g opacity={dim}>
      <rect x="583" y="50" width="76" height="46" className="link-node" />
      <rect x="583" y="246" width="76" height="46" className="link-node" />
      <circle cx="365" cy="68" r="10" className="link-node" />
      <circle cx="365" cy="274" r="10" className="link-node" />
    </g>
    <rect x="312" y="118" width="106" height="106" className="link-core" />
    <rect
      x="345"
      y="151"
      width="40"
      height="40"
      className="link-lamp"
      opacity={localObservation ? 0.43 + 0.57 * dim : dim}
    />
  </svg>
);

const LinkStatus = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const disconnected = frame >= 3.5 * fps;
  const dim = interpolate(frame, [2.5 * fps, 3.5 * fps], [1, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      className="archive-pair link-layout"
      data-state={disconnected ? "disconnected" : "connected"}
    >
      <section className="archive-panel link-card">
        <h2>
          <ActorTag actor="pla">PLA</ActorTag>
          <span>本地观察</span>
        </h2>
        <div className="link-image crt-square">
          <LinkDiagram dim={dim} localObservation />
        </div>
        <p className="link-state">
          <span className="state-lamp" />
          {disconnected ? "仍有零星报告" : "汇入共同态势"}
        </p>
      </section>
      <section className="archive-panel link-card">
        <h2>
          <ActorTag actor="nato">NATO</ActorTag>
          <span>共享态势</span>
        </h2>
        <div className="link-image crt-square">
          <LinkDiagram dim={dim} localObservation={false} />
        </div>
        <p className="link-state">
          <span className="state-lamp" />
          {disconnected ? "通信中断" : "跨单元共享"}
        </p>
      </section>
    </div>
  );
};

const Blackout = () => (
  <div className="archive-scene blackout-scene" data-shot="blackout">
    <SceneHeading context="小说概念示意" title="共享的黑暗战场" />
    <LinkStatus />
  </div>
);

export const VisualSample = () => {
  const { fps } = useVideoConfig();
  return (
    <VideoSurface>
      <Track name="画面">
        <Sequence name="片头" durationInFrames={6 * fps}>
          <Opening />
        </Sequence>
        <Sequence name="两版联盟" from={6 * fps} durationInFrames={12 * fps}>
          <Editions />
        </Sequence>
        <Sequence name="库房对话" from={18 * fps} durationInFrames={12 * fps}>
          <Warehouse />
        </Sequence>
        <Sequence name="共享黑暗" from={30 * fps} durationInFrames={10 * fps}>
          <Blackout />
        </Sequence>
      </Track>
    </VideoSurface>
  );
};
