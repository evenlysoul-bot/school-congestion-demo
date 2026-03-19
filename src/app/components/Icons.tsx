// 自定义扁平化科技感图标组件
import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

// 学校图标 - 科技感发光渐变
export function SchoolIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="schoolGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#0066ff" />
        </linearGradient>
        <filter id="schoolGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <path d="M16 3L3 12h4v14h18V12h4L16 3z" fill="url(#schoolGrad)" filter="url(#schoolGlow)" opacity="0.9" />
      <rect x="13" y="18" width="6" height="8" rx="1" fill="#0a1628" opacity="0.6" />
      <circle cx="16" cy="10" r="2.5" fill="#0a1628" opacity="0.4" />
    </svg>
  );
}

// 拥堵指数图标
export function CongestionIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="congGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff6b6b" />
          <stop offset="100%" stopColor="#ff3366" />
        </linearGradient>
        <filter id="congGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="16" cy="16" r="13" fill="none" stroke="url(#congGrad)" strokeWidth="2" filter="url(#congGlow)" />
      <path d="M16 6v10l7 4" fill="none" stroke="url(#congGrad)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="16" r="2" fill="url(#congGrad)" />
    </svg>
  );
}

// 达标图标
export function ComplianceIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="compGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00e676" />
          <stop offset="100%" stopColor="#00bfa5" />
        </linearGradient>
        <filter id="compGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="16" cy="16" r="13" fill="none" stroke="url(#compGrad)" strokeWidth="2" filter="url(#compGlow)" />
      <path d="M9 16l5 5 9-10" fill="none" stroke="url(#compGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// 区县图标
export function DistrictIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="distGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c4dff" />
          <stop offset="100%" stopColor="#448aff" />
        </linearGradient>
        <filter id="distGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect x="4" y="14" width="10" height="14" rx="1" fill="url(#distGrad)" filter="url(#distGlow)" opacity="0.9" />
      <rect x="18" y="8" width="10" height="20" rx="1" fill="url(#distGrad)" filter="url(#distGlow)" opacity="0.7" />
      <rect x="6" y="16" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
      <rect x="10" y="16" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
      <rect x="6" y="20" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
      <rect x="10" y="20" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
      <rect x="20" y="10" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
      <rect x="24" y="10" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
      <rect x="20" y="14" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
      <rect x="24" y="14" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
      <rect x="20" y="18" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
      <rect x="24" y="18" width="2" height="2" rx="0.5" fill="#0a1628" opacity="0.5" />
    </svg>
  );
}

// 趋势图标
export function TrendIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="trendGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#7c4dff" />
        </linearGradient>
        <filter id="trendGlow">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <polyline points="4,24 10,18 16,20 22,10 28,6" fill="none" stroke="url(#trendGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#trendGlow)" />
      <circle cx="28" cy="6" r="2.5" fill="url(#trendGrad)" />
    </svg>
  );
}

// 下降箭头图标
export function DeclineIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="decGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00e676" />
          <stop offset="100%" stopColor="#00bfa5" />
        </linearGradient>
        <filter id="decGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <path d="M16 4v20M8 18l8 8 8-8" fill="none" stroke="url(#decGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#decGlow)" />
    </svg>
  );
}

// 地图图标
export function MapIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="mapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#0066ff" />
        </linearGradient>
        <filter id="mapGlow">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <path d="M16 3C11 3 7 7 7 12c0 7 9 17 9 17s9-10 9-17c0-5-4-9-9-9z" fill="url(#mapGrad)" filter="url(#mapGlow)" opacity="0.9" />
      <circle cx="16" cy="12" r="3" fill="#0a1628" opacity="0.5" />
    </svg>
  );
}

// 数据监测图标
export function MonitorIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="monGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffd740" />
          <stop offset="100%" stopColor="#ff9100" />
        </linearGradient>
        <filter id="monGlow">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect x="3" y="4" width="26" height="20" rx="2" fill="none" stroke="url(#monGrad)" strokeWidth="2" filter="url(#monGlow)" />
      <polyline points="7,18 12,12 17,15 21,8 25,11" fill="none" stroke="url(#monGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="10" y1="28" x2="22" y2="28" stroke="url(#monGrad)" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="24" x2="16" y2="28" stroke="url(#monGrad)" strokeWidth="2" />
    </svg>
  );
}

