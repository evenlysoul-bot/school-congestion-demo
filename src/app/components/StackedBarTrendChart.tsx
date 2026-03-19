import React, { useState } from 'react';
import { monthlyHistory } from '../data/mockData';

const COLORS = {
  standard: '#2196f3',
  excellent: '#00c853',
  trend: '#00e6c8',
};

export function StackedBarTrendChart() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const data = monthlyHistory;
  const maxVal = Math.max(...data.map(d => d.complianceCount)) * 1.15;

  const chartW = 380;
  const chartH = 170;
  const padL = 40;
  const padR = 10;
  const padT = 24;
  const padB = 28;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const barCount = data.length;
  const barGroupW = plotW / barCount;
  const barW = Math.min(30, barGroupW * 0.55);

  // Y axis ticks
  const yTicks = [0, 200, 400, 600, 800];
  const yMax = 800;

  const getY = (val: number) => padT + plotH - (val / yMax) * plotH;
  const getX = (idx: number) => padL + barGroupW * idx + barGroupW / 2;

  // Trend line points
  const trendPoints = data.map((d, i) => `${getX(i)},${getY(d.complianceCount)}`).join(' ');

  return (
    <div style={{ position: 'relative', width: chartW, height: chartH + 10 }}>
      <svg width={chartW} height={chartH} style={{ overflow: 'visible' }}>
        {/* Grid lines */}
        {yTicks.map(tick => (
          <g key={tick}>
            <line
              x1={padL} y1={getY(tick)} x2={chartW - padR} y2={getY(tick)}
              stroke="rgba(0,180,255,0.1)" strokeDasharray="3 3"
            />
            <text x={padL - 6} y={getY(tick) + 3} fill="#4a8cb8" fontSize={9} textAnchor="end">
              {tick}
            </text>
          </g>
        ))}

        {/* Bars */}
        {data.map((d, i) => {
          const cx = getX(i);
          const x = cx - barW / 2;

          const totalH = (d.complianceCount / yMax) * plotH;
          const stdH = (d.standardCount / yMax) * plotH;
          const excH = (d.excellentCount / yMax) * plotH;

          const barBottom = padT + plotH;

          return (
            <g
              key={d.month}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Standard (bottom) */}
              <rect
                x={x} y={barBottom - stdH} width={barW} height={stdH}
                fill={COLORS.standard} opacity={0.85}
              />
              {/* Excellent (top) */}
              <rect
                x={x} y={barBottom - stdH - excH} width={barW} height={excH}
                fill={COLORS.excellent} opacity={0.85}
                rx={3} ry={3}
              />
              {/* Cover the bottom radius of the top rect */}
              <rect
                x={x} y={barBottom - stdH - excH + excH * 0.4} width={barW} height={excH * 0.6 + 1}
                fill={COLORS.excellent} opacity={0.85}
              />

              {/* Total label on top */}
              <text
                x={cx} y={barBottom - totalH - 5}
                fill="#a0d8ff" fontSize={9} fontWeight={600} textAnchor="middle"
              >
                {d.complianceCount}
              </text>

              {/* X axis label */}
              <text x={cx} y={barBottom + 14} fill="#4a8cb8" fontSize={9} textAnchor="middle">
                {d.month.split('-')[1]}月
              </text>

              {/* Hover highlight */}
              {hoverIdx === i && (
                <rect
                  x={x - 2} y={barBottom - totalH - 2} width={barW + 4} height={totalH + 4}
                  fill="none" stroke="rgba(0,212,255,0.5)" strokeWidth={1} rx={3}
                />
              )}
            </g>
          );
        })}

        {/* Trend line */}
        <polyline
          points={trendPoints}
          fill="none"
          stroke={COLORS.trend}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: 'drop-shadow(0 0 4px rgba(0,230,200,0.5))' }}
        />
        {/* Trend dots */}
        {data.map((d, i) => (
          <circle
            key={`dot-${i}`}
            cx={getX(i)} cy={getY(d.complianceCount)}
            r={3} fill={COLORS.trend}
            style={{ filter: 'drop-shadow(0 0 3px rgba(0,230,200,0.6))' }}
          />
        ))}
      </svg>

      {/* Tooltip */}
      {hoverIdx !== null && (
        <div style={{
          position: 'absolute',
          left: getX(hoverIdx) + 20,
          top: getY(data[hoverIdx].complianceCount) - 20,
          background: 'rgba(5,15,40,0.95)',
          border: '1px solid rgba(0,180,255,0.3)',
          borderRadius: '8px',
          padding: '8px 12px',
          fontSize: '11px',
          pointerEvents: 'none',
          zIndex: 10,
          whiteSpace: 'nowrap',
        }}>
          <div style={{ color: '#a0d8ff', marginBottom: 4 }}>{data[hoverIdx].month}</div>
          <div style={{ color: COLORS.standard }}>达标：{data[hoverIdx].standardCount}</div>
          <div style={{ color: COLORS.excellent }}>优秀：{data[hoverIdx].excellentCount}</div>
          <div style={{ color: COLORS.trend, marginTop: 2 }}>总计：{data[hoverIdx].complianceCount}</div>
        </div>
      )}
    </div>
  );
}
