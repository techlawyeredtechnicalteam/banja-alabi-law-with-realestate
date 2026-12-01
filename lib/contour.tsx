/** Concentric, wobbling rings that read as land contours. Deterministic, so server and client agree. */
export function Rings({
  seed,
  count,
  cx,
  cy,
  step,
  width = 1.2,
  draw = false,
}: {
  seed: number;
  count: number;
  cx: number;
  cy: number;
  step: number;
  width?: number;
  draw?: boolean;
}) {
  const rings = [];
  for (let i = 0; i < count; i++) {
    const r = 28 + i * step;
    const pts: string[] = [];
    for (let k = 0; k <= 72; k++) {
      const a = (k / 72) * Math.PI * 2;
      const rr =
        r *
        (1 +
          0.16 * Math.sin(3 * a + seed + i * 0.35) +
          0.09 * Math.sin(5 * a + seed * 1.7 - i * 0.2) +
          0.05 * Math.sin(8 * a + seed * 2.3));
      pts.push(`${(cx + rr * Math.cos(a) * 1.25).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
    }
    rings.push(
      <polyline
        key={i}
        points={pts.join(" ")}
        pathLength={1}
        className={draw ? "c-line" : undefined}
        style={draw ? { animationDelay: `${(i * 0.16).toFixed(2)}s` } : undefined}
        stroke="#d9bb7c"
        strokeOpacity={(0.65 - i * (0.5 / count)).toFixed(2)}
        strokeWidth={width}
        strokeLinejoin="round"
        fill="none"
      />,
    );
  }
  return <>{rings}</>;
}

export function HeroContour({ seed = 1.3, cx = 930, cy = 330 }: { seed?: number; cx?: number; cy?: number }) {
  return (
    <svg className="contour" viewBox="0 0 1200 640" preserveAspectRatio="xMaxYMid slice" fill="none" aria-hidden="true" role="presentation">
      <Rings seed={seed} count={15} cx={cx} cy={cy} step={34} draw />
    </svg>
  );
}
