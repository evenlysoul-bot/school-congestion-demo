import React, { useState } from 'react';
import { ComplianceIcon, DeclineIcon } from './Icons';
import { StackedBarTrendChart } from './StackedBarTrendChart';
import { monthlyHistory, declineDistribution, getSchoolsByDrill } from '../data/mockData';
import type { DrillState } from '../types';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine, LineChart, Line, Legend, ComposedChart
} from 'recharts';

interface TopMetricsProps {
  complianceRate: number;
  complianceCount: number;
  avgDecline: number;
  totalSchools: number;
  drill: DrillState;
}

export function TopMetrics({ complianceRate, complianceCount, avgDecline, totalSchools, drill }: TopMetricsProps) {
  const [showCompliancePopover, setShowCompliancePopover] = useState(false);
  const [showDeclinePopover, setShowDeclinePopover] = useState(false);

  // 统计各级别学校数
  const schools = getSchoolsByDrill(drill.level, drill.cityName, drill.districtName);
  const excellentCount = schools.filter(s => s.status === 'excellent').length;
  const standardCount = schools.filter(s => s.status === 'standard').length;
  const failCount = schools.filter(s => s.status === 'fail').length;

  return (
    <div className="flex items-stretch justify-center gap-8 px-6 py-2.5 relative" style={{ zIndex: 60 }}>
      {/* 学校数量达标率 */}
      <div
        className="relative cursor-pointer group"
        onMouseEnter={() => setShowCompliancePopover(true)}
        onMouseLeave={() => setShowCompliancePopover(false)}
      >
        <div className="flex items-center gap-4 px-6 py-3 rounded-lg border border-[rgba(0,180,255,0.2)] group-hover:border-[rgba(0,180,255,0.5)] transition-all" style={{
          background: 'linear-gradient(135deg, rgba(0,25,60,0.75) 0%, rgba(0,12,40,0.55) 100%)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 0 20px rgba(0,100,200,0.1), inset 0 1px 0 rgba(0,180,255,0.1)',
        }}>
          <ComplianceIcon size={36} />
          <div>
            <div className="text-[#6a9ec0]" style={{ fontSize: '12px' }}>学校数量达标率</div>
            <div className="flex items-baseline gap-2">
              <span className="text-[#00e676]" style={{ fontSize: '28px', fontWeight: 600 }}>{complianceRate}</span>
              <span className="text-[#00e676]" style={{ fontSize: '14px' }}>%</span>
            </div>
            <div className="text-[#4a8cb8]" style={{ fontSize: '11px' }}>
              {complianceCount} / {totalSchools} 所学校达标
            </div>
          </div>
        </div>

        {/* 达标数量堆叠柱状图+趋势弹窗 */}
        {showCompliancePopover && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 p-4 rounded-lg border border-[rgba(0,180,255,0.3)]" style={{
            background: 'rgba(5,15,40,0.98)',
            backdropFilter: 'blur(20px)',
            width: '440px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
            zIndex: 9999,
          }}>
            <div className="text-[#a0d8ff] mb-3" style={{ fontSize: '13px', fontWeight: 500 }}>历史达标数量趋势</div>
            <StackedBarTrendChart />
            {/* 图例 */}
            <div className="flex items-center justify-center gap-4 mt-2" style={{ fontSize: '10px' }}>
              <span className="flex items-center gap-1 text-[#8ac0d0]"><span className="inline-block w-2.5 h-2.5 rounded-sm" style={{ background: '#2196f3' }} />达标</span>
              <span className="flex items-center gap-1 text-[#8ac0d0]"><span className="inline-block w-2.5 h-2.5 rounded-sm" style={{ background: '#00c853' }} />优秀</span>
              <span className="flex items-center gap-1 text-[#8ac0d0]"><span className="inline-block w-3 h-[2px]" style={{ background: '#00e6c8' }} />趋势</span>
            </div>
          </div>
        )}
      </div>

      {/* 学校拥堵系数下降均值 */}
      <div
        className="relative cursor-pointer group"
        onMouseEnter={() => setShowDeclinePopover(true)}
        onMouseLeave={() => setShowDeclinePopover(false)}
      >
        <div className="flex items-center gap-4 px-6 py-3 rounded-lg border border-[rgba(0,180,255,0.2)] group-hover:border-[rgba(0,180,255,0.5)] transition-all" style={{
          background: 'linear-gradient(135deg, rgba(0,25,60,0.75) 0%, rgba(0,12,40,0.55) 100%)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 0 20px rgba(0,100,200,0.1), inset 0 1px 0 rgba(0,180,255,0.1)',
        }}>
          <DeclineIcon size={36} />
          <div>
            <div className="text-[#6a9ec0]" style={{ fontSize: '12px' }}>拥堵系数下降均值</div>
            <div className="flex items-baseline gap-2">
              <span className="text-[#00b4ff]" style={{ fontSize: '28px', fontWeight: 600 }}>{avgDecline}</span>
              <span className="text-[#00b4ff]" style={{ fontSize: '14px' }}>%</span>
            </div>
            <div className="text-[#4a8cb8]" style={{ fontSize: '11px' }}>
              {totalSchools}所学校平均下降比例
            </div>
          </div>
        </div>

        {/* 下降指标弹窗 */}
        {showDeclinePopover && (
          <div className="absolute top-full right-0 mt-2 p-4 rounded-lg border border-[rgba(0,180,255,0.3)]" style={{
            background: 'rgba(5,15,40,0.98)',
            backdropFilter: 'blur(20px)',
            width: '480px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
            zIndex: 9999,
          }}>
            {/* 统计卡片 */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="text-center px-2 py-1.5 rounded border border-[rgba(255,80,80,0.3)]" style={{ background: 'rgba(255,80,80,0.1)' }}>
                <div className="text-[#ff5252]" style={{ fontSize: '18px', fontWeight: 600 }}>{failCount}</div>
                <div className="text-[#ff8a80]" style={{ fontSize: '10px' }}>未达标</div>
              </div>
              <div className="text-center px-2 py-1.5 rounded border border-[rgba(0,180,255,0.3)]" style={{ background: 'rgba(0,180,255,0.1)' }}>
                <div className="text-[#64b5f6]" style={{ fontSize: '18px', fontWeight: 600 }}>{standardCount}</div>
                <div className="text-[#64b5f6]" style={{ fontSize: '10px' }}>达标</div>
              </div>
              <div className="text-center px-2 py-1.5 rounded border border-[rgba(0,230,118,0.3)]" style={{ background: 'rgba(0,230,118,0.1)' }}>
                <div className="text-[#00e676]" style={{ fontSize: '18px', fontWeight: 600 }}>{excellentCount}</div>
                <div className="text-[#69f0ae]" style={{ fontSize: '10px' }}>优秀</div>
              </div>
            </div>

            {/* 趋势折线图 */}
            <div className="text-[#a0d8ff] mb-2" style={{ fontSize: '12px' }}>影响系数趋势</div>
            <ResponsiveContainer width="100%" height={180}>
              <ComposedChart data={monthlyHistory}>
                <defs>
                  <linearGradient id="areaGradDecline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00b4ff" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#00b4ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,180,255,0.1)" />
                <XAxis dataKey="month" tick={{ fill: '#4a8cb8', fontSize: 10 }} tickFormatter={v => v.split('-')[1] + '月'} />
                {/* 左侧Y轴：下降均值(%) */}
                <YAxis key="yaxis-left" yAxisId="left" tick={{ fill: '#4a8cb8', fontSize: 9 }} domain={[0, 50]} label={{ value: '下降均值(%)', angle: -90, position: 'insideLeft', fill: '#4a8cb8', fontSize: 9, dx: -2 }} />
                {/* 右侧Y轴：影响时长(min) */}
                <YAxis key="yaxis-right" yAxisId="right" orientation="right" tick={{ fill: '#4a8cb8', fontSize: 9 }} domain={[0, 55]} label={{ value: '时长(min)/里程·程度(×5)', angle: 90, position: 'insideRight', fill: '#4a8cb8', fontSize: 9, dx: 2 }} />
                <Tooltip
                  contentStyle={{ background: 'rgba(5,15,40,0.95)', border: '1px solid rgba(0,180,255,0.3)', borderRadius: '8px', fontSize: '11px' }}
                  labelStyle={{ color: '#a0d8ff' }}
                  labelFormatter={v => v}
                  formatter={(value: any, name: string) => {
                    if (name === '影响里程(km)') return [(value / 5).toFixed(1), name];
                    if (name === '影响程度(指数)') return [(value / 5).toFixed(1), name];
                    return [value, name];
                  }}
                />
                {/* 主指标：下降均值 - 带面积填充，平滑曲线 */}
                <Area yAxisId="left" type="monotone" dataKey="avgDecline" name="下降均值(%)" stroke="#00b4ff" fill="url(#areaGradDecline)" strokeWidth={2.5} dot={{ fill: '#00b4ff', r: 3, strokeWidth: 0 }} />
                {/* 拥堵影响时长 - 右轴，虚线，平滑曲线 */}
                <Line yAxisId="right" type="natural" dataKey="impactDuration" name="影响时长(min)" stroke="#ff9800" strokeWidth={1.5} strokeDasharray="6 3" dot={{ fill: '#ff9800', r: 2.5, strokeWidth: 0 }} />
                {/* 拥堵影响里程 - 右轴，放大5倍显示，点线 */}
                <Line yAxisId="right" type="monotone" dataKey={(d: any) => d.impactLength * 5} name="影响里程(km)" stroke="#00e676" strokeWidth={1.5} strokeDasharray="2 4" dot={{ fill: '#00e676', r: 3, stroke: '#00e676', strokeWidth: 1 }} />
                {/* 拥堵影响程度 - 右轴，放大5倍显示，密虚线 */}
                <Line yAxisId="right" type="natural" dataKey={(d: any) => d.impactDegree * 5} name="影响程度(指数)" stroke="#e040fb" strokeWidth={2} strokeDasharray="8 2 2 2" dot={{ fill: '#0a1530', r: 3, stroke: '#e040fb', strokeWidth: 2 }} />
              </ComposedChart>
            </ResponsiveContainer>
            {/* 图例 */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-1" style={{ fontSize: '10px' }}>
              <span className="flex items-center gap-1 text-[#8ac0d0]">
                <svg width="16" height="8"><rect x="0" y="3" width="16" height="2" rx="1" fill="#00b4ff" opacity="0.3" /><line x1="0" y1="4" x2="16" y2="4" stroke="#00b4ff" strokeWidth="2" /></svg>
                下降均值
              </span>
              <span className="flex items-center gap-1 text-[#8ac0d0]">
                <svg width="16" height="8"><line x1="0" y1="4" x2="5" y2="4" stroke="#ff9800" strokeWidth="1.5" /><line x1="8" y1="4" x2="16" y2="4" stroke="#ff9800" strokeWidth="1.5" /></svg>
                影响时长
              </span>
              <span className="flex items-center gap-1 text-[#8ac0d0]">
                <svg width="16" height="8"><line x1="0" y1="4" x2="2" y2="4" stroke="#00e676" strokeWidth="1.5" /><line x1="6" y1="4" x2="8" y2="4" stroke="#00e676" strokeWidth="1.5" /><line x1="12" y1="4" x2="14" y2="4" stroke="#00e676" strokeWidth="1.5" /><circle cx="3" cy="4" r="1.5" fill="#00e676" /><circle cx="11" cy="4" r="1.5" fill="#00e676" /></svg>
                影响里程
              </span>
              <span className="flex items-center gap-1 text-[#8ac0d0]">
                <svg width="16" height="8"><line x1="0" y1="4" x2="6" y2="4" stroke="#e040fb" strokeWidth="2" /><line x1="8" y1="4" x2="10" y2="4" stroke="#e040fb" strokeWidth="2" /><line x1="12" y1="4" x2="14" y2="4" stroke="#e040fb" strokeWidth="2" /><circle cx="3" cy="4" r="2" fill="#0a1530" stroke="#e040fb" strokeWidth="1.5" /></svg>
                影响程度
              </span>
            </div>

            {/* 下降比例分布图 */}
            <div className="text-[#a0d8ff] mt-3 mb-2" style={{ fontSize: '12px' }}>下降比例分布图</div>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={declineDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,180,255,0.1)" />
                <XAxis dataKey="range" tick={{ fill: '#4a8cb8', fontSize: 9 }} />
                <YAxis tick={{ fill: '#4a8cb8', fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ background: 'rgba(5,15,40,0.95)', border: '1px solid rgba(0,180,255,0.3)', borderRadius: '8px', fontSize: '11px' }}
                />
                <ReferenceLine x="15-20%" stroke="#ff5252" strokeDasharray="3 3" label={{ value: '达标线', fill: '#ff5252', fontSize: 9, position: 'top' }} />
                <ReferenceLine x="20-25%" stroke="#00e676" strokeDasharray="3 3" label={{ value: '优秀线', fill: '#00e676', fontSize: 9, position: 'top' }} />
                <Bar dataKey="count" name="学校数量" fill="#00b4ff" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}