// 排名图标
export function RankIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="rankGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#0066ff" />
          <stop offset="100%" stopColor="#00d4ff" />
        </linearGradient>
        <filter id="rankGlow">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect x="4" y="18" width="6" height="10" rx="1" fill="url(#rankGrad)" filter="url(#rankGlow)" opacity="0.7" />
      <rect x="13" y="8" width="6" height="20" rx="1" fill="url(#rankGrad)" filter="url(#rankGlow)" opacity="0.9" />
      <rect x="22" y="14" width="6" height="14" rx="1" fill="url(#rankGrad)" filter="url(#rankGlow)" opacity="0.8" />
      <text x="7" y="16" textAnchor="middle" fill="#00d4ff" style={{fontSize: '7px'}}>1</text>
      <text x="16" y="6" textAnchor="middle" fill="#00d4ff" style={{fontSize: '7px'}}>2</text>
      <text x="25" y="12" textAnchor="middle" fill="#00d4ff" style={{fontSize: '7px'}}>3</text>
    </svg>
  );
}

// 学校地图标记ICON - 带状态颜色
export function SchoolMarkerIcon({ status, size = 36 }: { status: 'excellent' | 'standard' | 'fail'; size?: number }) {
  const colors = {
    excellent: { start: '#69f0ae', end: '#00c853', glow: '#00e676' },
    standard: { start: '#64b5f6', end: '#1565c0', glow: '#2196f3' },
    fail: { start: '#ff8a80', end: '#d50000', glow: '#f44336' },
  };
  const c = colors[status];
  const gradId = `marker-${status}-${Math.random().toString(36).substr(2, 5)}`;

  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 36 47" style={{ filter: `drop-shadow(0 0 6px ${c.glow})` }}>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.start} />
          <stop offset="100%" stopColor={c.end} />
        </linearGradient>
      </defs>
      <path d="M18 0C8 0 0 8 0 18c0 14 18 29 18 29s18-15 18-29C36 8 28 0 18 0z" fill={`url(#${gradId})`} />
      <circle cx="18" cy="16" r="8" fill="rgba(10,22,40,0.4)" />
      <path d="M18 10l-6 5h2v5h8v-5h2l-6-5z" fill="rgba(255,255,255,0.9)" />
    </svg>
  );
}

// 柱状图模式图标
export function BarChartModeIcon({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <defs>
        <linearGradient id="barModeGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#0066ff" />
          <stop offset="100%" stopColor="#00d4ff" />
        </linearGradient>
      </defs>
      <rect x="3" y="12" width="4" height="9" rx="1" fill="url(#barModeGrad)" />
      <rect x="10" y="6" width="4" height="15" rx="1" fill="url(#barModeGrad)" />
      <rect x="17" y="9" width="4" height="12" rx="1" fill="url(#barModeGrad)" />
    </svg>
  );
}

// 撒点模式图标
export function ScatterModeIcon({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <defs>
        <linearGradient id="scatterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#7c4dff" />
        </linearGradient>
      </defs>
      <circle cx="6" cy="8" r="3" fill="url(#scatterGrad)" />
      <circle cx="16" cy="6" r="2.5" fill="url(#scatterGrad)" />
      <circle cx="12" cy="15" r="3.5" fill="url(#scatterGrad)" />
      <circle cx="19" cy="16" r="2" fill="url(#scatterGrad)" />
      <circle cx="7" cy="19" r="2" fill="url(#scatterGrad)" />
    </svg>
  );
}

// 警徽图标
export function PoliceIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id="policeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffd740" />
          <stop offset="100%" stopColor="#ff9100" />
        </linearGradient>
        <filter id="policeGlow">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <polygon points="16,2 19,11 28,11 21,17 23,27 16,21 9,27 11,17 4,11 13,11" fill="url(#policeGrad)" filter="url(#policeGlow)" opacity="0.9" />
      <circle cx="16" cy="14" r="4" fill="#0a1628" opacity="0.3" />
    </svg>
  );
}