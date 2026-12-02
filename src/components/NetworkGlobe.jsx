const GLOBE_NODES = [
  // Upper arc
  { id: "n1", x: 168, y: 74, r: 2.5, o: 0.55 },
  { id: "n2", x: 250, y: 48, r: 2.8, o: 0.65, hub: true },
  { id: "n3", x: 334, y: 76, r: 2.5, o: 0.55 },
  { id: "n4", x: 112, y: 118, r: 3.2, o: 0.7, hub: true },
  { id: "n5", x: 204, y: 98, r: 2.2, o: 0.45 },
  { id: "n6", x: 298, y: 100, r: 2.2, o: 0.45 },
  { id: "n7", x: 390, y: 120, r: 3.2, o: 0.7, hub: true },
  // Left hemisphere mesh
  { id: "n8", x: 64, y: 186, r: 3.0, o: 0.65 },
  { id: "n9", x: 118, y: 182, r: 2.6, o: 0.55 },
  { id: "n10", x: 52, y: 262, r: 2.6, o: 0.55 },
  { id: "n11", x: 102, y: 248, r: 3.8, o: 0.78, hub: true },
  { id: "n12", x: 152, y: 232, r: 2.4, o: 0.5 },
  { id: "n13", x: 74, y: 332, r: 2.5, o: 0.55 },
  { id: "n14", x: 128, y: 318, r: 3.0, o: 0.65, hub: true },
  { id: "n15", x: 114, y: 388, r: 2.4, o: 0.45 },
  // Right hemisphere mesh
  { id: "n16", x: 436, y: 188, r: 3.0, o: 0.65 },
  { id: "n17", x: 382, y: 182, r: 2.6, o: 0.55 },
  { id: "n18", x: 448, y: 262, r: 2.6, o: 0.55 },
  { id: "n19", x: 398, y: 248, r: 3.8, o: 0.78, hub: true },
  { id: "n20", x: 348, y: 234, r: 2.4, o: 0.5 },
  { id: "n21", x: 426, y: 332, r: 2.5, o: 0.55 },
  { id: "n22", x: 372, y: 318, r: 3.0, o: 0.65, hub: true },
  { id: "n23", x: 386, y: 388, r: 2.4, o: 0.45 },
  // Lower arc (completes full 360deg sphere for smooth rotation)
  { id: "n24", x: 172, y: 424, r: 2.5, o: 0.5 },
  { id: "n25", x: 250, y: 446, r: 2.8, o: 0.55, hub: true },
  { id: "n26", x: 328, y: 424, r: 2.5, o: 0.5 },
  { id: "n27", x: 210, y: 398, r: 2.2, o: 0.45 },
  { id: "n28", x: 292, y: 398, r: 2.2, o: 0.45 },
  // Outer ambient orbital dots
  { id: "o1", x: 94, y: 104, r: 3.0, o: 0.65 },
  { id: "o2", x: 420, y: 146, r: 2.6, o: 0.55 },
  { id: "o3", x: 38, y: 310, r: 2.4, o: 0.45 },
  { id: "o4", x: 462, y: 218, r: 2.4, o: 0.45 },
  { id: "o5", x: 112, y: 416, r: 2.4, o: 0.45 },
];

const NODE_MAP = Object.fromEntries(GLOBE_NODES.map((node) => [node.id, node]));

const GLOBE_EDGES = [
  // Upper arch connections
  ["n1", "n2"],
  ["n2", "n3"],
  ["n1", "n4"],
  ["n1", "n5"],
  ["n2", "n5"],
  ["n2", "n6"],
  ["n3", "n6"],
  ["n3", "n7"],
  ["n4", "n5"],
  ["n5", "n6"],
  ["n6", "n7"],
  // Left triangulated network
  ["n4", "n8"],
  ["n4", "n9"],
  ["n5", "n9"],
  ["n8", "n9"],
  ["n8", "n10"],
  ["n8", "n11"],
  ["n9", "n11"],
  ["n9", "n12"],
  ["n10", "n11"],
  ["n11", "n12"],
  ["n10", "n13"],
  ["n11", "n13"],
  ["n11", "n14"],
  ["n12", "n14"],
  ["n13", "n14"],
  ["n13", "n15"],
  ["n14", "n15"],
  // Right triangulated network
  ["n7", "n16"],
  ["n7", "n17"],
  ["n6", "n17"],
  ["n16", "n17"],
  ["n16", "n18"],
  ["n16", "n19"],
  ["n17", "n19"],
  ["n17", "n20"],
  ["n18", "n19"],
  ["n19", "n20"],
  ["n18", "n21"],
  ["n19", "n21"],
  ["n19", "n22"],
  ["n20", "n22"],
  ["n21", "n22"],
  ["n21", "n23"],
  ["n22", "n23"],
  // Lower arch connections
  ["n15", "n24"],
  ["n14", "n27"],
  ["n15", "n27"],
  ["n24", "n27"],
  ["n24", "n25"],
  ["n27", "n25"],
  ["n27", "n28"],
  ["n25", "n28"],
  ["n25", "n26"],
  ["n28", "n26"],
  ["n28", "n22"],
  ["n28", "n23"],
  ["n26", "n23"],
];

