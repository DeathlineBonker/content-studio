import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {Audio} from "@remotion/media";
import {
  Camera,
  FileAudio,
  Folder,
  Monitor,
  Play,
  Scissors,
  Sparkles,
  Wrench,
} from "lucide-react";

export const ONE_RECORDING_FRAMES = 900;

// Cue boundaries mechanically derived from 03_cues/cues.json (30 fps).
// Caption sentences and boundaries are exact spoken text from
// 02_transcript/captions.json, grouped only at sentence boundaries.
const CAPTIONS: [number, number, string][] = [
  [2, 84, "One recording should not become one video."],
  [84, 134, "It should become a system."],
  [134, 251, "Start with a clear voice, a screen recording, or raw footage."],
  [251, 353, "Add motion graphics where the idea needs emphasis."],
  [
    353,
    536,
    "Then turn one weekly episode into a long-form video and a set of focused shorts.",
  ],
  [536, 673, "The repository holds the recipe, the tools, and every production step,"],
  [673, 793, "so the team can repeat the process without starting from zero."],
];

const STAGES = ["01_voice", "02_transcript", "03_cues", "04_scene", "05_render"];
const CLAMP = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const EASE = {...CLAMP, easing: Easing.bezier(0.16, 1, 0.3, 1)};
const SPRING = {...CLAMP, easing: Easing.spring({damping: 18, stiffness: 130, mass: 0.8})};
const SOFT_SPRING = {
  ...CLAMP,
  easing: Easing.spring({damping: 24, stiffness: 95, mass: 0.9}),
};

const seg = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], EASE);
const springSeg = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], SPRING);
const softSeg = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], SOFT_SPRING);
const mix = (value: number, from: number, to: number) => from + (to - from) * value;
const waveHeight = (index: number) =>
  22 + 74 * Math.abs(Math.sin(index * 1.37) * 0.62 + Math.sin(index * 0.43) * 0.38);

const Caption: React.FC<{frame: number}> = ({frame}) => {
  const caption = CAPTIONS.find(([from, to]) => frame >= from && frame < to);
  if (!caption) return null;
  const enter = seg(frame, caption[0], caption[0] + 9);
  const exit = 1 - seg(frame, caption[1] - 7, caption[1]);
  return (
    <div
      style={{
        position: "absolute",
        left: 210,
        right: 210,
        bottom: 54,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(enter, exit),
        translate: `0px ${mix(enter, 18, 0)}px`,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1420,
          padding: "17px 34px 19px",
          borderRadius: 999,
          background: "rgba(3, 8, 20, 0.72)",
          border: "1px solid rgba(190, 214, 255, 0.22)",
          boxShadow: "0 18px 55px rgba(0,0,0,0.45)",
          backdropFilter: "blur(14px)",
          textAlign: "center",
          fontSize: 41,
          lineHeight: 1.22,
          fontWeight: 680,
          letterSpacing: -0.4,
          color: "#ffffff",
          textShadow: "0 3px 18px rgba(0,0,0,0.8)",
        }}
      >
        {caption[2]}
      </div>
    </div>
  );
};

const Background: React.FC<{frame: number}> = ({frame}) => {
  const drift = Math.sin(frame / 95) * 26;
  const horizon = interpolate(
    frame,
    [0, 134, 251, 364, 536, 692, 900],
    [0.42, 0.5, 0.46, 0.54, 0.48, 0.44, 0.47],
    EASE,
  );
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 28%, #20365f 0%, #101d36 38%, #060b17 78%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 920,
          height: 920,
          left: 500 + drift,
          top: -430,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(91,140,255,0.34) 0%, rgba(91,140,255,0.08) 48%, transparent 72%)",
          filter: "blur(8px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          right: -260 - drift * 0.6,
          bottom: -390,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,177,92,0.22) 0%, rgba(255,177,92,0.05) 50%, transparent 72%)",
          filter: "blur(10px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -260,
          right: -260,
          top: mix(horizon, 560, 690),
          height: 620,
          backgroundImage:
            "linear-gradient(rgba(125,165,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(125,165,255,0.13) 1px, transparent 1px)",
          backgroundSize: "92px 58px",
          backgroundPosition: `${-frame * 0.22}px ${frame * 0.1}px`,
          transform: "perspective(760px) rotateX(62deg)",
          transformOrigin: "50% 0%",
          maskImage: "linear-gradient(to bottom, transparent, black 18%, black 72%, transparent)",
          opacity: 0.72,
        }}
      />
      {Array.from({length: 42}).map((_, index) => {
        const x = (index * 173) % 1920;
        const y = 70 + ((index * 97) % 720);
        const twinkle = 0.24 + 0.5 * Math.abs(Math.sin(frame / 28 + index * 1.7));
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: x + Math.sin(frame / 70 + index) * 8,
              top: y + Math.cos(frame / 83 + index * 0.7) * 6,
              width: index % 5 === 0 ? 5 : 3,
              height: index % 5 === 0 ? 5 : 3,
              borderRadius: "50%",
              background: index % 4 === 0 ? "#ffd18a" : "#bcd4ff",
              opacity: twinkle,
              boxShadow: "0 0 16px rgba(150,190,255,0.75)",
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, transparent 42%, rgba(0,0,0,0.42) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const RecordingFile: React.FC<{
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
  glow?: number;
}> = ({x, y, scale, rotate, opacity, glow = 0}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 218,
      height: 272,
      marginLeft: -109,
      marginTop: -136,
      opacity,
      scale: String(scale),
      rotate: `${rotate}deg`,
      zIndex: 18,
      filter: `drop-shadow(0 30px 42px rgba(0,0,0,0.48)) drop-shadow(0 0 ${26 + glow * 46}px rgba(91,140,255,${0.18 + glow * 0.42}))`,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 30,
        background:
          "linear-gradient(145deg, #ffffff 0%, #e9f1ff 58%, #c9dcff 100%)",
        clipPath:
          "polygon(0 0, 72% 0, 100% 22%, 100% 100%, 0 100%)",
        border: "1px solid rgba(255,255,255,0.9)",
      }}
    />
    <div
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: 62,
        height: 62,
        background: "linear-gradient(135deg, #b9d1ff, #7ea8f5)",
        clipPath: "polygon(0 0, 100% 100%, 0 100%)",
        borderBottomLeftRadius: 18,
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        color: "#14264a",
      }}
    >
      <div
        style={{
          width: 104,
          height: 104,
          borderRadius: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #2d63d8, #67a0ff)",
          color: "white",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45), 0 18px 34px rgba(45,99,216,0.35)",
        }}
      >
        <FileAudio size={62} strokeWidth={1.8} />
      </div>
      <div style={{fontSize: 29, fontWeight: 850, letterSpacing: -0.5}}>voice.mp3</div>
      <div style={{display: "flex", alignItems: "center", gap: 5, height: 34}}>
        {[18, 30, 22, 34, 25, 31, 17].map((height, index) => (
          <div
            key={index}
            style={{
              width: 6,
              height,
              borderRadius: 99,
              background: "#5b8cff",
              opacity: 0.55 + index * 0.055,
            }}
          />
        ))}
      </div>
    </div>
  </div>
);

