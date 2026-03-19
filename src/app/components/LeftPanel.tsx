import React, { useState, useMemo } from 'react';
import { DistrictIcon, RankIcon, CongestionIcon } from './Icons';
import { getDistrictsByDrill, getSquadStatsByDistrict, getSchoolsByDrill, type DistrictData, type SchoolData } from '../data/mockData';
import type { DrillState } from '../types';

interface LeftPanelProps {
  drill: DrillState;
  onDrillToDistrict: (districtName: string, cityName: string) => void;
}

function PanelTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-2 pb-1.5" style={{
      borderBottom: '1px solid rgba(0,180,255,0.15)',
    }}>
      {icon}
      <span className="text-[#a0d8ff] tracking-wider" style={{ fontSize: '13px', fontWeight: 500 }}>{title}</span>
      <div className="flex-1" />
      <div className="w-16 h-[1px]" style={{ background: 'linear-gradient(90deg, rgba(0,180,255,0.4), transparent)' }} />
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

// ===== 中队达标视图（区县层级专用） =====
function SquadComplianceView({ drill }: { drill: DrillState }) {
  const [expandedSquad, setExpandedSquad] = useState<string | null>(null);

  const squads = useMemo(() => {
    if (!drill.districtName) return [];
    return getSquadStatsByDistrict(drill.districtName);
  }, [drill.districtName]);

  const schools = useMemo(() => {
    return getSchoolsByDrill(drill.level, drill.cityName, drill.districtName);
  }, [drill.level, drill.cityName, drill.districtName]);

  const totalSquads = squads.length;
  const compliantSquads = squads.filter(s => s.isCompliant).length;
  const excellentSquads = squads.filter(s => s.avgDecline >= 25).length;
  const complianceRate = totalSquads > 0 ? ((compliantSquads / totalSquads) * 100).toFixed(1) : '0.0';

  return (
    <div className="flex flex-col gap-3 h-full overflow-hidden">
      {/* 中队整体概览 */}
      <div className="rounded-lg p-3 border border-[rgba(0,180,255,0.15)]" style={{
        background: 'linear-gradient(180deg, rgba(0,20,50,0.72) 0%, rgba(0,10,30,0.65) 100%)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 0 20px rgba(0,50,120,0.15), inset 0 1px 0 rgba(0,180,255,0.08)',
      }}>
        <PanelTitle
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id="squadIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00b4ff" />
                  <stop offset="100%" stopColor="#00e676" />
                </linearGradient>
              </defs>
              <path d="M12 2L4 7v5c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V7l-8-5z" stroke="url(#squadIconGrad)" strokeWidth="1.5" fill="none" />
              <path d="M9 12l2 2 4-4" stroke="url(#squadIconGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          }
          title={`${drill.districtName}交警大队达标概览`}
        />

        {/* 达标率 + 管辖学校 */}
        <div className="flex items-center justify-between mb-3">
          <div className="text-center flex-1">
            <div className="text-[#6a9ec0]" style={{ fontSize: '10px' }}>中队达标率</div>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-[#00e676]" style={{ fontSize: '24px', fontWeight: 600 }}>{complianceRate}</span>
              <span className="text-[#00e676]" style={{ fontSize: '12px' }}>%</span>
            </div>
            <div className="text-[#4a8cb8]" style={{ fontSize: '10px' }}>
              {compliantSquads}/{totalSquads} 中队达标
            </div>
          </div>
          <div className="w-[1px] h-10 bg-[rgba(0,180,255,0.12)]" />
          <div className="text-center flex-1">
            <div className="text-[#6a9ec0]" style={{ fontSize: '10px' }}>管辖学校</div>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-[#a0d8ff]" style={{ fontSize: '24px', fontWeight: 600 }}>{schools.length}</span>
              <span className="text-[#a0d8ff]" style={{ fontSize: '12px' }}>所</span>
            </div>
            <div className="text-[#4a8cb8]" style={{ fontSize: '10px' }}>
              {schools.filter(s => s.status !== 'fail').length}所达标
            </div>
          </div>
        </div>

        {/* 达标/未达标中队数 */}
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center px-2 py-1.5 rounded border border-[rgba(0,230,118,0.2)]" style={{ background: 'rgba(0,230,118,0.06)' }}>
            <div className="text-[#00e676]" style={{ fontSize: '18px', fontWeight: 600 }}>{compliantSquads}</div>
            <div className="text-[#69f0ae]" style={{ fontSize: '9px' }}>达标中队</div>
          </div>
          <div className="text-center px-2 py-1.5 rounded border border-[rgba(255,215,0,0.2)]" style={{ background: 'rgba(255,215,0,0.06)' }}>
            <div className="text-[#ffd740]" style={{ fontSize: '18px', fontWeight: 600 }}>{excellentSquads}</div>
            <div className="text-[#ffe082]" style={{ fontSize: '9px' }}>优秀中队</div>
          </div>
          <div className="text-center px-2 py-1.5 rounded border border-[rgba(255,82,82,0.2)]" style={{ background: 'rgba(255,82,82,0.06)' }}>
            <div className="text-[#ff5252]" style={{ fontSize: '18px', fontWeight: 600 }}>{totalSquads - compliantSquads}</div>
            <div className="text-[#ff8a80]" style={{ fontSize: '9px' }}>未达标中队</div>
          </div>
        </div>
      </div>

      {/* 各中队明细列表 */}
      <div className="rounded-lg p-3 border border-[rgba(0,180,255,0.15)] flex-1 overflow-hidden flex flex-col" style={{
        background: 'linear-gradient(180deg, rgba(0,20,50,0.72) 0%, rgba(0,10,30,0.65) 100%)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 0 20px rgba(0,50,120,0.15), inset 0 1px 0 rgba(0,180,255,0.08)',
      }}>
        <PanelTitle
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id="listIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00b4ff" />
                  <stop offset="100%" stopColor="#64b5f6" />
                </linearGradient>
              </defs>
              <rect x="3" y="4" width="18" height="16" rx="2" stroke="url(#listIconGrad)" strokeWidth="1.5" fill="none" />
              <line x1="7" y1="9" x2="17" y2="9" stroke="url(#listIconGrad)" strokeWidth="1" />
              <line x1="7" y1="13" x2="17" y2="13" stroke="url(#listIconGrad)" strokeWidth="1" />
              <line x1="7" y1="17" x2="13" y2="17" stroke="url(#listIconGrad)" strokeWidth="1" />
            </svg>
          }
          title="各中队达标明细"
        />

        <div className="overflow-auto flex-1 custom-scrollbar">
          {squads.map((squad) => {
            const isExpanded = expandedSquad === squad.name;
            const squadSchools = schools.filter(s => s.squad === squad.name);
            const compRate = ((squad.totalSchools - squad.failSchools) / squad.totalSchools * 100).toFixed(0);

            return (
              <div key={squad.name} className="mb-1.5">
                {/* 中队卡片 */}
                <div
                  onClick={() => setExpandedSquad(isExpanded ? null : squad.name)}
                  className={`rounded-lg px-3 py-2.5 cursor-pointer transition-all border ${
                    isExpanded
                      ? 'border-[rgba(0,180,255,0.4)] bg-[rgba(0,180,255,0.08)]'
                      : 'border-[rgba(0,180,255,0.1)] hover:border-[rgba(0,180,255,0.25)] hover:bg-[rgba(0,180,255,0.04)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{
                        background: squad.isCompliant ? '#00e676' : '#ff5252',
                        boxShadow: `0 0 6px ${squad.isCompliant ? 'rgba(0,230,118,0.6)' : 'rgba(255,82,82,0.6)'}`,
                      }} />
                      <span className="text-[#e0e8f0]" style={{ fontSize: '12px', fontWeight: 500 }}>{squad.name}</span>
                      <span className={`px-1.5 py-0.5 rounded ${squad.isCompliant ? 'text-[#00e676]' : 'text-[#ff5252]'}`} style={{
                        fontSize: '9px',
                        background: squad.isCompliant ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
                      }}>
                        {squad.isCompliant ? '达标' : '未达标'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[#4a8cb8]" style={{ fontSize: '10px' }}>{squad.responsiblePerson}</span>
                      <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                        <path d="M2 4l3 3 3-3" stroke="#4a8cb8" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>

                  {/* 数据行 */}
                  <div className="flex items-center gap-3" style={{ fontSize: '10px' }}>
                    <span className="text-[#4a8cb8]">管辖 <span className="text-[#a0d8ff]">{squad.totalSchools}</span>所</span>
                    <span className="text-[#4a8cb8]">达标率 <span className="text-[#00e676]">{compRate}%</span></span>
                    <span className="text-[#4a8cb8]">下降 <span className="text-[#ffd740]">{squad.avgDecline}%</span></span>
                    <span className="text-[#4a8cb8]">未达标 <span className="text-[#ff5252]">{squad.failSchools}</span></span>
                  </div>

                  {/* 进度条 */}
                  <div className="mt-1.5 h-[3px] rounded-full overflow-hidden" style={{ background: 'rgba(0,20,50,0.6)' }}>
                    <div className="h-full rounded-full flex">
                      {squad.excellentSchools > 0 && (
                        <div style={{ width: `${(squad.excellentSchools / squad.totalSchools) * 100}%`, background: '#00e676' }} />
                      )}
                      {squad.standardSchools > 0 && (
                        <div style={{ width: `${(squad.standardSchools / squad.totalSchools) * 100}%`, background: '#64b5f6' }} />
                      )}
                      {squad.failSchools > 0 && (
                        <div style={{ width: `${(squad.failSchools / squad.totalSchools) * 100}%`, background: '#ff5252' }} />
                      )}
                    </div>
                  </div>
                </div>

                {/* 展开时显示下属学校 */}
                {isExpanded && (
                  <div className="ml-3 mt-1 pl-2 border-l-2 border-[rgba(0,180,255,0.15)]">
                    {squadSchools.map(school => (
                      <div
                        key={school.id}
                        className="flex items-center gap-2 py-1 px-2 rounded hover:bg-[rgba(0,180,255,0.08)] transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[#c0d8e8] truncate" style={{ fontSize: '10px' }}>{school.name}</span>
                            <StatusBadge status={school.status} />
                          </div>
                          <div className="text-[#3a6a8a]" style={{ fontSize: '8px' }}>{school.type} · {school.trafficOrg}</div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-[#a0d8ff]" style={{ fontSize: '10px', fontWeight: 500 }}>{school.congestionIndex.toFixed(2)}</div>
                          <div className={school.indexChange < -20 ? 'text-[#00e676]' : 'text-[#ff5252]'} style={{ fontSize: '9px' }}>
                            {school.indexChange.toFixed(1)}%
                          </div>
                        </div>
                      </div>
                    ))}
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

// ===== 区县达标分析（省/市层级） =====
function DistrictComplianceView({ drill, onDrillToDistrict }: LeftPanelProps) {
  const districts = getDistrictsByDrill(drill.level, drill.cityName, drill.districtName);
  const compliantDistricts = districts.filter(d => d.isCompliant);
  const nonCompliantDistricts = districts.filter(d => !d.isCompliant);
  const excellentDistricts = compliantDistricts.filter(d => d.avgDecline >= 25);
  const districtComplianceRate = districts.length > 0
    ? (compliantDistricts.length / districts.length * 100).toFixed(1)
    : '0.0';

  const sortedNonCompliant = [...nonCompliantDistricts].sort((a, b) => b.failSchools - a.failSchools);
  const sortedCompliant = [...compliantDistricts].sort((a, b) => b.avgDecline - a.avgDecline);

  const panelLabel = drill.level === 'city'
    ? `${drill.cityName}区县达标分析`
    : '区县达标分析';

  const handleDistrictClick = (d: DistrictData) => {
    if (drill.level !== 'district') {
      const cityName = d.city || drill.cityName || '';
      if (cityName) {
        onDrillToDistrict(d.name, cityName);
      }
    }
  };

  return (
    <div className="flex flex-col gap-3 h-full overflow-hidden">
      {/* 区县达标分析 */}
      <div className="rounded-lg p-3 border border-[rgba(0,180,255,0.15)]" style={{
        background: 'linear-gradient(180deg, rgba(0,20,50,0.72) 0%, rgba(0,10,30,0.65) 100%)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 0 20px rgba(0,50,120,0.15), inset 0 1px 0 rgba(0,180,255,0.08)',
      }}>
        <PanelTitle icon={<DistrictIcon size={18} />} title={panelLabel} />
        
        {/* 主指标 */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="text-center">
            <div className="text-[#6a9ec0]" style={{ fontSize: '11px' }}>区县达标比例</div>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-[#00e676]" style={{ fontSize: '26px', fontWeight: 600 }}>{districtComplianceRate}</span>
              <span className="text-[#00e676]" style={{ fontSize: '12px' }}>%</span>
            </div>
            <div className="text-[#4a8cb8]" style={{ fontSize: '10px' }}>
              {compliantDistricts.length}/{districts.length} 区县
            </div>
          </div>
        </div>

        {/* 三个子指标 */}
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center px-2 py-2 rounded border border-[rgba(255,82,82,0.2)]" style={{ background: 'rgba(255,82,82,0.06)' }}>
            <div className="text-[#ff5252]" style={{ fontSize: '20px', fontWeight: 600 }}>{nonCompliantDistricts.length}</div>
            <div className="text-[#ff8a80]" style={{ fontSize: '10px' }}>未达标</div>
          </div>
          <div className="text-center px-2 py-2 rounded border border-[rgba(0,230,118,0.2)]" style={{ background: 'rgba(0,230,118,0.06)' }}>
            <div className="text-[#00e676]" style={{ fontSize: '20px', fontWeight: 600 }}>{compliantDistricts.length}</div>
            <div className="text-[#69f0ae]" style={{ fontSize: '10px' }}>达标区县</div>
          </div>
          <div className="text-center px-2 py-2 rounded border border-[rgba(0,230,118,0.2)]" style={{ background: 'rgba(0,230,118,0.06)' }}>
            <div className="text-[#69f0ae]" style={{ fontSize: '20px', fontWeight: 600 }}>{excellentDistricts.length}</div>
            <div className="text-[#00e676]" style={{ fontSize: '10px' }}>优秀区县</div>
          </div>
        </div>
      </div>

      {/* 未达标区县分析 */}
      <div className="rounded-lg p-3 border border-[rgba(0,180,255,0.15)] flex-1 overflow-hidden flex flex-col" style={{
        background: 'linear-gradient(180deg, rgba(0,20,50,0.72) 0%, rgba(0,10,30,0.65) 100%)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 0 20px rgba(0,50,120,0.15), inset 0 1px 0 rgba(0,180,255,0.08)',
      }}>
        <PanelTitle icon={<CongestionIcon size={18} />} title="未达标区县分析" />
        
        <div className="overflow-auto flex-1 custom-scrollbar" style={{ maxHeight: '200px' }}>
          {sortedNonCompliant.length === 0 ? (
            <div className="text-center py-4 text-[#3a6a8a]" style={{ fontSize: '12px' }}>
              无未达标区县
            </div>
          ) : (
            <table className="w-full" style={{ fontSize: '10px' }}>
              <thead>
                <tr className="text-[#4a8cb8]">
                  <th className="text-left py-1 px-1 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>区县</th>
                  <th className="text-left py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>地市</th>
                  <th className="text-center py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>未达标</th>
                  <th className="text-center py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>监测</th>
                  <th className="text-center py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>达标</th>
                  <th className="text-center py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>优秀</th>
                  <th className="text-center py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>下降%</th>
                </tr>
              </thead>
              <tbody>
                {sortedNonCompliant.map((d, i) => (
                  <tr
                    key={`nc-${d.name}-${i}`}
                    className="border-t border-[rgba(0,180,255,0.06)] hover:bg-[rgba(0,180,255,0.08)] transition-colors cursor-pointer"
                    onClick={() => handleDistrictClick(d)}
                  >
                    <td className="py-1 px-1 text-[#e0e8f0]">{d.name}</td>
                    <td className="py-1 px-0.5 text-[#7ab8e0]">{d.city}</td>
                    <td className="text-center py-1 px-0.5 text-[#ff5252]">{d.failSchools}</td>
                    <td className="text-center py-1 px-0.5 text-[#a0d8ff]">{d.totalSchools}</td>
                    <td className="text-center py-1 px-0.5 text-[#64b5f6]">{d.standardSchools}</td>
                    <td className="text-center py-1 px-0.5 text-[#00e676]">{d.excellentSchools}</td>
                    <td className="text-center py-1 px-0.5 text-[#ffd740]">{d.avgDecline.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* 达标区县排名 */}
      <div className="rounded-lg p-3 border border-[rgba(0,180,255,0.15)] flex-1 overflow-hidden flex flex-col" style={{
        background: 'linear-gradient(180deg, rgba(0,20,50,0.72) 0%, rgba(0,10,30,0.65) 100%)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 0 20px rgba(0,50,120,0.15), inset 0 1px 0 rgba(0,180,255,0.08)',
      }}>
        <PanelTitle icon={<RankIcon size={18} />} title="达标区县排名" />
        
        <div className="overflow-auto flex-1 custom-scrollbar" style={{ maxHeight: '200px' }}>
          {sortedCompliant.length === 0 ? (
            <div className="text-center py-4 text-[#3a6a8a]" style={{ fontSize: '12px' }}>暂无达标区县</div>
          ) : (
            <table className="w-full" style={{ fontSize: '10px' }}>
              <thead>
                <tr className="text-[#4a8cb8]">
                  <th className="text-center py-1 px-0.5 sticky top-0 w-6" style={{ background: 'rgba(0,12,35,0.95)' }}>#</th>
                  <th className="text-left py-1 px-1 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>区县</th>
                  <th className="text-left py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>地市</th>
                  <th className="text-center py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>下降%</th>
                  <th className="text-center py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>监测</th>
                  <th className="text-center py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>达标</th>
                  <th className="text-center py-1 px-0.5 sticky top-0" style={{ background: 'rgba(0,12,35,0.95)' }}>优秀</th>
                </tr>
              </thead>
              <tbody>
                {sortedCompliant.map((d, i) => (
                  <tr
                    key={`c-${d.name}-${i}`}
                    className="border-t border-[rgba(0,180,255,0.06)] hover:bg-[rgba(0,180,255,0.08)] transition-colors cursor-pointer"
                    onClick={() => handleDistrictClick(d)}
                  >
                    <td className="text-center py-1 px-0.5">
                      {i < 3 ? (
                        <span className="inline-flex items-center justify-center w-4 h-4 rounded-full" style={{
                          background: i === 0 ? 'linear-gradient(135deg, #ffd740, #ff9100)' : i === 1 ? 'linear-gradient(135deg, #b0bec5, #78909c)' : 'linear-gradient(135deg, #ffab40, #e65100)',
                          fontSize: '9px',
                          color: '#0a1628',
                          fontWeight: 700,
                        }}>{i + 1}</span>
                      ) : (
                        <span className="text-[#4a8cb8]">{i + 1}</span>
                      )}
                    </td>
                    <td className="py-1 px-1 text-[#e0e8f0]">{d.name}</td>
                    <td className="py-1 px-0.5 text-[#7ab8e0]">{d.city}</td>
                    <td className="text-center py-1 px-0.5 text-[#00e676]">{d.avgDecline.toFixed(1)}</td>
                    <td className="text-center py-1 px-0.5 text-[#a0d8ff]">{d.totalSchools}</td>
                    <td className="text-center py-1 px-0.5 text-[#64b5f6]">{d.standardSchools}</td>
                    <td className="text-center py-1 px-0.5 text-[#00e676]">{d.excellentSchools}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

// ===== 主组件 =====
export function LeftPanel({ drill, onDrillToDistrict }: LeftPanelProps) {
  // 区县层级：显示中队达标视图
  if (drill.level === 'district' && drill.districtName) {
    return <SquadComplianceView drill={drill} />;
  }

  // 省/市层级：显示区县达标分析
  return <DistrictComplianceView drill={drill} onDrillToDistrict={onDrillToDistrict} />;
}