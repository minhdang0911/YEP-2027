const SPARKLE_MOTES = [
  { x: "14%", y: "28%", delay: "0s", dur: "2.6s", size: 4 },
  { x: "86%", y: "26%", delay: "0.5s", dur: "2.9s", size: 5 },
  { x: "8%", y: "56%", delay: "1.1s", dur: "2.4s", size: 4 },
  { x: "92%", y: "54%", delay: "0.3s", dur: "3.1s", size: 4 },
  { x: "20%", y: "84%", delay: "0.8s", dur: "2.7s", size: 5 },
  { x: "82%", y: "82%", delay: "1.4s", dur: "2.5s", size: 4 },
  { x: "50%", y: "6%", delay: "0.2s", dur: "2.8s", size: 5 },
  { x: "50%", y: "94%", delay: "1.0s", dur: "2.6s", size: 4 },
  { x: "28%", y: "10%", delay: "1.6s", dur: "3.0s", size: 3.5 },
  { x: "72%", y: "12%", delay: "0.7s", dur: "2.5s", size: 3.5 },
];

export default function TableHaloOverlay({ table }) {
  return (
    <div className={`table-fx-layer table-${table.toLowerCase()}`} aria-hidden="true">
      <div className="table-halo-beacon">
        <div className="halo-top-wash" />
        <div className="halo-outer-aura" />
        <div className="halo-comet-ring" />
        <div className="halo-ring" />
        <div className="halo-ring delay" />

        {SPARKLE_MOTES.map((m, idx) => (
          <span
            key={idx}
            className="halo-mote"
            style={{
              left: m.x,
              top: m.y,
              width: m.size,
              height: m.size,
              animationDelay: m.delay,
              animationDuration: m.dur,
            }}
          />
        ))}
      </div>
    </div>
  );
}