const Waveform: React.FC<{
  frame: number;
  x: number;
  y: number;
  width: number;
  opacity: number;
  reveal: number;
  emphasis: number;
  compact?: number;
}> = ({frame, x, y, width, opacity, reveal, emphasis, compact = 0}) => {
  const bars = 58;
  const playhead = interpolate(frame, [134, 793], [0, 1], CLAMP);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height: mix(compact, 176, 92),
        marginTop: mix(compact, -88, -46),
        opacity,
        zIndex: 12,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -28,
          right: -28,
          top: "50%",
          height: 2,
          background:
            "linear-gradient(90deg, transparent, rgba(139,178,255,0.55), rgba(255,209,138,0.75), rgba(139,178,255,0.55), transparent)",
          boxShadow: "0 0 24px rgba(91,140,255,0.55)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {Array.from({length: bars}).map((_, index) => {
          const localReveal = seg(reveal * bars, index - 2, index + 2);
          const distance = Math.abs(index / (bars - 1) - playhead);
          const live = Math.max(0, 1 - distance * 13);
          const highlighted = index >= 24 && index <= 35;
          const height =
            waveHeight(index) *
            mix(compact, 1, 0.58) *
            (0.72 + localReveal * 0.28) *
            (1 + live * 0.22 + (highlighted ? emphasis * 0.34 : 0));
          return (
            <div
              key={index}
              style={{
                width: mix(compact, 10, 7),
                height,
                borderRadius: 99,
                opacity: localReveal * (highlighted ? 1 : 1 - emphasis * 0.48),
                background: highlighted
                  ? "linear-gradient(to top, #ff9f43, #ffd166)"
                  : live > 0.35
                    ? "linear-gradient(to top, #3f7dff, #9fc2ff)"
                    : "linear-gradient(to top, #315da9, #6f9cf2)",
                boxShadow: highlighted
                  ? `0 0 ${18 + emphasis * 28}px rgba(255,190,80,${0.35 + emphasis * 0.45})`
                  : "0 0 12px rgba(91,140,255,0.28)",
                scale: `1 ${0.82 + 0.18 * Math.sin(frame / 7 + index * 0.8)}`,
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: `${playhead * 100}%`,
          top: -18,
          width: 4,
          height: mix(compact, 212, 128),
          borderRadius: 99,
          background: "linear-gradient(to bottom, transparent, #ffffff, #ffd166, transparent)",
          boxShadow: "0 0 24px rgba(255,209,102,0.9)",
          opacity: seg(frame, 140, 165) * (1 - seg(frame, 760, 800)),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -9,
            top: -4,
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: "#ffd166",
            border: "4px solid #fff3cf",
            boxShadow: "0 0 28px rgba(255,190,80,0.9)",
          }}
        />
      </div>
    </div>
  );
};

