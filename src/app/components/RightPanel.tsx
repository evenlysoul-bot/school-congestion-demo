import React, { useState, useEffect, useRef } from 'react';
import { SchoolIcon, MonitorIcon } from './Icons';
import { getSchoolsByDrill, type SchoolData } from '../data/mockData';
import { getSchoolProgress } from '../utils/schoolProgress';
import type { DrillState } from '../types';
import * as XLSX from 'xlsx';

interface RightPanelProps {
  onSelectSchool: (school: SchoolData) => void;
  drill: DrillState;
  onSearchResults?: (schools: SchoolData[]) => void;
}

function PanelTitle({ icon, title, extra }: { icon: React.ReactNode; title: string; extra?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-2 pb-1.5" style={{
      borderBottom: '1px solid rgba(0,180,255,0.15)',
    }}>
      {icon}
      <span className="text-[#a0d8ff] tracking-wider" style={{ fontSize: '13px', fontWeight: 500 }}>{title}</span>
      <div className="flex-1" />
      {extra}
      <div className="w-16 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,180,255,0.4))' }} />
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { color: string; bg: string; label: string }> = {
    excellent: { color: '#00e676', bg: 'rgba(0,230,118,0.15)', label: '优秀' },
    standard: { color: '#64b5f6', bg: 'rgba(0,180,255,0.15)', label: '达标' },
    fail: { color: '#ff5252', bg: 'rgba(255,80,80,0.15)', label: '未达标' },
  };
  const c = config[status] || config.fail;
  return (
    <span className="px-1.5 py-0.5 rounded" style={{ color: c.color, background: c.bg, fontSize: '9px' }}>
      {c.label}
    </span>
  );
}

function MiniProgressBar({ progress }: { progress: number }) {
  const color = progress >= 80 ? '#00e676' : progress >= 50 ? '#00b4ff' : progress >= 30 ? '#ff9800' : '#ff5252';
  return (
    <div className="flex items-center gap-1.5 mt-0.5">
      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,20,50,0.8)', border: '1px solid rgba(0,180,255,0.08)' }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, background: color, boxShadow: `0 0 3px ${color}40` }} />
      </div>
      <span style={{ color, fontSize: '9px', fontWeight: 500, minWidth: '24px', textAlign: 'right' }}>{progress}%</span>
    </div>
  );
}

// Fuzzy match: supports matching characters in order (not necessarily contiguous)
function fuzzyMatch(text: string, query: string): boolean {
  if (!query) return true;
  const lower = text.toLowerCase();
  const q = query.toLowerCase();
  // Simple contains check first
  if (lower.includes(q)) return true;
  // Then fuzzy: chars in order
  let qi = 0;
  for (let i = 0; i < lower.length && qi < q.length; i++) {
    if (lower[i] === q[qi]) qi++;
  }
  return qi === q.length;
}

