import React, { useState, useCallback, useMemo } from 'react';
import { DashboardHeader } from './components/DashboardHeader';
import { TopMetrics } from './components/TopMetrics';
import { LeftPanel } from './components/LeftPanel';
import { RightPanel } from './components/RightPanel';
import { MapView } from './components/MapView';
import { SchoolDetail } from './components/SchoolDetail';
import { RequirementsDoc } from './components/RequirementsDoc';
import { getStatsByDrill, type SchoolData } from './data/mockData';
import type { DrillState } from './types';

export default function App() {
  const [selectedMonth, setSelectedMonth] = useState('2026-03');
  const [drill, setDrill] = useState<DrillState>({ level: 'province' });
  const [selectedSchool, setSelectedSchool] = useState<SchoolData | null>(null);
  const [mapMode, setMapMode] = useState<'bar' | 'scatter'>('bar');
  const [showDoc, setShowDoc] = useState(false);
  const [searchHighlightSchools, setSearchHighlightSchools] = useState<SchoolData[]>([]);

  const stats = getStatsByDrill(drill.level, drill.cityName, drill.districtName);

  // 下钻到城市
  const drillToCity = useCallback((cityName: string) => {
    setDrill({ level: 'city', cityName });
  }, []);

  // 下钻到区县
  const drillToDistrict = useCallback((districtName: string, cityName: string) => {
    setDrill({ level: 'district', cityName, districtName });
  }, []);

  // 返回上一级
  const drillUp = useCallback(() => {
    if (drill.level === 'district') {
      setDrill({ level: 'city', cityName: drill.cityName });
    } else {
      setDrill({ level: 'province' });
    }
  }, [drill]);

  // 直接跳转到某一级
  const drillTo = useCallback((state: DrillState) => {
    setDrill(state);
  }, []);

  // 稳定粒子位置
  const particles = useMemo(() => Array.from({ length: 15 }).map((_, i) => ({
    left: `${10 + (i * 5.3 + 7) % 80}%`,
    top: `${10 + (i * 7.1 + 13) % 80}%`,
    opacity: 0.15 + (i % 5) * 0.04,
    duration: `${2 + (i % 4)}s`,
    delay: `${(i * 0.4) % 3}s`,
  })), []);

  const handleSearchResults = useCallback((schools: SchoolData[]) => {
    setSearchHighlightSchools(schools);
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{
      fontFamily: "'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif",
    }}>
      {/* 全屏地图底图 */}
      <div className="absolute inset-0 z-0">
        <MapView
          drill={drill}
          onDrillToCity={drillToCity}
          onDrillToDistrict={drillToDistrict}
          onSelectSchool={setSelectedSchool}
          mapMode={mapMode}
          onMapModeChange={setMapMode}
          searchHighlightSchools={searchHighlightSchools}
        />
      </div>

      {/* 全局装饰层 */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        {/* 顶部光晕 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px]" style={{
          background: 'radial-gradient(ellipse at center, rgba(0,100,200,0.12) 0%, transparent 70%)',
        }} />
        {/* 角落装饰 */}
        <svg className="absolute top-0 left-0 w-20 h-20">
          <path d="M0,20 L0,0 L20,0" fill="none" stroke="rgba(0,180,255,0.3)" strokeWidth="1" />
          <path d="M0,15 L0,0 L15,0" fill="none" stroke="rgba(0,180,255,0.15)" strokeWidth="1" />
        </svg>
        <svg className="absolute top-0 right-0 w-20 h-20">
          <path d="M60,0 L80,0 L80,20" fill="none" stroke="rgba(0,180,255,0.3)" strokeWidth="1" />
          <path d="M65,0 L80,0 L80,15" fill="none" stroke="rgba(0,180,255,0.15)" strokeWidth="1" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-20 h-20">
          <path d="M0,60 L0,80 L20,80" fill="none" stroke="rgba(0,180,255,0.3)" strokeWidth="1" />
        </svg>
        <svg className="absolute bottom-0 right-0 w-20 h-20">
          <path d="M60,80 L80,80 L80,60" fill="none" stroke="rgba(0,180,255,0.3)" strokeWidth="1" />
        </svg>
        {/* 粒子效果 */}
        {particles.map((p, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-[2px] h-[2px] rounded-full bg-[#00b4ff]"
            style={{
              left: p.left,
              top: p.top,
              opacity: p.opacity,
              animation: `pulse ${p.duration} ease-in-out infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* 悬浮UI层 */}
      <div className="absolute inset-0 z-10 flex flex-col pointer-events-none">
        {/* 顶部导航 */}
        <div className="pointer-events-auto relative z-50">
          <DashboardHeader
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
            drill={drill}
            onDrillTo={drillTo}
            onDrillUp={drillUp}
          />
        </div>

        {/* 主体区域：左右面板 + 中间顶部指标 */}
        <div className="flex-1 flex px-3 pb-3 pt-1 min-h-0 gap-3">
          {/* 左侧面板 */}
          <div className="w-[320px] flex-shrink-0 overflow-hidden pointer-events-auto">
            <LeftPanel drill={drill} onDrillToDistrict={drillToDistrict} />
          </div>

          {/* 中间区域：顶部主指标悬浮 */}
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="pointer-events-auto relative z-[60] flex-shrink-0">
              <TopMetrics
                complianceRate={stats.complianceRate}
                complianceCount={Number(stats.complianceCount)}
                avgDecline={stats.avgDecline}
                totalSchools={stats.totalSchools}
                drill={drill}
              />
            </div>
            <div className="flex-1" />
            {/* 地图模式切换按钮 - 悬浮在中间底部 */}
            <div className="pointer-events-auto flex-shrink-0 flex justify-center pb-3">
              <div className="flex items-center gap-1 rounded-lg border border-[rgba(0,180,255,0.25)] overflow-hidden" style={{
                background: 'rgba(5,15,40,0.92)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 2px 16px rgba(0,60,140,0.25)',
              }}>
                <button
                  onClick={() => setMapMode('bar')}
                  className={`flex items-center gap-1.5 px-4 py-2 transition-all cursor-pointer ${mapMode === 'bar' ? 'bg-[rgba(0,180,255,0.2)]' : 'hover:bg-[rgba(0,180,255,0.08)]'}`}
                  style={{ fontSize: '12px' }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <rect x="1" y="7" width="3" height="8" rx="0.5" fill={mapMode === 'bar' ? '#00b4ff' : '#4a8cb8'} opacity="0.8" />
                    <rect x="6" y="3" width="3" height="12" rx="0.5" fill={mapMode === 'bar' ? '#00b4ff' : '#4a8cb8'} />
                    <rect x="11" y="5" width="3" height="10" rx="0.5" fill={mapMode === 'bar' ? '#00b4ff' : '#4a8cb8'} opacity="0.9" />
                  </svg>
                  <span className={mapMode === 'bar' ? 'text-[#00b4ff]' : 'text-[#4a8cb8]'}>柱状图模式</span>
                </button>
                <div className="w-[1px] h-6 bg-[rgba(0,180,255,0.15)]" />
                <button
                  onClick={() => setMapMode('scatter')}
                  className={`flex items-center gap-1.5 px-4 py-2 transition-all cursor-pointer ${mapMode === 'scatter' ? 'bg-[rgba(0,180,255,0.2)]' : 'hover:bg-[rgba(0,180,255,0.08)]'}`}
                  style={{ fontSize: '12px' }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <circle cx="4" cy="5" r="2.5" fill={mapMode === 'scatter' ? '#00b4ff' : '#4a8cb8'} />
                    <circle cx="11" cy="4" r="2" fill={mapMode === 'scatter' ? '#00b4ff' : '#4a8cb8'} opacity="0.8" />
                    <circle cx="7" cy="11" r="3" fill={mapMode === 'scatter' ? '#00b4ff' : '#4a8cb8'} opacity="0.9" />
                  </svg>
                  <span className={mapMode === 'scatter' ? 'text-[#00b4ff]' : 'text-[#4a8cb8]'}>撒点模式</span>
                </button>
              </div>
            </div>
          </div>

          {/* 右面板 */}
          <div className="w-[320px] flex-shrink-0 overflow-hidden pointer-events-auto">
            <RightPanel
              onSelectSchool={setSelectedSchool}
              drill={drill}
              onSearchResults={handleSearchResults}
            />
          </div>
        </div>
      </div>

      {/* 学校详情弹窗 */}
      {selectedSchool && (
        <div className="absolute inset-0 z-[100]">
          <SchoolDetail
            school={selectedSchool}
            onClose={() => setSelectedSchool(null)}
          />
        </div>
      )}

      {/* 需求文档页面 */}
      {showDoc && (
        <RequirementsDoc onClose={() => setShowDoc(false)} />
      )}

      {/* 文档入口按钮 - 右上角 */}
      {!showDoc && !selectedSchool && (
        <button
          onClick={() => setShowDoc(true)}
          className="fixed top-[18px] right-[280px] z-[60] flex items-center gap-1.5 px-3 py-1.5 rounded border border-[rgba(0,180,255,0.3)] text-[#a0d8ff] hover:bg-[rgba(0,180,255,0.15)] hover:border-[rgba(0,180,255,0.5)] transition-all cursor-pointer"
          style={{
            background: 'rgba(5,15,40,0.85)',
            backdropFilter: 'blur(10px)',
            fontSize: '12px',
          }}
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <rect x="2" y="1" width="10" height="12" rx="1.5" stroke="#00b4ff" strokeWidth="1.2" />
            <line x1="4.5" y1="4" x2="9.5" y2="4" stroke="#00b4ff" strokeWidth="0.8" />
            <line x1="4.5" y1="6.5" x2="9.5" y2="6.5" stroke="#00b4ff" strokeWidth="0.8" />
            <line x1="4.5" y1="9" x2="7.5" y2="9" stroke="#00b4ff" strokeWidth="0.8" />
          </svg>
          PRD文档
        </button>
      )}

      {/* 全局动画样式 */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.5); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,20,50,0.3);
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0,180,255,0.3);
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0,180,255,0.5);
        }
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(0,180,255,0.3) rgba(0,20,50,0.3);
        }
      `}</style>
    </div>
  );
}