const SourceFrame: React.FC<{
  frame: number;
  kind: "screen" | "camera";
  x: number;
  y: number;
  enter: number;
  dim: number;
  stack: number;
}> = ({frame, kind, x, y, enter, dim, stack}) => {
  const isScreen = kind === "screen";
  const stackX = mix(stack, x, 960);
  const stackY = mix(stack, y, 448);
  const float = Math.sin(frame / 34 + (isScreen ? 0 : 2.2)) * 7 * (1 - stack);
  return (
    <div
      style={{
        position: "absolute",
        left: stackX,
        top: stackY + float,
        width: 430,
        height: 258,
        marginLeft: -215,
        marginTop: -129,
        opacity: enter * (1 - dim * 0.58) * (1 - seg(stack, 0.72, 1)),
        scale: String(mix(enter, 0.72, 1) * mix(stack, 1, 0.58)),
        rotate: `${mix(enter, isScreen ? -7 : 7, isScreen ? -2.2 : 2.2) * (1 - stack)}deg`,
        zIndex: isScreen ? 10 : 11,
        filter: `drop-shadow(0 34px 44px rgba(0,0,0,0.48)) saturate(${1 - dim * 0.45})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 30,
          overflow: "hidden",
          border: `2px solid ${isScreen ? "rgba(130,175,255,0.72)" : "rgba(255,184,107,0.72)"}`,
          background: isScreen
            ? "linear-gradient(145deg, #142a52, #0a1730 68%)"
            : "linear-gradient(160deg, #3a2a4d 0%, #17365d 52%, #0b1b33 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.24), inset 0 -34px 60px rgba(0,0,0,0.28)",
        }}
      >
        {isScreen ? (
          <>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: 46,
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "0 22px",
                background: "rgba(255,255,255,0.08)",
                borderBottom: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              {["#ff6b6b", "#ffd166", "#51d88a"].map((color) => (
                <div key={color} style={{width: 13, height: 13, borderRadius: "50%", background: color}} />
              ))}
              <div style={{marginLeft: 18, width: 190, height: 12, borderRadius: 99, background: "rgba(210,228,255,0.32)"}} />
            </div>
            <div style={{position: "absolute", left: 34, top: 82, width: 112, bottom: 34, borderRadius: 18, background: "rgba(91,140,255,0.18)"}}>
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  style={{
                    position: "absolute",
                    left: 18,
                    right: 18 - index * 8,
                    top: 22 + index * 34,
                    height: 11,
                    borderRadius: 99,
                    background: index === 1 ? "#8fb2ff" : "rgba(190,214,255,0.36)",
                  }}
                />
              ))}
            </div>
            <div style={{position: "absolute", left: 178, right: 34, top: 82, height: 104, borderRadius: 20, background: "linear-gradient(135deg, rgba(91,140,255,0.5), rgba(255,209,102,0.28))"}}>
              <Monitor
                size={58}
                color="#eaf2ff"
                style={{position: "absolute", left: "50%", top: "50%", translate: "-50% -50%"}}
              />
            </div>
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                style={{
                  position: "absolute",
                  left: 178,
                  top: 205 + index * 20,
                  width: 210 - index * 42,
                  height: 10,
                  borderRadius: 99,
                  background: "rgba(210,228,255,0.38)",
                }}
              />
            ))}
            <div
              style={{
                position: "absolute",
                left: 250 + Math.sin(frame / 18) * 42,
                top: 142 + Math.cos(frame / 22) * 18,
                width: 0,
                height: 0,
                borderLeft: "13px solid white",
                borderTop: "7px solid transparent",
                borderBottom: "7px solid transparent",
                rotate: "38deg",
                filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))",
              }}
            />
          </>
        ) : (
          <>
            <div
              style={{
                position: "absolute",
                width: 112,
                height: 112,
                right: 54,
                top: 38,
                borderRadius: "50%",
                background: "radial-gradient(circle, #fff0bd, #ffb86b 58%, rgba(255,184,107,0) 72%)",
                boxShadow: "0 0 64px rgba(255,184,107,0.62)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: -30,
                bottom: -34,
                width: 330,
                height: 220,
                background: "linear-gradient(145deg, #315da9, #13294f)",
                clipPath: "polygon(0 100%, 48% 18%, 78% 58%, 100% 100%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: -42,
                bottom: -28,
                width: 330,
                height: 190,
                background: "linear-gradient(145deg, #5b8cff, #1d3d73)",
                clipPath: "polygon(0 100%, 38% 42%, 68% 8%, 100% 100%)",
                opacity: 0.92,
              }}
            />
            <Camera
              size={62}
              color="#ffffff"
              style={{
                position: "absolute",
                left: 34,
                top: 32,
                filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.45))",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 34,
                right: 34,
                bottom: 26,
                height: 8,
                borderRadius: 99,
                background: "rgba(255,255,255,0.28)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${18 + ((frame * 0.7) % 72)}%`,
                  height: "100%",
                  borderRadius: 99,
                  background: "#ffd166",
                }}
              />
            </div>
          </>
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(115deg, rgba(255,255,255,0.2), transparent 34%, transparent 68%, rgba(255,255,255,0.08))",
          }}
        />
      </div>
    </div>
  );
};

