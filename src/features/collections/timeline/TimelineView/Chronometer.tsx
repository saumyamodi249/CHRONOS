import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";
import { formatTimelineYear } from "../../../../utils/collectionsTimeline";

export default function Chronometer() {
  const t = usePersonalTimeline();
  const selected = t.selectedEntry;

  if (!selected) return null;

  const total = t.entries.length;

  return (
    <svg viewBox="-22 -14 424 408" className="h-auto w-full max-w-[400px] select-none">
      {/* Concentric orbit rings */}
      <circle
        cx={190}
        cy={190}
        r={140}
        fill="none"
        stroke="rgba(200,169,110,0.22)"
        strokeWidth={1}
        strokeDasharray="3 4"
      />
      <circle cx={190} cy={190} r={108} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={1} />

      {/* Nodes & radial spokes */}
      {t.entries.map((entry, i) => {
        const angle = -Math.PI / 2 + (i / total) * Math.PI * 2;
        const r = i % 2 === 0 ? 140 : 108;
        const x = 190 + Math.cos(angle) * r;
        const y = 190 + Math.sin(angle) * r;
        const active = entry.key === selected.key;
        const lr = r + 18;
        const lx = 190 + Math.cos(angle) * lr;
        const ly = 190 + Math.sin(angle) * lr;

        return (
          <g
            key={entry.key}
            role="button"
            tabIndex={0}
            aria-label={`${entry.title} (${formatTimelineYear(entry.year)})`}
            onClick={() => t.selectEntry(entry.key)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                t.selectEntry(entry.key);
              }
            }}
            className="cursor-pointer outline-none"
          >
            <title>{`${formatTimelineYear(entry.year)} — ${entry.title}`}</title>
            <line
              x1={190}
              y1={190}
              x2={x}
              y2={y}
              stroke={active ? "rgba(216,185,121,0.55)" : "rgba(255,255,255,0.06)"}
              strokeWidth={active ? 1.5 : 1}
            />
            <circle cx={x} cy={y} r={15} fill="transparent" />
            {active && <circle cx={x} cy={y} r={11} fill="rgba(200,169,110,0.2)" />}

            {active ? (
              <circle cx={x} cy={y} r={6.5} fill="#D8B979" />
            ) : (
              <circle
                cx={x}
                cy={y}
                r={4.5}
                fill="#08080A"
                stroke="#C8A96E"
                strokeWidth={1.5}
                strokeDasharray="2 2"
              />
            )}

            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="central"
              fill={active ? "#D8B979" : "rgba(255,255,255,0.62)"}
              fontSize={active ? 10 : 8.5}
              fontWeight={active ? 600 : 400}
              className="pointer-events-none select-none tabular-nums"
            >
              {formatTimelineYear(entry.year)}
            </text>
          </g>
        );
      })}

      {/* Center Medallion */}
      <circle
        cx={190}
        cy={190}
        r={42}
        fill="rgba(200,169,110,0.13)"
        stroke="rgba(200,169,110,0.45)"
        strokeWidth={1.25}
      />
      <text
        x={190}
        y={184}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#D8B979"
        fontSize={14}
        fontFamily="serif"
        fontWeight={600}
      >
        {formatTimelineYear(selected.year)}
      </text>
      <text
        x={190}
        y={202}
        textAnchor="middle"
        dominantBaseline="central"
        fill="rgba(255,255,255,0.55)"
        fontSize={7}
        letterSpacing="1.6"
      >
        CHRONOMETER
      </text>
    </svg>
  );
}
