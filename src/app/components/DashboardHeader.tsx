import React from 'react';
import { monthOptions, cityData } from '../data/mockData';
import type { DrillState } from '../types';

interface DashboardHeaderProps {
  selectedMonth: string;
  onMonthChange: (month: string) => void;
  drill: DrillState;
  onDrillTo: (state: DrillState) => void;
  onDrillUp: () => void;
}

export function DashboardHeader({ selectedMonth, onMonthChange, drill, onDrillTo, onDrillUp }: DashboardHeaderProps) {
  const [showDropdown, setShowDropdown] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 当前城市对象
  const currentCity = drill.cityName ? cityData.find(c => c.name === drill.cityName) : null;

  // 动态标题
  const getTitle = () => {
    if (drill.level === 'district' && drill.districtName) return `${drill.districtName}学校拥堵影响指数监测`;
    if (drill.level === 'city' && drill.cityName) return `${drill.cityName}学校拥堵影响指数监测`;
    return '浙江省学校拥堵影响指数监测大屏';
  };

  const getSubTitle = () => {
    if (drill.level === 'district' && drill.districtName && drill.cityName) return `${drill.cityName} · ${drill.districtName} CONGESTION IMPACT INDEX`;
    if (drill.level === 'city' && drill.cityName) return `${drill.cityName.toUpperCase()} SCHOOL CONGESTION IMPACT INDEX`;
    return 'ZHEJIANG SCHOOL CONGESTION IMPACT INDEX MONITORING';
  };

  // 下拉按钮显示文字
  const getDropdownLabel = () => {
    if (drill.level === 'district' && drill.districtName) return `${drill.districtName}交警大队`;
    if (drill.level === 'city' && drill.cityName) return `${drill.cityName}交警支队`;
    return '浙江省交警总队';
  };

  return (
    <div className="relative flex items-center justify-between px-6" style={{
      background: 'linear-gradient(180deg, rgba(0,20,55,0.85) 0%, rgba(0,10,35,0.6) 100%)',
      backdropFilter: 'blur(12px)',
      height: '64px',
    }}>
      {/* 底部发光线 */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px]" style={{
        background: 'linear-gradient(90deg, transparent 0%, rgba(0,180,255,0.5) 15%, rgba(0,200,255,0.8) 50%, rgba(0,180,255,0.5) 85%, transparent 100%)'
      }} />
      <div className="absolute bottom-0 left-0 right-0 h-[3px] blur-sm" style={{
        background: 'linear-gradient(90deg, transparent 0%, rgba(0,180,255,0.3) 15%, rgba(0,200,255,0.5) 50%, rgba(0,180,255,0.3) 85%, transparent 100%)'
      }} />

      {/* 左侧 - 月份 + 面包屑 */}
      <div className="flex items-center gap-4">
        {/* 月份选择 */}
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="3" width="14" height="12" rx="2" stroke="#00b4ff" strokeWidth="1.5" fill="none" />
            <line x1="1" y1="7" x2="15" y2="7" stroke="#00b4ff" strokeWidth="1" />
            <line x1="5" y1="1" x2="5" y2="5" stroke="#00b4ff" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="11" y1="1" x2="11" y2="5" stroke="#00b4ff" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <select
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            className="bg-transparent border border-[rgba(0,180,255,0.3)] rounded px-3 py-1 text-[#a0d8ff] cursor-pointer outline-none hover:border-[rgba(0,180,255,0.6)] transition-colors"
            style={{ fontSize: '13px' }}
          >
            {monthOptions.map(m => (
              <option key={m} value={m} style={{ background: '#0a1628', color: '#a0d8ff' }}>
                {m.replace('-', '年') + '月'}
              </option>
            ))}
          </select>
        </div>

        {/* 面包屑导航 */}
        <div className="flex items-center gap-1" style={{ fontSize: '12px' }}>
          <button
            onClick={() => onDrillTo({ level: 'province' })}
            className={`px-2 py-0.5 rounded transition-all cursor-pointer ${drill.level === 'province' ? 'text-[#00b4ff] bg-[rgba(0,180,255,0.1)]' : 'text-[#4a8cb8] hover:text-[#a0d8ff]'}`}
          >
            浙江省交警总队
          </button>
          {(drill.level === 'city' || drill.level === 'district') && drill.cityName && (
            <>
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path d="M2 1l4 3-4 3" stroke="#3a6a8a" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <button
                onClick={() => onDrillTo({ level: 'city', cityName: drill.cityName })}
                className={`px-2 py-0.5 rounded transition-all cursor-pointer ${drill.level === 'city' ? 'text-[#00b4ff] bg-[rgba(0,180,255,0.1)]' : 'text-[#4a8cb8] hover:text-[#a0d8ff]'}`}
              >
                {drill.cityName}交警支队
              </button>
            </>
          )}
          {drill.level === 'district' && drill.districtName && (
            <>
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path d="M2 1l4 3-4 3" stroke="#3a6a8a" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <span className="px-2 py-0.5 rounded text-[#00b4ff] bg-[rgba(0,180,255,0.1)]">
                {drill.districtName}交警大队
              </span>
            </>
          )}
          {drill.level !== 'province' && (
            <button
              onClick={onDrillUp}
              className="ml-2 flex items-center gap-1 px-2 py-0.5 rounded text-[#4a8cb8] hover:text-[#00b4ff] hover:bg-[rgba(0,180,255,0.08)] transition-all cursor-pointer"
              title="返回上一级"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M7 2L3 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span style={{ fontSize: '11px' }}>返回</span>
            </button>
          )}
        </div>
      </div>

      {/* 中间 - 标题（渐变发光效果） */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="relative">
          {/* 左右装饰翼 */}
          <svg className="absolute -left-[120px] top-1/2 -translate-y-1/2" width="110" height="30" viewBox="0 0 110 30" fill="none">
            <path d="M110,15 L70,15 L50,5 L0,5" stroke="url(#wingGradL)" strokeWidth="1" fill="none" />
            <path d="M110,15 L70,15 L55,25 L20,25" stroke="url(#wingGradL)" strokeWidth="0.7" fill="none" opacity="0.5" />
            <circle cx="0" cy="5" r="2" fill="#00b4ff" opacity="0.8">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
            </circle>
            <defs>
              <linearGradient id="wingGradL" x1="110" y1="0" x2="0" y2="0">
                <stop offset="0%" stopColor="#00b4ff" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#00b4ff" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <svg className="absolute -right-[120px] top-1/2 -translate-y-1/2" width="110" height="30" viewBox="0 0 110 30" fill="none">
            <path d="M0,15 L40,15 L60,5 L110,5" stroke="url(#wingGradR)" strokeWidth="1" fill="none" />
            <path d="M0,15 L40,15 L55,25 L90,25" stroke="url(#wingGradR)" strokeWidth="0.7" fill="none" opacity="0.5" />
            <circle cx="110" cy="5" r="2" fill="#00b4ff" opacity="0.8">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
            </circle>
            <defs>
              <linearGradient id="wingGradR" x1="0" y1="0" x2="110" y2="0">
                <stop offset="0%" stopColor="#00b4ff" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#00b4ff" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* 标题文字 */}
          <h1 className="relative tracking-[0.2em]" style={{
            fontSize: drill.level === 'province' ? '24px' : '20px',
            fontWeight: 700,
            letterSpacing: '0.18em',
            background: 'linear-gradient(180deg, #ffffff 0%, #60c0ff 40%, #00a0ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 12px rgba(0,160,255,0.6)) drop-shadow(0 0 30px rgba(0,100,200,0.3))',
            whiteSpace: 'nowrap',
          }}>
            {getTitle()}
          </h1>

          {/* 标题下方发光条 */}
          <div className="mt-1 mx-auto" style={{
            width: '70%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #00b4ff, #60d0ff, #00b4ff, transparent)',
            boxShadow: '0 0 8px rgba(0,180,255,0.6), 0 0 20px rgba(0,140,255,0.3)',
            borderRadius: '1px',
          }} />

          {/* 英文副标题 */}
          <div className="mt-1 text-center" style={{
            fontSize: '10px',
            letterSpacing: '0.35em',
            color: '#3a7aaa',
          }}>
            {getSubTitle()}
          </div>
        </div>
      </div>

      {/* 右侧 - 辖区下钻选择 */}
      <div className="flex items-center gap-3" ref={dropdownRef}>
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1L2 6h2v8h8V6h2L8 1z" stroke="#00b4ff" strokeWidth="1.2" fill="none" />
          </svg>
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-transparent border border-[rgba(0,180,255,0.3)] rounded px-3 py-1 text-[#a0d8ff] cursor-pointer outline-none hover:border-[rgba(0,180,255,0.6)] transition-colors flex items-center gap-2"
              style={{ fontSize: '13px' }}
            >
              {getDropdownLabel()}
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M1 1l4 4 4-4" stroke="#00b4ff" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            {showDropdown && (
              <div className="absolute right-0 top-full mt-1 border border-[rgba(0,180,255,0.3)] rounded-lg overflow-hidden shadow-2xl z-[200]" style={{
                background: 'rgba(5,15,40,0.98)',
                backdropFilter: 'blur(20px)',
                minWidth: '200px',
                maxHeight: '400px',
                overflowY: 'auto',
              }}>
                {/* 全省入口 */}
                <button
                  onClick={() => { onDrillTo({ level: 'province' }); setShowDropdown(false); }}
                  className={`w-full text-left px-4 py-2 transition-colors cursor-pointer flex items-center gap-2 ${drill.level === 'province' ? 'text-[#00b4ff] bg-[rgba(0,180,255,0.12)]' : 'text-[#a0d8ff] hover:bg-[rgba(0,180,255,0.08)]'}`}
                  style={{ fontSize: '13px' }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <circle cx="6" cy="6" r="4" stroke="currentColor" strokeWidth="1" fill="none" />
                    <circle cx="6" cy="6" r="1.5" fill="currentColor" />
                  </svg>
                  浙江省交警总队（全省）
                </button>
                <div className="h-[1px] bg-[rgba(0,180,255,0.15)]" />

                {/* 根据当前层级决定下拉内容 */}
                {drill.level === 'province' ? (
                  // 省级：显示所有城市
                  <>
                    <div className="px-4 py-1.5 text-[#3a6a8a]" style={{ fontSize: '10px' }}>选择地市下钻</div>
                    {cityData.map(city => (
                      <button
                        key={city.code}
                        onClick={() => { onDrillTo({ level: 'city', cityName: city.name }); setShowDropdown(false); }}
                        className="w-full text-left px-6 py-1.5 text-[#7ab8e0] hover:bg-[rgba(0,180,255,0.12)] hover:text-[#a0d8ff] transition-colors cursor-pointer flex items-center justify-between"
                        style={{ fontSize: '12px' }}
                      >
                        <span>{city.name}交警支队</span>
                        <span className="text-[#3a6a8a]" style={{ fontSize: '10px' }}>{city.totalSchools}所</span>
                      </button>
                    ))}
                  </>
                ) : (
                  // 城市/区县级：显示所有城市 + 当前城市的区县
                  <>
                    <div className="px-4 py-1.5 text-[#3a6a8a]" style={{ fontSize: '10px' }}>切换支队</div>
                    {cityData.map(city => (
                      <React.Fragment key={city.code}>
                        <button
                          onClick={() => { onDrillTo({ level: 'city', cityName: city.name }); setShowDropdown(false); }}
                          className={`w-full text-left px-5 py-1.5 transition-colors cursor-pointer flex items-center justify-between ${drill.cityName === city.name ? 'text-[#00b4ff] bg-[rgba(0,180,255,0.1)]' : 'text-[#7ab8e0] hover:bg-[rgba(0,180,255,0.08)]'}`}
                          style={{ fontSize: '12px' }}
                        >
                          <span className="flex items-center gap-1.5">
                            {drill.cityName === city.name && (
                              <svg width="6" height="6" viewBox="0 0 6 6"><circle cx="3" cy="3" r="3" fill="#00b4ff" /></svg>
                            )}
                            {city.name}交警支队
                          </span>
                          <span className="text-[#3a6a8a]" style={{ fontSize: '10px' }}>{city.totalSchools}所</span>
                        </button>
                        {/* 展开当前城市的区县 */}
                        {drill.cityName === city.name && (
                          <>
                            {city.districts.map(dist => (
                              <button
                                key={dist.name}
                                onClick={() => { onDrillTo({ level: 'district', cityName: city.name, districtName: dist.name }); setShowDropdown(false); }}
                                className={`w-full text-left pl-10 pr-5 py-1 transition-colors cursor-pointer flex items-center justify-between ${drill.districtName === dist.name ? 'text-[#00e676] bg-[rgba(0,230,118,0.08)]' : 'text-[#5a9ab8] hover:bg-[rgba(0,180,255,0.06)]'}`}
                                style={{ fontSize: '11px' }}
                              >
                                <span className="flex items-center gap-1.5">
                                  {drill.districtName === dist.name && (
                                    <svg width="4" height="4" viewBox="0 0 4 4"><circle cx="2" cy="2" r="2" fill="#00e676" /></svg>
                                  )}
                                  {dist.name}交警大队
                                </span>
                                <span className="text-[#3a6a8a]" style={{ fontSize: '10px' }}>{dist.totalSchools}所</span>
                              </button>
                            ))}
                          </>
                        )}
                      </React.Fragment>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="text-[#4a8cb8] ml-2" style={{ fontSize: '12px' }}>
          {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })}
          {' '}
          {new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}