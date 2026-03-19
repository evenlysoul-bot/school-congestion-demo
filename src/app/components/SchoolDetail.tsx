import React from 'react';
import { type SchoolData } from '../data/mockData';
import {
  ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceArea, Label
} from 'recharts';
import { GovernanceProgress } from './GovernanceProgress';

interface SchoolDetailProps {
  school: SchoolData;
  onClose: () => void;
}

// Custom tooltip
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(5,15,40,0.95)',
      border: '1px solid rgba(0,180,255,0.3)',
      borderRadius: '8px',
      padding: '8px 12px',
      fontSize: '11px',
    }}>
      <div style={{ color: '#a0d8ff', marginBottom: '4px' }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ color: p.color, lineHeight: '18px' }}>
          {p.name}：{p.value}
        </div>
      ))}
    </div>
  );
}

// 状态标签
function StatusBadge({ status }: { status: SchoolData['status'] }) {
  const cfg = {
    excellent: { label: '优秀', color: '#00e676', bg: 'rgba(0,230,118,0.12)', border: 'rgba(0,230,118,0.3)' },
    standard: { label: '达标', color: '#64b5f6', bg: 'rgba(100,181,246,0.12)', border: 'rgba(100,181,246,0.3)' },
    fail: { label: '未达标', color: '#ff5252', bg: 'rgba(255,82,82,0.12)', border: 'rgba(255,82,82,0.3)' },
  }[status];
  return (
    <span className="px-2 py-0.5 rounded" style={{ fontSize: '11px', fontWeight: 500, color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
      {cfg.label}
    </span>
  );
}

export function SchoolDetail({ school, onClose }: SchoolDetailProps) {
  const hours = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`);

  const chartData = hours.map((h, i) => ({
    time: h,
    schoolFlow: Math.max(0, school.hourlyData[i] || 0),
    summerFlow: Math.max(0, school.summerHourlyData[i] || 0),
    impact: Math.max(0, school.impactHourlyData[i] || 0),
    flowDiff: Math.max(0, (school.hourlyData[i] || 0) - (school.summerHourlyData[i] || 0)),
  }));

  const morningPeakStart = '07:00';
  const morningPeakEnd = '09:00';
  const afternoonPeakStart = '15:00';
  const afternoonPeakEnd = '18:00';

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center" style={{
      background: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(4px)',
    }}>
      <div className="rounded-xl border border-[rgba(0,180,255,0.3)] overflow-hidden flex flex-col" style={{
        background: 'linear-gradient(180deg, rgba(5,20,50,0.98) 0%, rgba(3,10,30,0.98) 100%)',
        boxShadow: '0 0 60px rgba(0,100,200,0.3)',
        width: '1300px',
        maxWidth: '96vw',
        height: '92vh',
        maxHeight: '1000px',
      }}>
        {/* 头部 */}
        <div className="flex items-center justify-between px-5 py-2.5 flex-shrink-0" style={{
          background: 'linear-gradient(90deg, rgba(0,30,80,0.8), rgba(0,15,50,0.6))',
          borderBottom: '1px solid rgba(0,180,255,0.2)',
        }}>
          <div className="flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id="schoolIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00b4ff" />
                  <stop offset="100%" stopColor="#00e676" />
                </linearGradient>
              </defs>
              <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z" stroke="url(#schoolIconGrad)" strokeWidth="1.5" fill="none" />
              <path d="M5 11.18v6L12 21l7-3.82v-6" stroke="url(#schoolIconGrad)" strokeWidth="1" fill="none" opacity="0.5" />
            </svg>
            <span className="text-[#e0e8f0]" style={{ fontSize: '16px', fontWeight: 500 }}>{school.name}</span>
            <StatusBadge status={school.status} />
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-[rgba(255,255,255,0.1)] transition-colors cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="#a0d8ff" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* 主体：左右两栏 */}
        <div className="flex flex-1 min-h-0">
          {/* 左栏：信息 + 图表 */}
          <div className="flex-1 flex flex-col p-4 overflow-auto" style={{ borderRight: '1px solid rgba(0,180,255,0.1)' }}>
            {/* 基础信息 + 高峰护校 合并紧凑 */}
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-1 h-3.5 rounded" style={{ background: 'linear-gradient(180deg, #00b4ff, #0055aa)' }} />
                <span className="text-[#00b4ff]" style={{ fontSize: '13px', fontWeight: 500 }}>基础信息</span>
              </div>
              <div className="grid grid-cols-3 gap-x-4 gap-y-0.5" style={{ fontSize: '11px' }}>
                <div className="flex gap-1">
                  <span className="text-[#4a8cb8] flex-shrink-0">辖区：</span>
                  <span className="text-[#a0d8ff]">{school.city}{school.district}</span>
                </div>
                <div className="flex gap-1">
                  <span className="text-[#4a8cb8] flex-shrink-0">类型：</span>
                  <span className="text-[#a0d8ff]">{school.type}</span>
                </div>
                <div className="flex gap-1">
                  <span className="text-[#4a8cb8] flex-shrink-0">学生：</span>
                  <span className="text-[#a0d8ff]">{school.studentCount}人</span>
                </div>
                <div className="flex gap-1 col-span-2">
                  <span className="text-[#4a8cb8] flex-shrink-0">地址：</span>
                  <span className="text-[#a0d8ff] truncate">{school.address}</span>
                </div>
                <div className="flex gap-1">
                  <span className="text-[#4a8cb8] flex-shrink-0">中队：</span>
                  <span className="text-[#a0d8ff]">{school.squad}</span>
                </div>
                <div className="flex gap-1">
                  <span className="text-[#4a8cb8] flex-shrink-0">负责人：</span>
                  <span className="text-[#a0d8ff]">{school.responsiblePerson}</span>
                </div>
                <div className="flex gap-1">
                  <span className="text-[#4a8cb8] flex-shrink-0">交通组织：</span>
                  <span className="text-[#a0d8ff]">{school.trafficOrg}</span>
                </div>
              </div>
            </div>

            {/* 拥堵监测 - 卡片式 */}
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-1 h-3.5 rounded" style={{ background: 'linear-gradient(180deg, #00b4ff, #0055aa)' }} />
                <span className="text-[#00b4ff]" style={{ fontSize: '13px', fontWeight: 500 }}>拥堵监测</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {/* 拥堵系数 */}
                <div className="rounded-lg px-3 py-2 text-center" style={{ background: 'rgba(0,20,50,0.6)', border: '1px solid rgba(0,180,255,0.12)' }}>
                  <div className="text-[#e0e8f0]" style={{ fontSize: '20px', fontWeight: 600 }}>{school.congestionIndex.toFixed(2)}</div>
                  <div className="text-[#4a8cb8]" style={{ fontSize: '9px' }}>拥堵系数</div>
                </div>
                {/* 下降幅度 */}
                <div className="rounded-lg px-3 py-2 text-center" style={{ background: 'rgba(0,20,50,0.6)', border: '1px solid rgba(0,180,255,0.12)' }}>
                  <div className={Math.abs(school.indexChange) >= 20 ? 'text-[#00e676]' : 'text-[#ff5252]'} style={{ fontSize: '20px', fontWeight: 600 }}>
                    {Math.abs(school.indexChange).toFixed(1)}%
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="inline ml-0.5 -mt-1">
                      <path d="M5 8V2M3 4l2-2 2 2" stroke={Math.abs(school.indexChange) >= 20 ? '#00e676' : '#ff5252'} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="text-[#4a8cb8]" style={{ fontSize: '9px' }}>下降幅度</div>
                </div>
                {/* 排名 */}
                <div className="rounded-lg px-3 py-2 text-center" style={{ background: 'rgba(0,20,50,0.6)', border: '1px solid rgba(0,180,255,0.12)' }}>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-[#ffd740]" style={{ fontSize: '16px', fontWeight: 600 }}>{school.provinceRank}</span>
                    <span className="text-[#3a5a7a]">/</span>
                    <span className="text-[#64b5f6]" style={{ fontSize: '16px', fontWeight: 600 }}>{school.cityRank}</span>
                  </div>
                  <div className="text-[#4a8cb8]" style={{ fontSize: '9px' }}>省排/市排</div>
                </div>
                {/* 高峰时段 */}
                <div className="rounded-lg px-3 py-2" style={{ background: 'rgba(0,20,50,0.6)', border: '1px solid rgba(0,180,255,0.12)' }}>
                  <div className="flex items-center justify-between" style={{ fontSize: '10px' }}>
                    <span className="text-[#4a8cb8]">早高峰</span>
                    <span className="text-[#e0e8f0]">{school.morningPeak}</span>
                    <span className="text-[#ff9800]">{school.morningCongestionDuration}min</span>
                  </div>
                  <div className="flex items-center justify-between mt-1" style={{ fontSize: '10px' }}>
                    <span className="text-[#4a8cb8]">晚高峰</span>
                    <span className="text-[#e0e8f0]">{school.afternoonPeak}</span>
                    <span className="text-[#ff9800]">{school.afternoonCongestionDuration}min</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 流量变化趋势图 */}
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-1 h-3.5 rounded" style={{ background: 'linear-gradient(180deg, #00b4ff, #0055aa)' }} />
                <span className="text-[#00b4ff]" style={{ fontSize: '13px', fontWeight: 500 }}>流量变化趋势</span>
              </div>
              <div className="flex-1 min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={chartData} margin={{ top: 15, right: 15, bottom: 5, left: 5 }}>
                    <defs>
                      <linearGradient id="schoolFlowGrad2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1976d2" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#1976d2" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,180,255,0.08)" />
                    <XAxis
                      dataKey="time"
                      tick={{ fill: '#4a8cb8', fontSize: 9 }}
                      interval={2}
                      axisLine={{ stroke: 'rgba(0,180,255,0.2)' }}
                      tickLine={{ stroke: 'rgba(0,180,255,0.15)' }}
                    />
                    <YAxis
                      key="yaxis-left"
                      yAxisId="left"
                      tick={{ fill: '#4a8cb8', fontSize: 9 }}
                      axisLine={{ stroke: 'rgba(0,180,255,0.2)' }}
                      tickLine={{ stroke: 'rgba(0,180,255,0.15)' }}
                      label={{ value: '流量(辆/5min)', angle: -90, position: 'insideLeft', fill: '#4a8cb8', fontSize: 9, dx: -5 }}
                    />
                    <YAxis
                      key="yaxis-right"
                      yAxisId="right"
                      orientation="right"
                      tick={{ fill: '#4a8cb8', fontSize: 9 }}
                      domain={[0, 100]}
                      axisLine={{ stroke: 'rgba(0,180,255,0.2)' }}
                      tickLine={{ stroke: 'rgba(0,180,255,0.15)' }}
                      label={{ value: '影响(0-100)', angle: 90, position: 'insideRight', fill: '#4a8cb8', fontSize: 9, dx: 5 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <ReferenceArea yAxisId="left" x1={morningPeakStart} x2={morningPeakEnd} fill="rgba(255,152,0,0.08)" stroke="rgba(255,152,0,0.25)" strokeDasharray="3 3">
                      <Label value="上学高峰" position="insideTop" fill="#ff9800" fontSize={9} fontWeight={500} offset={5} />
                    </ReferenceArea>
                    <ReferenceArea yAxisId="left" x1={afternoonPeakStart} x2={afternoonPeakEnd} fill="rgba(255,152,0,0.08)" stroke="rgba(255,152,0,0.25)" strokeDasharray="3 3">
                      <Label value="放学高峰" position="insideTop" fill="#ff9800" fontSize={9} fontWeight={500} offset={5} />
                    </ReferenceArea>
                    <Area yAxisId="left" type="natural" dataKey="schoolFlow" name="流量(开学)" stroke="#1976d2" fill="url(#schoolFlowGrad2)" strokeWidth={2.5} dot={false} activeDot={{ r: 4, fill: '#1976d2', stroke: '#fff', strokeWidth: 1 }} />
                    <Line yAxisId="left" type="natural" dataKey="summerFlow" name="流量(暑假)" stroke="#4a8cb8" strokeWidth={1.5} strokeDasharray="6 4" dot={false} activeDot={{ r: 3, fill: '#4a8cb8', stroke: '#fff', strokeWidth: 1 }} />
                    <Line yAxisId="right" type="natural" dataKey="impact" name="影响程度" stroke="#e040fb" strokeWidth={2} strokeDasharray="8 2 2 2" dot={{ fill: '#0a1530', r: 2.5, stroke: '#e040fb', strokeWidth: 1.5 }} activeDot={{ r: 5, fill: '#e040fb', stroke: '#fff', strokeWidth: 1 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              {/* 图例 */}
              <div className="flex items-center justify-center gap-5 mt-1" style={{ fontSize: '10px' }}>
                <span className="flex items-center gap-1">
                  <svg width="18" height="8"><rect x="0" y="4" width="18" height="3" rx="1.5" fill="#1976d2" opacity="0.2" /><line x1="0" y1="4" x2="18" y2="4" stroke="#1976d2" strokeWidth="2" /></svg>
                  <span className="text-[#a0d8ff]">流量(开学)</span>
                </span>
                <span className="flex items-center gap-1">
                  <svg width="18" height="8"><line x1="0" y1="4" x2="7" y2="4" stroke="#4a8cb8" strokeWidth="1.5" /><line x1="9" y1="4" x2="16" y2="4" stroke="#4a8cb8" strokeWidth="1.5" /></svg>
                  <span className="text-[#a0d8ff]">流量(暑假)</span>
                </span>
                <span className="flex items-center gap-1">
                  <svg width="18" height="8"><line x1="0" y1="4" x2="7" y2="4" stroke="#e040fb" strokeWidth="2" /><circle cx="9" cy="4" r="2" fill="#0a1530" stroke="#e040fb" strokeWidth="1.5" /><line x1="12" y1="4" x2="18" y2="4" stroke="#e040fb" strokeWidth="2" /></svg>
                  <span className="text-[#a0d8ff]">影响程度</span>
                </span>
              </div>
            </div>
          </div>

          {/* 右栏：治理进度 */}
          <div className="overflow-auto" style={{ width: '480px' }}>
            <div className="p-4">
              <GovernanceProgress school={school} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