export function RightPanel({ onSelectSchool, drill, onSearchResults }: RightPanelProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState<'index' | 'decline'>('decline');
  const prevSearchRef = useRef('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const schools = getSchoolsByDrill(drill.level, drill.cityName, drill.districtName);

  const filtered = schools
    .filter(s => {
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (searchText && !fuzzyMatch(s.name, searchText) && !s.district.includes(searchText)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'decline') return Math.abs(b.indexChange) - Math.abs(a.indexChange);
      return b.congestionIndex - a.congestionIndex;
    })
    .slice(0, 100);

  // Map linkage on search
  useEffect(() => {
    if (searchText && searchText !== prevSearchRef.current && onSearchResults) {
      onSearchResults(filtered);
    }
    if (!searchText && prevSearchRef.current && onSearchResults) {
      onSearchResults([]);
    }
    prevSearchRef.current = searchText;
  }, [searchText, filtered, onSearchResults]);

  const totalExcellent = schools.filter(s => s.status === 'excellent').length;
  const totalStandard = schools.filter(s => s.status === 'standard').length;
  const totalFail = schools.filter(s => s.status === 'fail').length;

  const statsTitle = drill.level === 'district'
    ? `${drill.districtName}数据统计`
    : drill.level === 'city'
    ? `${drill.cityName}数据统计`
    : '学校数据统计';

  const listTitle = drill.level === 'district'
    ? `${drill.districtName}学校列表`
    : drill.level === 'city'
    ? `${drill.cityName}学校列表`
    : '学校明细列表';

  const handleClearSearch = () => {
    setSearchText('');
  };

  const handleExportExcel = () => {
    const statusLabel = (s: string) => s === 'excellent' ? '优秀' : s === 'standard' ? '达标' : '未达标';
    const rows = filtered.map(s => ({
      '全省排名': s.provinceRank,
      '学校名称': s.name,
      '达标状态': statusLabel(s.status),
      '学校类型': s.type,
      '学生人数': s.studentCount,
      '地市': s.city,
      '区县': s.district,
      '地址': s.address,
      '责任中队': s.squad,
      '负责人': s.responsiblePerson,
      '管控类别': s.trafficOrg,
      '治理进度': getSchoolProgress(s) + '%',
      '拥堵系数': s.congestionIndex.toFixed(2),
      '下降幅度': s.indexChange.toFixed(1) + '%',
      '上学高峰': s.morningPeak,
      '放学高峰': s.afternoonPeak,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    // 设置列宽
    ws['!cols'] = [
      { wch: 8 }, { wch: 20 }, { wch: 8 }, { wch: 8 }, { wch: 8 },
      { wch: 10 }, { wch: 10 }, { wch: 28 }, { wch: 12 }, { wch: 8 },
      { wch: 14 }, { wch: 8 }, { wch: 8 }, { wch: 8 }, { wch: 12 }, { wch: 12 },
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '学校清单');
    XLSX.writeFile(wb, `${listTitle}_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  return (
    <div className="flex flex-col gap-3 h-full overflow-hidden">
      {/* 学校整体统计 */}
      <div className="rounded-lg p-3 border border-[rgba(0,180,255,0.15)]" style={{
        background: 'linear-gradient(180deg, rgba(0,20,50,0.72) 0%, rgba(0,10,30,0.65) 100%)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 0 20px rgba(0,50,120,0.15), inset 0 1px 0 rgba(0,180,255,0.08)',
      }}>
        <PanelTitle icon={<MonitorIcon size={18} />} title={statsTitle} />
        
        <div className="grid grid-cols-3 gap-1.5">
          <button onClick={() => setStatusFilter(statusFilter === 'fail' ? 'all' : 'fail')} className={`text-center px-1 py-2 rounded border transition-all cursor-pointer ${statusFilter === 'fail' ? 'border-[rgba(255,80,80,0.5)]' : 'border-[rgba(255,80,80,0.2)]'}`} style={{ background: statusFilter === 'fail' ? 'rgba(255,80,80,0.15)' : 'rgba(255,80,80,0.06)' }}>
            <div className="text-[#ff5252]" style={{ fontSize: '18px', fontWeight: 600 }}>{totalFail}</div>
            <div className="text-[#ff8a80]" style={{ fontSize: '9px' }}>未达标</div>
          </button>
          <button onClick={() => setStatusFilter(statusFilter === 'standard' ? 'all' : 'standard')} className={`text-center px-1 py-2 rounded border transition-all cursor-pointer ${statusFilter === 'standard' ? 'border-[rgba(0,180,255,0.5)]' : 'border-[rgba(0,180,255,0.2)]'}`} style={{ background: statusFilter === 'standard' ? 'rgba(0,180,255,0.15)' : 'rgba(0,180,255,0.06)' }}>
            <div className="text-[#64b5f6]" style={{ fontSize: '18px', fontWeight: 600 }}>{totalStandard}</div>
            <div className="text-[#64b5f6]" style={{ fontSize: '9px' }}>达标</div>
          </button>
          <button onClick={() => setStatusFilter(statusFilter === 'excellent' ? 'all' : 'excellent')} className={`text-center px-1 py-2 rounded border transition-all cursor-pointer ${statusFilter === 'excellent' ? 'border-[rgba(0,230,118,0.5)]' : 'border-[rgba(0,230,118,0.2)]'}`} style={{ background: statusFilter === 'excellent' ? 'rgba(0,230,118,0.15)' : 'rgba(0,230,118,0.06)' }}>
            <div className="text-[#00e676]" style={{ fontSize: '18px', fontWeight: 600 }}>{totalExcellent}</div>
            <div className="text-[#69f0ae]" style={{ fontSize: '9px' }}>优秀</div>
          </button>
        </div>
      </div>

      {/* 学校列表 */}
      <div className="rounded-lg p-3 border border-[rgba(0,180,255,0.15)] flex-1 overflow-hidden flex flex-col" style={{
        background: 'linear-gradient(180deg, rgba(0,20,50,0.72) 0%, rgba(0,10,30,0.65) 100%)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 0 20px rgba(0,50,120,0.15), inset 0 1px 0 rgba(0,180,255,0.08)',
      }}>
        <PanelTitle
          icon={<SchoolIcon size={18} />}
          title={listTitle}
          extra={
            <button
              onClick={handleExportExcel}
              className="flex items-center gap-1 px-2 py-0.5 rounded border border-[rgba(0,230,118,0.25)] text-[#00e676] hover:bg-[rgba(0,230,118,0.1)] hover:border-[rgba(0,230,118,0.4)] transition-colors cursor-pointer"
              style={{ fontSize: '10px' }}
              title="导出当前学校清单为Excel"
            >
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <path d="M2 9v3h10V9M7 1v8M4 6l3 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              导出
            </button>
          }
        />
        
        {/* 搜索和排序 */}
        <div className="flex items-center gap-2 mb-2">
          <div className="relative flex-1">
            <svg className="absolute left-2 top-1/2 -translate-y-1/2" width="12" height="12" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="#4a8cb8" strokeWidth="1.5" />
              <line x1="11" y1="11" x2="14" y2="14" stroke="#4a8cb8" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="模糊搜索学校名称..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              className="w-full pl-7 pr-7 py-1 rounded border border-[rgba(0,180,255,0.2)] bg-[rgba(0,15,40,0.5)] text-[#a0d8ff] placeholder-[#3a6a8a] outline-none focus:border-[rgba(0,180,255,0.5)] transition-colors"
              style={{ fontSize: '11px' }}
            />
            {searchText && (
              <button
                onClick={handleClearSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#4a8cb8] hover:text-[#a0d8ff] cursor-pointer"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as 'index' | 'decline')}
            className="bg-[rgba(0,15,40,0.5)] border border-[rgba(0,180,255,0.2)] rounded px-2 py-1 text-[#a0d8ff] outline-none cursor-pointer"
            style={{ fontSize: '11px' }}
          >
            <option value="decline" style={{ background: '#0a1628' }}>按下降排序</option>
            <option value="index" style={{ background: '#0a1628' }}>按指数排序</option>
          </select>
        </div>

        {/* 搜索结果提示 */}
        {searchText && (
          <div className="flex items-center gap-1.5 mb-1.5 px-1" style={{ fontSize: '10px' }}>
            <span className="text-[#4a8cb8]">搜索结果：</span>
            <span className="text-[#00b4ff]">{filtered.length}</span>
            <span className="text-[#4a8cb8]">所学校</span>
            {filtered.length > 0 && (
              <span className="text-[#3a6a8a] ml-1">（已定位至地图）</span>
            )}
          </div>
        )}

        {/* 列表 */}
        <div className="overflow-auto flex-1 custom-scrollbar">
          {filtered.map((school) => {
            const progress = getSchoolProgress(school);
            const isExpanded = expandedId === school.id;
            return (
              <div key={school.id} className="border-b border-[rgba(0,180,255,0.05)]">
                {/* 主行 */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : school.id)}
                  className={`flex items-start gap-2 py-1.5 px-2 rounded cursor-pointer transition-colors ${isExpanded ? 'bg-[rgba(0,180,255,0.1)]' : 'hover:bg-[rgba(0,180,255,0.08)]'}`}
                >
                  {/* 展开箭头 */}
                  <svg
                    width="10" height="10" viewBox="0 0 10 10" fill="none"
                    className="flex-shrink-0 mt-1.5 transition-transform"
                    style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
                  >
                    <path d="M3 1l4 4-4 4" stroke="#4a8cb8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[#e0e8f0] truncate" style={{ fontSize: '11px' }}>{school.name}</span>
                      <StatusBadge status={school.status} />
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[#4a8cb8]" style={{ fontSize: '9px' }}>{school.city} · {school.district}</span>
                      <span className="text-[#4a8cb8]" style={{ fontSize: '9px' }}>|</span>
                      <span className="text-[#4a8cb8]" style={{ fontSize: '9px' }}>{school.type}</span>
                    </div>
                    <MiniProgressBar progress={progress} />
                  </div>
                  <div className="text-right flex-shrink-0 pt-0.5">
                    <div className="text-[#a0d8ff]" style={{ fontSize: '12px', fontWeight: 500 }}>{school.congestionIndex.toFixed(2)}</div>
                    <div className={school.indexChange < -20 ? 'text-[#00e676]' : 'text-[#ff5252]'} style={{ fontSize: '10px' }}>
                      {school.indexChange.toFixed(1)}%
                      {school.indexChange < -20 ? ' ↓' : ' ↑'}
                    </div>
                  </div>
                </div>

                {/* 二级看板 */}
                {isExpanded && (
                  <div className="mx-1 mb-2 mt-0.5 rounded-lg overflow-hidden" style={{
                    background: 'rgba(0,15,40,0.85)',
                    border: '1px solid rgba(0,180,255,0.2)',
                    boxShadow: '0 2px 12px rgba(0,60,140,0.2), inset 0 1px 0 rgba(0,180,255,0.06)',
                  }}>
                    {/* 看板头 */}
                    <div className="flex items-center justify-between px-3 py-1.5" style={{
                      background: 'linear-gradient(90deg, rgba(0,60,140,0.25), transparent)',
                      borderBottom: '1px solid rgba(0,180,255,0.1)',
                    }}>
                      <span className="text-[#a0d8ff]" style={{ fontSize: '10px', fontWeight: 500 }}>学校详情</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); onSelectSchool(school); }}
                        className="text-[#00b4ff] hover:text-[#4dc9ff] cursor-pointer flex items-center gap-1 transition-colors"
                        style={{ fontSize: '9px' }}
                      >
                        查看完整详情
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <path d="M1 4h5M4 1.5L6.5 4 4 6.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>

                    {/* 核心指标 */}
                    <div className="grid grid-cols-3 gap-px mx-2 my-2" style={{ background: 'rgba(0,180,255,0.05)' }}>
                      <div className="text-center py-1.5 rounded" style={{ background: 'rgba(0,15,40,0.6)' }}>
                        <div className="text-[#ffd740]" style={{ fontSize: '14px', fontWeight: 600 }}>#{school.provinceRank}</div>
                        <div className="text-[#4a8cb8]" style={{ fontSize: '8px' }}>全省排名</div>
                      </div>
                      <div className="text-center py-1.5 rounded" style={{ background: 'rgba(0,15,40,0.6)' }}>
                        <div className="text-[#a0d8ff]" style={{ fontSize: '14px', fontWeight: 600 }}>{school.studentCount}</div>
                        <div className="text-[#4a8cb8]" style={{ fontSize: '8px' }}>学生人数</div>
                      </div>
                      <div className="text-center py-1.5 rounded" style={{ background: 'rgba(0,15,40,0.6)' }}>
                        <div className="text-[#a0d8ff]" style={{ fontSize: '14px', fontWeight: 600 }}>{school.cityRank}</div>
                        <div className="text-[#4a8cb8]" style={{ fontSize: '8px' }}>市内排名</div>
                      </div>
                    </div>

                    {/* 明细信息 */}
                    <div className="px-3 pb-2 space-y-1">
                      <DetailRow label="学校地址" value={school.address} />
                      <DetailRow label="责任中队" value={school.squad} />
                      <DetailRow label="管控类别" value={school.trafficOrg} />
                      <DetailRow label="负责人" value={school.responsiblePerson} />
                      <DetailRow label="联系电话" value={school.phone} />
                      <DetailRow label="上学高峰" value={school.morningPeak} />
                      <DetailRow label="放学高峰" value={school.afternoonPeak} />
                      <DetailRow label="高峰拥堵时长" value={`上学${school.morningCongestionDuration}分钟 / 放学${school.afternoonCongestionDuration}分钟`} />
                      <DetailRow label="影响长度" value={`${school.impactLength}米`} />
                      <DetailRow label="影响程度" value={`${school.impactDegree.toFixed(2)}`} />
                      <DetailRow label="影响时长" value={`${school.impactDuration}分钟`} />
                      <DetailRow label="治理进度" value={`${progress}%`} highlight={progress >= 80 ? '#00e676' : progress >= 50 ? '#00b4ff' : '#ff9800'} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value, highlight }: { label: string; value: string; highlight?: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[#4a8cb8]" style={{ fontSize: '9px' }}>{label}：</span>
      <span className="text-[#a0d8ff]" style={{ fontSize: '9px', color: highlight }}>{value}</span>
    </div>
  );
}