const StageRack: React.FC<{frame: number; opacity: number; y?: number; scale?: number}> = ({
  frame,
  opacity,
  y = 706,
  scale = 1,
}) => (
  <div
    style={{
      position: "absolute",
      left: 960,
      top: y,
      width: 1320,
      height: 132,
      marginLeft: -660,
      marginTop: -66,
      opacity,
      scale: String(scale),
      zIndex: 8,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 24,
        right: 24,
        top: 58,
        height: 5,
        borderRadius: 99,
        background:
          "linear-gradient(90deg, #5b8cff, #7dd3fc, #ffd166, #ff9f7a, #a78bfa)",
        boxShadow: "0 0 28px rgba(91,140,255,0.45)",
        opacity: 0.78,
      }}
    />
    {STAGES.map((stage, index) => {
      const enter = springSeg(frame, 82 + index * 9, 112 + index * 9);
      const active =
        index === 0
          ? seg(frame, 104, 126)
          : seg(frame, 560 + index * 24, 584 + index * 24) *
            (1 - seg(frame, 660 + index * 8, 690 + index * 8));
      return (
        <div
          key={stage}
          style={{
            position: "absolute",
            left: index * 270,
            top: mix(enter, 58, 0),
            width: 240,
            height: 116,
            borderRadius: 26,
            opacity: enter,
            scale: String(mix(enter, 0.78, 1)),
            background:
              index === 0
                ? "linear-gradient(150deg, rgba(64,116,235,0.96), rgba(24,55,120,0.96))"
                : "linear-gradient(150deg, rgba(31,50,88,0.92), rgba(13,25,48,0.94))",
            border: `2px solid rgba(${index === 0 ? "150,190,255" : "105,140,205"},${0.55 + active * 0.4})`,
            boxShadow: `0 24px 44px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.22), 0 0 ${active * 42}px rgba(255,209,102,${active * 0.55})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#e7efff",
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: -0.4,
          }}
        >
          {stage}
        </div>
      );
    })}
  </div>
);

const EmphasisDiagram: React.FC<{frame: number; amount: number}> = ({frame, amount}) => {
  const draw = seg(frame, 268, 326);
  const pulse = 1 + Math.sin(frame / 9) * 0.018;
  return (
    <div
      style={{
        position: "absolute",
        left: 960,
        top: 500,
        width: 560,
        height: 430,
        marginLeft: -280,
        marginTop: -215,
        opacity: amount,
        scale: String(mix(amount, 0.72, pulse)),
        zIndex: 16,
        pointerEvents: "none",
      }}
    >
      <svg width="560" height="430" viewBox="0 0 560 430" style={{overflow: "visible"}}>
        <defs>
          <linearGradient id="emphasisStroke" x1="0" x2="1">
            <stop offset="0%" stopColor="#ffd166" />
            <stop offset="100%" stopColor="#ff8a5c" />
          </linearGradient>
        </defs>
        <rect
          x="58"
          y="92"
          width="444"
          height="246"
          rx="58"
          fill="rgba(255,209,102,0.045)"
          stroke="url(#emphasisStroke)"
          strokeWidth="7"
          strokeDasharray="1380"
          strokeDashoffset={1380 * (1 - draw)}
          style={{filter: "drop-shadow(0 0 22px rgba(255,190,80,0.65))"}}
        />
        <path
          d="M280 92 C280 42, 342 34, 402 54"
          fill="none"
          stroke="#ffd166"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="190"
          strokeDashoffset={190 * (1 - seg(frame, 292, 338))}
          style={{filter: "drop-shadow(0 0 16px rgba(255,190,80,0.8))"}}
        />
        <path
          d="M402 54 l-34 2 l18 29 z"
          fill="#ffd166"
          opacity={seg(frame, 326, 344)}
        />
        {[
          [92, 338],
          [280, 372],
          [468, 338],
        ].map(([cx, cy], index) => (
          <g key={index} opacity={seg(frame, 300 + index * 13, 330 + index * 13)}>
            <line
              x1="280"
              y1="338"
              x2={cx}
              y2={cy}
              stroke="rgba(255,209,102,0.72)"
              strokeWidth="4"
              strokeDasharray="8 10"
            />
            <circle cx={cx} cy={cy} r={index === 1 ? 24 : 18} fill="#ffd166" />
            <circle cx={cx} cy={cy} r={index === 1 ? 10 : 7} fill="#17213a" />
          </g>
        ))}
      </svg>
      <div
        style={{
          position: "absolute",
          left: 218,
          top: -34,
          width: 124,
          height: 124,
          borderRadius: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #ffe29a, #ffb84d)",
          color: "#17213a",
          boxShadow: "0 28px 54px rgba(0,0,0,0.42), 0 0 54px rgba(255,190,80,0.5)",
          rotate: `${Math.sin(frame / 16) * 4}deg`,
        }}
      >
        <Sparkles size={64} strokeWidth={1.9} />
      </div>
    </div>
  );
};

const EpisodeOutputs: React.FC<{frame: number}> = ({frame}) => {
  const form = softSeg(frame, 364, 438);
  const stretch = softSeg(frame, 408, 486);
  const intoRepo = softSeg(frame, 536, 606);
  const outroReturn = softSeg(frame, 786, 842);
  const visibility = form * (1 - intoRepo * 0.94) + outroReturn * 0.04;
  const centerX = mix(intoRepo, mix(stretch, 960, 790), 690);
  const centerY = mix(intoRepo, 458, 382);
  const width = mix(stretch, 620, 1080) * mix(intoRepo, 1, 0.58);
  const height = mix(form, 330, 438) * mix(intoRepo, 1, 0.58);
  const chapterXs = [0.24, 0.5, 0.76];

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: centerX,
          top: centerY + Math.sin(frame / 42) * 5 * (1 - intoRepo),
          width,
          height,
          marginLeft: -width / 2,
          marginTop: -height / 2,
          opacity: visibility,
          scale: String(mix(form, 0.72, 1)),
          rotate: `${mix(form, -2.5, 0)}deg`,
          zIndex: 14,
          filter: "drop-shadow(0 42px 58px rgba(0,0,0,0.52))",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 38,
            overflow: "hidden",
            border: "2px solid rgba(150,190,255,0.68)",
            background:
              "linear-gradient(135deg, #244b8f 0%, #13294f 48%, #2b2454 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -70px 110px rgba(0,0,0,0.34)",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 620,
              height: 620,
              right: -210,
              top: -330,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255,209,102,0.5), rgba(255,209,102,0) 68%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: -80,
              bottom: 54,
              width: 560,
              height: 330,
              background: "linear-gradient(145deg, rgba(91,140,255,0.72), rgba(25,55,120,0.9))",
              clipPath: "polygon(0 100%, 42% 20%, 68% 58%, 100% 100%)",
              opacity: 0.82,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -70,
              bottom: 54,
              width: 520,
              height: 238,
              background: "linear-gradient(145deg, rgba(167,139,250,0.58), rgba(43,36,84,0.92))",
              clipPath: "polygon(0 100%, 34% 48%, 66% 12%, 100% 100%)",
              opacity: 0.78,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "43%",
              width: 132,
              height: 132,
              marginLeft: -66,
              marginTop: -66,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,0.94)",
              color: "#17325f",
              boxShadow: "0 26px 58px rgba(0,0,0,0.42), 0 0 54px rgba(255,255,255,0.28)",
              scale: String(1 + Math.sin(frame / 18) * 0.025),
            }}
          >
            <Play size={66} fill="#17325f" style={{marginLeft: 8}} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              bottom: 48,
              height: 74,
              borderRadius: 22,
              background: "rgba(4,12,28,0.58)",
              border: "1px solid rgba(190,214,255,0.22)",
              backdropFilter: "blur(10px)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 24,
                right: 24,
                top: 35,
                height: 8,
                borderRadius: 99,
                background: "rgba(190,214,255,0.28)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 24,
                top: 35,
                width: `${mix(stretch, 8, 72)}%`,
                height: 8,
                borderRadius: 99,
                background: "linear-gradient(90deg, #5b8cff, #ffd166)",
                boxShadow: "0 0 22px rgba(255,209,102,0.65)",
              }}
            />
            {chapterXs.map((x, index) => (
              <div
                key={x}
                style={{
                  position: "absolute",
                  left: `calc(${x * 100}% - 3px)`,
                  top: 14,
                  width: 6,
                  height: 46,
                  borderRadius: 99,
                  background: "#ffd166",
                  opacity: seg(frame, 438 + index * 12, 462 + index * 12),
                  boxShadow: "0 0 18px rgba(255,209,102,0.85)",
                }}
              />
            ))}
            <div
              style={{
                position: "absolute",
                left: `${mix(stretch, 12, 76)}%`,
                top: 17,
                width: 24,
                height: 24,
                marginLeft: -12,
                borderRadius: "50%",
                background: "#ffffff",
                border: "5px solid #ffd166",
                boxShadow: "0 0 24px rgba(255,209,102,0.9)",
              }}
            />
          </div>
          {chapterXs.map((x, index) => {
            const blade = seg(frame, 452 + index * 17, 492 + index * 17);
            return (
              <div
                key={x}
                style={{
                  position: "absolute",
                  left: `${x * 100}%`,
                  top: mix(blade, -90, 0),
                  width: 5,
                  height: "100%",
                  background:
                    "linear-gradient(to bottom, transparent, #ffffff, #ffd166, transparent)",
                  boxShadow: "0 0 28px rgba(255,209,102,0.95)",
                  opacity: blade * (1 - seg(frame, 512 + index * 8, 536 + index * 8)),
                }}
              />
            );
          })}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(112deg, rgba(255,255,255,0.2), transparent 30%, transparent 70%, rgba(255,255,255,0.08))",
            }}
          />
        </div>
      </div>

      {chapterXs.map((chapterX, index) => {
        const localSlice = seg(frame, 448 + index * 14, 518 + index * 14);
        const startX = centerX - width / 2 + width * chapterX;
        const endX = 1392 + index * 154;
        const repoX = 1010 + index * 92;
        const x =
          mix(localSlice, startX, endX) * (1 - intoRepo) +
          repoX * intoRepo;
        const y =
          mix(localSlice, centerY + 96, 458) * (1 - intoRepo) +
          382 * intoRepo +
          Math.sin(frame / 30 + index * 1.8) * 7 * localSlice * (1 - intoRepo);
        const shortWidth = mix(localSlice, 54, 126) * mix(intoRepo, 1, 0.58);
        const shortHeight = mix(localSlice, 150, 382) * mix(intoRepo, 1, 0.58);
        return (
          <div
            key={chapterX}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: shortWidth,
              height: shortHeight,
              marginLeft: -shortWidth / 2,
              marginTop: -shortHeight / 2,
              opacity: visibility * seg(frame, 440 + index * 14, 468 + index * 14),
              rotate: `${mix(localSlice, 0, index === 1 ? 0 : index === 0 ? -3 : 3)}deg`,
              zIndex: 15,
              filter: "drop-shadow(0 34px 42px rgba(0,0,0,0.5))",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 30,
                overflow: "hidden",
                border: "2px solid rgba(255,225,165,0.82)",
                background:
                  index === 0
                    ? "linear-gradient(165deg, #ffb84d, #ff7a59 58%, #7c3aed)"
                    : index === 1
                      ? "linear-gradient(165deg, #67e8f9, #3b82f6 58%, #1e3a8a)"
                      : "linear-gradient(165deg, #c4b5fd, #8b5cf6 58%, #312e81)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.42), inset 0 -58px 80px rgba(0,0,0,0.28)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: 190,
                  height: 190,
                  right: -84,
                  top: -72,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.28)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: -28,
                  bottom: 48,
                  width: 190,
                  height: 170,
                  background: "rgba(10,25,55,0.42)",
                  clipPath: "polygon(0 100%, 46% 18%, 76% 58%, 100% 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "42%",
                  width: 66,
                  height: 66,
                  marginLeft: -33,
                  marginTop: -33,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255,255,255,0.94)",
                  color: "#17213a",
                  boxShadow: "0 18px 36px rgba(0,0,0,0.36)",
                  opacity: localSlice,
                  scale: String(mix(localSlice, 0.55, 1)),
                }}
              >
                <Play size={34} fill="#17213a" style={{marginLeft: 4}} />
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 18,
                  right: 18,
                  bottom: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: localSlice,
                }}
              >
                {[20, 34, 26, 42, 30, 22].map((height, barIndex) => (
                  <div
                    key={barIndex}
                    style={{
                      width: 6,
                      height: height * (0.82 + 0.18 * Math.sin(frame / 8 + barIndex + index)),
                      borderRadius: 99,
                      background: "rgba(255,255,255,0.92)",
                    }}
                  />
                ))}
              </div>
              <Scissors
                size={34}
                color="rgba(255,255,255,0.92)"
                style={{
                  position: "absolute",
                  left: 18,
                  top: 18,
                  opacity: localSlice,
                  rotate: `${mix(localSlice, -28, 0)}deg`,
                  filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.4))",
                }}
              />
            </div>
          </div>
        );
      })}
    </>
  );
};

const Repository: React.FC<{frame: number}> = ({frame}) => {
  const enter = softSeg(frame, 526, 590);
  const open = softSeg(frame, 552, 622);
  const duplicate = softSeg(frame, 692, 768);
  const x = mix(enter, 960, 700) - duplicate * 36;
  const y = mix(enter, 560, 506);
  const packetProgress = seg(frame, 588, 686);
  const packetX = mix(packetProgress, -430, 430);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 1120,
        height: 610,
        marginLeft: -560,
        marginTop: -305,
        opacity: enter,
        scale: String(mix(enter, 0.78, 0.94)),
        zIndex: 9,
        filter: "drop-shadow(0 48px 64px rgba(0,0,0,0.55))",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 36,
          right: 36,
          top: 76,
          height: 470,
          borderRadius: 42,
          background: "linear-gradient(155deg, #24477f, #102544 72%)",
          border: "2px solid rgba(150,190,255,0.55)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.28)",
          transform: `perspective(1100px) rotateX(${mix(open, 7, 0)}deg)`,
          transformOrigin: "50% 100%",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 36,
          top: 34,
          width: 430,
          height: 96,
          borderRadius: "34px 48px 0 0",
          background: "linear-gradient(150deg, #f7c65c, #e99a35)",
          border: "2px solid rgba(255,235,190,0.8)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.55)",
          transform: `perspective(900px) rotateX(${mix(open, 0, -18)}deg)`,
          transformOrigin: "50% 100%",
        }}
      >
        <Folder
          size={58}
          color="#5b3a08"
          style={{position: "absolute", left: 34, top: 20}}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 92,
          top: mix(open, 210, 118),
          width: 560,
          height: 214,
          borderRadius: 28,
          background: "linear-gradient(150deg, #ffffff, #dceaff)",
          boxShadow: "0 30px 54px rgba(0,0,0,0.38)",
          rotate: `${mix(open, 2.5, -1.6)}deg`,
          opacity: open,
          overflow: "hidden",
        }}
      >
        <div style={{position: "absolute", left: 42, top: 38, right: 42}}>
          {[0.88, 0.68, 0.78, 0.52].map((width, index) => (
            <div
              key={index}
              style={{
                height: 15,
                width: `${width * 100}%`,
                borderRadius: 99,
                background: index === 0 ? "#5b8cff" : "#a9c3ea",
                marginBottom: 24,
                opacity: seg(frame, 590 + index * 12, 622 + index * 12),
                scale: `${seg(frame, 590 + index * 12, 626 + index * 12)} 1`,
                transformOrigin: "0 50%",
              }}
            />
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            right: 34,
            bottom: 30,
            width: 74,
            height: 74,
            borderRadius: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(145deg, #ffd166, #ff9f43)",
            color: "#4a2c05",
            boxShadow: "0 18px 34px rgba(255,159,67,0.38)",
            rotate: `${Math.sin(frame / 20) * 5}deg`,
          }}
        >
          <Wrench size={40} />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 62,
          top: mix(open, 246, 158),
          width: 300,
          height: 190,
          opacity: open,
          rotate: `${mix(open, -4, 2)}deg`,
        }}
      >
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              left: index * 78,
              top: index * 34,
              width: 150,
              height: 118,
              borderRadius: 24,
              background:
                index === 0
                  ? "linear-gradient(145deg, #67e8f9, #2563eb)"
                  : index === 1
                    ? "linear-gradient(145deg, #ffd166, #ff8a5c)"
                    : "linear-gradient(145deg, #c4b5fd, #7c3aed)",
              border: "2px solid rgba(255,255,255,0.55)",
              boxShadow: "0 24px 42px rgba(0,0,0,0.38)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
            }}
          >
            {index === 1 ? <Play size={48} fill="white" /> : <Sparkles size={48} />}
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          bottom: 58,
          height: 154,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          zIndex: 8,
        }}
      >
        {STAGES.map((stage, index) => {
          const folderEnter = springSeg(frame, 558 + index * 14, 606 + index * 14);
          const packetNear = Math.max(
            0,
            1 - Math.abs(packetProgress * 4 - index) * 1.25,
          );
          return (
            <div
              key={stage}
              style={{
                position: "relative",
                width: 176,
                height: 142,
                opacity: folderEnter,
                translate: `0px ${mix(folderEnter, 54, 0) - packetNear * 16}px`,
                scale: String(mix(folderEnter, 0.76, 1) + packetNear * 0.045),
                filter: `drop-shadow(0 22px 30px rgba(0,0,0,0.42)) drop-shadow(0 0 ${packetNear * 34}px rgba(255,209,102,${packetNear * 0.72}))`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 18,
                  width: 82,
                  height: 38,
                  borderRadius: "18px 24px 0 0",
                  background: "linear-gradient(150deg, #ffe29a, #f2b84b)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 42,
                  bottom: 0,
                  borderRadius: 24,
                  background:
                    "linear-gradient(155deg, #ffd166 0%, #f2a93b 58%, #d9822b 100%)",
                  border: "2px solid rgba(255,240,205,0.78)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.55)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#4a2c05",
                  fontSize: 22,
                  fontWeight: 850,
                  letterSpacing: -0.4,
                  textAlign: "center",
                  padding: "0 8px",
                  boxSizing: "border-box",
                }}
              >
                {stage}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: `calc(50% + ${packetX}px)`,
          bottom: 224 + Math.sin(packetProgress * Math.PI * 5) * 12,
          width: 34,
          height: 34,
          marginLeft: -17,
          borderRadius: "50%",
          background: "#ffffff",
          border: "7px solid #ffd166",
          boxShadow: "0 0 38px rgba(255,209,102,0.95)",
          opacity: seg(frame, 584, 606) * (1 - seg(frame, 678, 700)),
          zIndex: 5,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 36,
          right: 36,
          bottom: 0,
          height: 300,
          borderRadius: "34px 34px 42px 42px",
          background:
            "linear-gradient(165deg, rgba(247,198,92,0.96), rgba(222,145,43,0.97) 68%, rgba(190,105,28,0.98))",
          border: "2px solid rgba(255,240,205,0.78)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.58), inset 0 -44px 70px rgba(120,58,0,0.24)",
          transform: `perspective(1100px) rotateX(${mix(open, 0, 24)}deg)`,
          transformOrigin: "50% 100%",
          opacity: 0.18 + open * 0.14,
          zIndex: 6,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

const TemplateDuplicate: React.FC<{frame: number}> = ({frame}) => {
  const duplicate = softSeg(frame, 692, 776);
  const drop = springSeg(frame, 724, 792);
  const x = mix(duplicate, 1030, 1518);
  const y = mix(duplicate, 506, 486);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: 430,
          height: 540,
          marginLeft: -215,
          marginTop: -270,
          opacity: duplicate,
          scale: String(mix(duplicate, 0.72, 1)),
          rotate: `${mix(duplicate, -4, 0)}deg`,
          zIndex: 10,
          filter: "drop-shadow(0 42px 54px rgba(0,0,0,0.5))",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 42,
            border: "3px dashed rgba(160,197,255,0.82)",
            background:
              "linear-gradient(155deg, rgba(31,58,108,0.82), rgba(10,24,50,0.9))",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -54px 80px rgba(0,0,0,0.3)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 34,
              top: 30,
              width: 170,
              height: 64,
              borderRadius: "24px 34px 0 0",
              background: "rgba(255,209,102,0.82)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 38,
              right: 38,
              top: 126,
              height: 150,
              borderRadius: 28,
              border: "2px dashed rgba(190,214,255,0.48)",
              background: "rgba(255,255,255,0.045)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 118,
                height: 118,
                borderRadius: "50%",
                border: "2px solid rgba(190,214,255,0.34)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(220,235,255,0.72)",
              }}
            >
              <FileAudio size={58} />
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 38,
              right: 38,
              bottom: 42,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            {STAGES.map((stage, index) => {
              const enter = springSeg(frame, 716 + index * 10, 758 + index * 10);
              return (
                <div
                  key={stage}
                  style={{
                    width: 62,
                    height: 92,
                    opacity: enter,
                    translate: `0px ${mix(enter, 38, 0)}px`,
                    scale: String(mix(enter, 0.7, 1)),
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 8,
                      width: 34,
                      height: 22,
                      borderRadius: "10px 14px 0 0",
                      background: "rgba(255,209,102,0.72)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: 24,
                      bottom: 0,
                      borderRadius: 16,
                      background: "linear-gradient(155deg, rgba(255,209,102,0.82), rgba(217,130,43,0.82))",
                      border: "1px solid rgba(255,240,205,0.66)",
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(112deg, rgba(255,255,255,0.16), transparent 34%, transparent 72%, rgba(255,255,255,0.07))",
            }}
          />
        </div>
      </div>
      <RecordingFile
        x={1518}
        y={mix(drop, 178, 486) + Math.sin(frame / 28) * 4 * drop}
        scale={mix(drop, 0.72, 0.52)}
        rotate={mix(drop, -8, 0)}
        opacity={seg(frame, 718, 742)}
        glow={drop}
      />
    </>
  );
};

export const OneRecordingOneSystemScene: React.FC = () => {
  const frame = useCurrentFrame();

  const cameraScale = interpolate(
    frame,
    [0, 84, 134, 251, 320, 364, 536, 692, 793, 900],
    [1.07, 1.02, 0.97, 1.03, 1.13, 0.99, 0.96, 0.93, 0.94, 0.95],
    EASE,
  );
  const cameraX = interpolate(
    frame,
    [0, 134, 251, 320, 364, 536, 692, 900],
    [0, -18, 0, -54, 0, 24, -18, -10],
    EASE,
  );
  const cameraY = interpolate(
    frame,
    [0, 134, 251, 320, 364, 536, 692, 900],
    [18, 0, -8, -34, 0, 12, 4, 0],
    EASE,
  );

  const attemptVideo = seg(frame, 38, 72) * (1 - seg(frame, 72, 104));
  const intoSystem = springSeg(frame, 84, 132);
  const openRecording = softSeg(frame, 134, 196);
  const emphasis = seg(frame, 251, 292) * (1 - seg(frame, 338, 372));
  const stack = softSeg(frame, 364, 438);
  const rackOpacity =
    seg(frame, 78, 104) * (1 - seg(frame, 348, 398)) +
    0;
  const waveformOpacity =
    openRecording * (1 - seg(frame, 386, 446)) +
    seg(frame, 806, 856) * 0.12;
  const waveformCompact = seg(frame, 364, 438) * (1 - seg(frame, 800, 850));

  const fileX = mix(intoSystem, 960, 405);
  const fileY = mix(intoSystem, 448, 612) + Math.sin(frame / 30) * 7 * (1 - intoSystem);
  const fileScale =
    mix(seg(frame, 0, 34), 0.72, 1.08) *
    mix(intoSystem, 1, 0.58) *
    mix(openRecording, 1, 0.78) *
    mix(stack, 1, 0.42);
  const fileOpacity = 1 - seg(frame, 402, 448);
  const fileRotate =
    mix(intoSystem, -4 + Math.sin(frame / 36) * 2, 0) +
    mix(stack, 0, 9);

  return (
    <AbsoluteFill
      style={{
        fontFamily: "system-ui, 'Segoe UI', Arial, sans-serif",
        overflow: "hidden",
        background: "#060b17",
      }}
    >
      <Audio src={staticFile("videos/2026-12-23-one-recording-one-system/voice.mp3")} />
      <Background frame={frame} />

      <AbsoluteFill
        style={{
          scale: String(cameraScale),
          translate: `${cameraX}px ${cameraY}px`,
          transformOrigin: "50% 46%",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 960,
            top: 760,
            width: 1420,
            height: 190,
            marginLeft: -710,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(91,140,255,0.28), rgba(91,140,255,0.05) 58%, transparent 74%)",
            filter: "blur(18px)",
            opacity: 0.8,
          }}
        />

        <StageRack frame={frame} opacity={rackOpacity} />

        <div
          style={{
            position: "absolute",
            left: 960,
            top: 448,
            width: mix(attemptVideo, 300, 760),
            height: mix(attemptVideo, 360, 438),
            marginLeft: -mix(attemptVideo, 300, 760) / 2,
            marginTop: -mix(attemptVideo, 360, 438) / 2,
            borderRadius: 38,
            border: "3px dashed rgba(190,214,255,0.62)",
            background: "rgba(91,140,255,0.055)",
            opacity: attemptVideo,
            scale: String(mix(attemptVideo, 0.9, 1)),
            zIndex: 5,
            boxShadow: "inset 0 0 80px rgba(91,140,255,0.08)",
          }}
        >
          <Play
            size={92}
            color="rgba(220,235,255,0.5)"
            fill="rgba(220,235,255,0.18)"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              translate: "-50% -50%",
              opacity: attemptVideo,
            }}
          />
        </div>

        <SourceFrame
          frame={frame}
          kind="screen"
          x={mix(seg(frame, 176, 232), 300, 650)}
          y={mix(seg(frame, 176, 232), 190, 318)}
          enter={springSeg(frame, 176, 232)}
          dim={emphasis}
          stack={stack}
        />
        <SourceFrame
          frame={frame}
          kind="camera"
          x={mix(seg(frame, 196, 246), 1620, 1270)}
          y={mix(seg(frame, 196, 246), 190, 318)}
          enter={springSeg(frame, 196, 246)}
          dim={emphasis}
          stack={stack}
        />

        <Waveform
          frame={frame}
          x={mix(openRecording, 650, 560)}
          y={mix(stack, 548, 458)}
          width={mix(openRecording, 620, 1040) * mix(stack, 1, 0.72)}
          opacity={waveformOpacity}
          reveal={seg(frame, 140, 224)}
          emphasis={emphasis}
          compact={waveformCompact}
        />

        <EmphasisDiagram frame={frame} amount={emphasis} />

        <EpisodeOutputs frame={frame} />
        <Repository frame={frame} />
        <TemplateDuplicate frame={frame} />

        <RecordingFile
          x={mix(stack, fileX, 960)}
          y={mix(stack, fileY, 448)}
          scale={fileScale}
          rotate={fileRotate}
          opacity={fileOpacity}
          glow={seg(frame, 96, 132) * (1 - openRecording) + emphasis * 0.35}
        />

        <div
          style={{
            position: "absolute",
            left: mix(intoSystem, 960, 405),
            top: mix(intoSystem, 650, 706),
            width: mix(intoSystem, 280, 500),
            height: 54,
            marginLeft: -mix(intoSystem, 280, 500) / 2,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(0,0,0,0.52), transparent 70%)",
            filter: "blur(10px)",
            opacity: fileOpacity * 0.82,
            zIndex: 4,
          }}
        />
      </AbsoluteFill>

      <Caption frame={frame} />
    </AbsoluteFill>
  );
};
