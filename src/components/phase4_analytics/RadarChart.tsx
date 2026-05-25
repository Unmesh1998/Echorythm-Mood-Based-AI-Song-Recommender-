import React from "react";

interface RadarChartProps {
  data: {
    energetic: number;
    happy: number;
    calm: number;
    melancholic: number;
    romantic: number;
  };
}

export default function RadarChart({ data }: RadarChartProps) {
  // Config dimensions
  const size = 180;
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.4; // max radius

  const keys = [
    { key: "energetic", label: "Energetic" },
    { key: "happy", label: "Happy" },
    { key: "calm", label: "Calm" },
    { key: "melancholic", label: "Melancholic" },
    { key: "romantic", label: "Romantic" },
  ];

  // Helper to convert key values to coords
  const getCoordinates = (index: number, valPercent: number) => {
    const value = valPercent / 100;
    const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
    const x = cx + r * value * Math.cos(angle);
    const y = cy + r * value * Math.sin(angle);
    return { x, y };
  };

  // Helper to get grid coordinates for lines
  const getGridCoordinates = (index: number, level: number) => {
    const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
    const x = cx + r * level * Math.cos(angle);
    const y = cy + r * level * Math.sin(angle);
    return { x, y };
  };

  // Build grid paths (5 rings)
  const gridLevels = [0.25, 0.5, 0.75, 1.0];
  const gridPolygons = gridLevels.map((level) => {
    const points = keys.map((_, i) => {
      const { x, y } = getGridCoordinates(i, level);
      return `${x},${y}`;
    }).join(" ");
    return points;
  });

  // Build data polygon points
  const dataPoints = keys.map((item, i) => {
    const val = data[item.key as keyof typeof data] || 50;
    const { x, y } = getCoordinates(i, val);
    return `${x},${y}`;
  }).join(" ");

  // Position for external labels
  const getLabelPosition = (index: number) => {
    const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
    // Push the label slightly outside the max radius
    const xFactor = Math.cos(angle);
    const yFactor = Math.sin(angle);
    
    let xOffset = xFactor * (r + 18);
    let yOffset = yFactor * (r + 12);
    
    return { 
      x: cx + xOffset, 
      y: cy + yOffset,
      textAnchor: Math.abs(xFactor) < 0.1 ? "middle" : xFactor > 0 ? "start" : "end"
    };
  };

  return (
    <div className="flex flex-col items-center justify-center p-2 relative h-[210px] w-full" id="emotion-radar-surface">
      <svg width={size} height={size} className="overflow-visible select-none">
        {/* Draw polygonal grid rings */}
        {gridPolygons.map((points, idx) => (
          <polygon
            key={idx}
            points={points}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth="1"
          />
        ))}

        {/* Draw spoke axes from center */}
        {keys.map((_, i) => {
          const outer = getGridCoordinates(i, 1.0);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke="#f1f5f9"
              strokeWidth="1.2"
              strokeDasharray="2,2"
            />
          );
        })}

        {/* Draw semi-transparent emerald glowing data polygon */}
        <polygon
          points={dataPoints}
          fill="rgba(16, 185, 129, 0.12)"
          stroke="#10b981"
          strokeWidth="1.8"
          className="transition-all duration-700"
        />

        {/* Draw vertices dots with glowing outline */}
        {keys.map((item, i) => {
          const val = data[item.key as keyof typeof data] || 50;
          const { x, y } = getCoordinates(i, val);
          return (
            <g key={i} className="group cursor-help">
              <circle
                cx={x}
                cy={y}
                r="6"
                fill="rgba(16, 185, 129, 0.25)"
                className="transition-all duration-700 hover:scale-125"
              />
              <circle
                cx={x}
                cy={y}
                r="3.5"
                fill="#10b981"
                className="transition-all duration-700"
              />
              <title>{`${item.label}: ${val}%`}</title>
            </g>
          );
        })}

        {/* Draw labels with custom typography styles */}
        {keys.map((item, i) => {
          const { x, y, textAnchor } = getLabelPosition(i);
          return (
            <text
              key={i}
              x={x}
              y={y + 3}
              textAnchor={textAnchor}
              className="text-[10px] uppercase font-semibold font-sans fill-zinc-400 tracking-wider hover:fill-zinc-900 transition-colors duration-200"
            >
              {item.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
