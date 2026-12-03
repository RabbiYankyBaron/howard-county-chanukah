/**
 * Small static Chabad-style menorah glyph — STRAIGHT diagonal arms radiating from a single
 * node, shamash as the central stem extended up (matching the hero chanukiah). For use in
 * place of the 🕎 emoji. Color follows `currentColor` (set via a text-* class). 24×24.
 */
export default function MenorahIcon({ className }: { className?: string }) {
  const CX = 12;
  const ROW = 8.5; // branch candle row
  const SP = 2.0;
  const NODE = 15; // convergence node
  const BASE = 20.5;
  const SHAMASH = ROW - 1.4; // shamash in the row (grounded), set apart by a larger flame

  const branchXs = [CX - 4 * SP, CX - 3 * SP, CX - 2 * SP, CX - 1 * SP, CX + 1 * SP, CX + 2 * SP, CX + 3 * SP, CX + 4 * SP];

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* straight diagonal arms from a single node */}
      {branchXs.map((x) => (
        <path key={x} d={`M ${CX} ${NODE} L ${x} ${ROW}`} />
      ))}
      {/* central stem: shamash cup down through the node to the base */}
      <path d={`M ${CX} ${SHAMASH} L ${CX} ${BASE}`} strokeWidth="1.6" />
      <path d={`M ${CX - 3.4} ${BASE} L ${CX + 3.4} ${BASE}`} strokeWidth="1.6" />
      {/* flames / candle tips */}
      <g fill="currentColor" stroke="none">
        {branchXs.map((x) => (
          <circle key={x} cx={x} cy={ROW - 1.4} r="0.95" />
        ))}
        <circle cx={CX} cy={SHAMASH - 1.4} r="1.05" />
      </g>
    </svg>
  );
}
