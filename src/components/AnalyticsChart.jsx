import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AnalyticsChart = ({ data, title, color = 'var(--tustar-accent)' }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  
  const width = 400;
  const height = 120;
  const padding = 20;
  const chartHeight = height - padding * 2;
  const chartWidth = width - padding * 2;
  
  const maxVal = Math.max(...data.map(d => d.expected), 100);
  
  const points = data.map((d, i) => ({
    x: padding + (i * (chartWidth / (data.length - 1))),
    y: height - padding - (d.expected / maxVal) * chartHeight
  }));

  const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

  return (
    <div className="glass-panel" style={{ padding: '16px', position: 'relative' }}>
      <h4 style={{ fontSize: '0.7rem', color: 'var(--tustar-text-muted)', marginBottom: '12px', letterSpacing: '0.05em' }}>{title.toUpperCase()}</h4>
      
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
        {/* Grid Lines */}
        {[0, 0.5, 1].map(v => (
          <line 
            key={v} 
            x1={padding} y1={height - padding - v * chartHeight} 
            x2={width - padding} y2={height - padding - v * chartHeight} 
            stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" 
          />
        ))}

        {/* Main Path */}
        <motion.path 
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5 }}
          d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" 
        />

        {/* Area Fill */}
        <path d={`${pathD} L ${width - padding},${height - padding} L ${padding},${height - padding} Z`} fill={color} fillOpacity="0.05" />

        {/* Interaction Points */}
        {points.map((p, i) => (
          <g key={i} onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)}>
            <circle cx={p.x} cy={p.y} r="4" fill={color} opacity={hoveredIdx === i ? 1 : 0} />
            {hoveredIdx === i && (
                <g>
                   <rect x={p.x - 20} y={p.y - 30} width="40" height="20" rx="4" fill="var(--tustar-bg)" stroke="var(--tustar-panel-border)" />
                   <text x={p.x} y={p.y - 16} fontSize="10" fill="white" textAnchor="middle" fontWeight="bold">
                      {Math.round(data[i].expected)}%
                   </text>
                </g>
            )}
            {/* Invisible larger hit area for easier hover */}
            <rect x={p.x - 10} y={0} width="20" height={height} fill="transparent" style={{ cursor: 'pointer' }} />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default AnalyticsChart;