const SIGNAL_ROUTES = [
  {
    id: "route-top",
    path: "M 112 118 L 168 74 L 250 48 L 334 76 L 390 120",
    dur: "5.2s",
    begin: "0s",
  },
  {
    id: "route-left",
    path: "M 114 388 L 128 318 L 102 248 L 118 182 L 112 118",
    dur: "4.8s",
    begin: "0.7s",
  },
  {
    id: "route-right",
    path: "M 390 120 L 382 182 L 398 248 L 372 318 L 386 388",
    dur: "5.0s",
    begin: "1.4s",
  },
  {
    id: "route-outer-left",
    path: "M 64 186 L 52 262 L 74 332 L 128 318 L 152 232",
    dur: "4.6s",
    begin: "2.1s",
  },
  {
    id: "route-outer-right",
    path: "M 436 188 L 448 262 L 426 332 L 372 318 L 348 234",
    dur: "4.7s",
    begin: "0.3s",
  },
  {
    id: "route-bottom",
    path: "M 114 388 L 172 424 L 250 446 L 328 424 L 386 388",
    dur: "5.1s",
    begin: "1.0s",
  },
];

export function NetworkGlobe({ prefersReducedMotion, showOuterOrbit = true }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <radialGradient id="hero-globe-fill" cx="46%" cy="42%" r="54%">
            <stop offset="0%" stopColor="#F8F3EB" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E8D8C3" stopOpacity="0.48" />
            <stop offset="88%" stopColor="#D8BFA4" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#C49A72" stopOpacity="0.22" />
          </radialGradient>
          <clipPath id="hero-globe-clip">
            <circle cx="250" cy="250" r="210" />
          </clipPath>
        </defs>

        {/* Outer Tilted Orbital Ellipse + Moving Orbital Signal */}
        {showOuterOrbit && (
          <g transform="rotate(-17 250 250)">
            <ellipse
              cx="250"
              cy="250"
              rx="246"
              ry="86"
              stroke="#C49A72"
              strokeOpacity="0.34"
              strokeWidth="1"
            />
            {!prefersReducedMotion && (
              <>
                <ellipse
                  cx="250"
                  cy="250"
                  rx="246"
                  ry="86"
                  stroke="#8C5E46"
                  strokeOpacity="0.42"
                  strokeWidth="1.2"
                  className="globe-lat-flow"
                />
                <circle r="3" fill="#8C5E46" fillOpacity="0.75">
                  <animateMotion
                    dur="14s"
                    repeatCount="indefinite"
                    path="M 4 250 A 246 86 0 1 0 496 250 A 246 86 0 1 0 4 250 Z"
                  />
                </circle>
              </>
            )}
          </g>
        )}

        {/* Soft Translucent Beige Sphere */}
        <circle
          cx="250"
          cy="250"
          r="210"
          fill="url(#hero-globe-fill)"
          stroke="#C49A72"
          strokeOpacity="0.32"
          strokeWidth="1"
        />

        {/* Rotating 3D Latitude & Longitude Meridians clipped inside Sphere */}
        <g clipPath="url(#hero-globe-clip)" stroke="#A97856" strokeOpacity="0.22" strokeWidth="0.85">
          <g transform="rotate(-8 250 250)">
            {/* Latitude parallels */}
            <ellipse
              cx="250"
              cy="250"
              rx="210"
              ry="64"
              className={prefersReducedMotion ? "" : "globe-lat-flow"}
            />
            <ellipse cx="250" cy="250" rx="210" ry="138" />
            <line x1="40" y1="250" x2="460" y2="250" />
            <line x1="250" y1="40" x2="250" y2="460" />

            {/* 3D Spinning Longitude Meridians */}
            <ellipse cx="250" cy="250" rx="84" ry="210">
              {!prefersReducedMotion && (
                <animate
                  attributeName="rx"
                  values="210;154;84;20;84;154;210"
                  dur="16s"
                  repeatCount="indefinite"
                />
              )}
            </ellipse>
            <ellipse cx="250" cy="250" rx="154" ry="210">
              {!prefersReducedMotion && (
                <animate
                  attributeName="rx"
                  values="84;20;84;154;210;154;84"
                  dur="16s"
                  repeatCount="indefinite"
                />
              )}
            </ellipse>
            <ellipse cx="250" cy="250" rx="36" ry="210" strokeOpacity="0.16">
              {!prefersReducedMotion && (
                <animate
                  attributeName="rx"
                  values="154;210;154;84;20;84;154"
                  dur="16s"
                  repeatCount="indefinite"
                />
              )}
            </ellipse>
          </g>
        </g>

        {/* Continuously Rotating 360deg Network Mesh & Nodes */}
        <g
          clipPath="url(#hero-globe-clip)"
          className={prefersReducedMotion ? "" : "globe-network-rotate"}
        >
          {/* Base Triangulated Network Connection Chords */}
          <g stroke="#A97856" strokeOpacity="0.2" strokeWidth="0.8">
            {GLOBE_EDGES.map(([fromId, toId]) => {
              const from = NODE_MAP[fromId];
              const to = NODE_MAP[toId];
              if (!from || !to) return null;
              return (
                <line
                  key={`base-${fromId}-${toId}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                />
              );
            })}
          </g>

          {/* Animated Flowing Signals Along Every Edge */}
          {!prefersReducedMotion && (
            <g stroke="#8C5E46" strokeOpacity="0.52" strokeWidth="1.05" strokeLinecap="round">
              {GLOBE_EDGES.map(([fromId, toId], idx) => {
                const from = NODE_MAP[fromId];
                const to = NODE_MAP[toId];
                if (!from || !to) return null;
                const isReverse = idx % 2 === 1;
                return (
                  <line
                    key={`flow-${fromId}-${toId}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    className={isReverse ? "globe-edge-flow-reverse" : "globe-edge-flow"}
                    style={{ animationDelay: `${-(idx * 0.37).toFixed(2)}s` }}
                  />
                );
              })}
            </g>
          )}

          {/* Moving Network Data Packets Gliding Across Connected Paths */}
          {!prefersReducedMotion && (
            <g>
              {SIGNAL_ROUTES.map((route) => (
                <circle
                  key={route.id}
                  r="2.4"
                  fill="#8C5E46"
                  fillOpacity="0.8"
                >
                  <animateMotion
                    dur={route.dur}
                    begin={route.begin}
                    repeatCount="indefinite"
                    path={route.path}
                  />
                </circle>
              ))}
            </g>
          )}

          {/* Connected Inner Network Nodes + Expanding Hub Ripples */}
          <g>
            {GLOBE_NODES.filter((node) => !node.id.startsWith("o")).map((node, idx) => (
              <g key={node.id}>
                {node.hub && !prefersReducedMotion && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.r * 1.4}
                    stroke="#C49A72"
                    strokeWidth="0.9"
                    fill="none"
                    className="globe-svg-halo"
                    style={{ animationDelay: `${(idx % 5) * 0.7}s` }}
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill="#C49A72"
                  fillOpacity={node.o}
                  className={prefersReducedMotion ? "" : "globe-svg-node"}
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { animationDelay: `${(idx % 7) * 0.45}s` }
                  }
                />
              </g>
            ))}
          </g>
        </g>

        {/* Slowly Counter-Rotating Outer Orbital Ambient Nodes */}
        {showOuterOrbit && (
          <g className={prefersReducedMotion ? "" : "globe-orbit-rotate"}>
            {GLOBE_NODES.filter((node) => node.id.startsWith("o")).map((node, idx) => (
              <circle
                key={node.id}
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill="#C49A72"
                fillOpacity={node.o}
                className={prefersReducedMotion ? "" : "globe-svg-node"}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { animationDelay: `${idx * 0.55}s` }
                }
              />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
