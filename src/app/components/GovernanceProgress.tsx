import React, { useState, useMemo } from 'react';
import { type SchoolData } from '../data/mockData';

// 10个治理进度节点定义
const MILESTONES = [
  {
    percent: 10,
    title: '基础信息采集',
    description: '完成基础信息的采集工作。（以录入民生实事系统为准）',
  },
  {
    percent: 20,
    title: '高峰护学岗落实',
    description: '落实上下学高峰护学岗，确保"一校一警"。（以现场照片或视频监控回放为准）',
  },
  {
    percent: 30,
    title: '一校一策方案设计',
    description: '完成"一校一策"交通拥堵综合治理方案设计。（以方案文稿为准）',
  },
  {
    percent: 40,
    title: '"六必上"设施开工',
    description: '学校门口道路"六必上"设施（限速标志、警示标志、过街设施、隔离设施、速度控制设施、监控设施）开工建设（以现场照片为准），已建设"校内接送"系统未启用的学校完成安全评价和改造设计。（以相关资料为准）',
  },
  {
    percent: 50,
    title: '治理工程前期准备',
    description: '"一校一策"交通拥堵综合治理工程完成前期相关要素准备。（以相关资料为准，包括：场地、资金、施工力量等）',
  },
  {
    percent: 60,
    title: '"六必上"设施完成',
    description: '学校门口道路完成"六必上"设施（限速标志、警示标志、过街设施、隔离设施、速度控制设施、监控设施）的设置（以现场照片为准）。计划开通定制公交送学专线的学校，完成路线踏勘和设计。（以相关资料为准）',
  },
  {
    percent: 70,
    title: '治理工程实质性开工',
    description: '"一校一策"交通拥堵综合治理工程进入实质性开工。（以现场照片为准）',
  },
  {
    percent: 80,
    title: '治理工程进度超50%',
    description: '"一校一策"交通拥堵综合治理工程进度超50%（以工程量计量资料为准），已建设"校内接送"系统的学校"校内接送"启用（以现场照片为准），计划开通定制公交送学专线的学校按计划开通线路。（以现场照片为准）',
  },
  {
    percent: 90,
    title: '治理工程全部完成',
    description: '"一校一策"交通拥堵综合治理工程全部完成。（以工程验收资料为准）',
  },
  {
    percent: 100,
    title: '全部完成并达标',
    description: '完成以上所有工作，且经评价对周边路网影响程度下降20%以上。（以大数据评价结果为准）',
  },
];

// 滞后原因选项
const DELAY_REASONS = [
  '资金原因', '场地原因', '招投标原因', '汛期原因', '自然灾害原因',
  '国家政策原因', '项目调整原因', '审批进度原因', '项目规划变更原因',
  '政策处理原因', '季节原因', '不利气候原因', '周边项目施工影响', '设计方案变更原因',
];

// 模拟材料数据
const MATERIAL_TYPES = [
  { type: 'xlsx', icon: '📊', label: '表格' },
  { type: 'pdf', icon: '📄', label: 'PDF' },
  { type: 'jpg', icon: '📷', label: '照片' },
  { type: 'mp4', icon: '🎬', label: '视频' },
];

interface MaterialItem {
  name: string;
  type: string;
  icon: string;
  date: string;
  size: string;
}

interface MilestoneData {
  percent: number;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'delayed' | 'pending';
  completedDate?: string;
  materials: MaterialItem[];
  delayReason?: string;
  delayDescription?: string;
}

// 根据学校数据生成模拟进度
function generateProgressData(school: SchoolData): { currentProgress: number; milestones: MilestoneData[] } {
  // 基于学校的下降比例和排名来决定进度
  const decline = Math.abs(school.indexChange);
  // 用 hash 保证同一学校每次结果一致
  const hash = school.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  
  // 进度与下降比例正相关，但有随机性
  let progressBase = Math.floor(decline * 1.8 + (hash % 20));
  progressBase = Math.min(100, Math.max(0, progressBase));
  // 取整到10的倍数
  const currentProgress = Math.floor(progressBase / 10) * 10;

  const materialTemplates: Record<number, MaterialItem[]> = {
    10: [
      { name: '基础信息采集表.xlsx', type: 'xlsx', icon: '📊', date: '2025-09-15', size: '256KB' },
      { name: '民生实事系统录入截图.jpg', type: 'jpg', icon: '📷', date: '2025-09-15', size: '1.2MB' },
    ],
    20: [
      { name: '护学岗现场照片_上学.jpg', type: 'jpg', icon: '📷', date: '2025-10-08', size: '2.1MB' },
      { name: '护学岗现场照片_放学.jpg', type: 'jpg', icon: '📷', date: '2025-10-08', size: '1.8MB' },
      { name: '视频监控回放_20251008.mp4', type: 'mp4', icon: '🎬', date: '2025-10-08', size: '45MB' },
    ],
    30: [
      { name: '一校一策治理方案.pdf', type: 'pdf', icon: '📄', date: '2025-11-20', size: '3.5MB' },
      { name: '方案评审意见.pdf', type: 'pdf', icon: '📄', date: '2025-11-25', size: '890KB' },
    ],
    40: [
      { name: '六必上设施施工现场_01.jpg', type: 'jpg', icon: '📷', date: '2025-12-10', size: '2.3MB' },
      { name: '六必上设施施工现场_02.jpg', type: 'jpg', icon: '📷', date: '2025-12-10', size: '1.9MB' },
      { name: '校内接送安全评价报告.pdf', type: 'pdf', icon: '📄', date: '2025-12-15', size: '4.2MB' },
    ],
    50: [
      { name: '前期要素准备清单.xlsx', type: 'xlsx', icon: '📊', date: '2026-01-10', size: '180KB' },
      { name: '资金到位证明.pdf', type: 'pdf', icon: '📄', date: '2026-01-12', size: '520KB' },
      { name: '施工力量安排表.xlsx', type: 'xlsx', icon: '📊', date: '2026-01-15', size: '95KB' },
    ],
    60: [
      { name: '六必上设施完工照片_限速标志.jpg', type: 'jpg', icon: '📷', date: '2026-02-01', size: '1.5MB' },
      { name: '六必上设施完工照片_过街设施.jpg', type: 'jpg', icon: '📷', date: '2026-02-01', size: '1.7MB' },
      { name: '六必上设施完工照片_隔离设施.jpg', type: 'jpg', icon: '📷', date: '2026-02-01', size: '2.0MB' },
      { name: '定制公交路线踏勘报告.pdf', type: 'pdf', icon: '📄', date: '2026-02-05', size: '2.8MB' },
    ],
    70: [
      { name: '治理工程开工现场_01.jpg', type: 'jpg', icon: '📷', date: '2026-02-20', size: '2.5MB' },
      { name: '治理工程开工现场_02.jpg', type: 'jpg', icon: '📷', date: '2026-02-20', size: '2.1MB' },
      { name: '开工进展视频.mp4', type: 'mp4', icon: '🎬', date: '2026-02-20', size: '38MB' },
    ],
    80: [
      { name: '工程量计量资料.pdf', type: 'pdf', icon: '📄', date: '2026-03-01', size: '5.6MB' },
      { name: '校内接送启用现场.jpg', type: 'jpg', icon: '📷', date: '2026-03-05', size: '1.8MB' },
      { name: '定制公交送学专线运行照片.jpg', type: 'jpg', icon: '📷', date: '2026-03-08', size: '1.6MB' },
    ],
    90: [
      { name: '工程验收报告.pdf', type: 'pdf', icon: '📄', date: '2026-03-15', size: '8.2MB' },
      { name: '竣工现场照片.jpg', type: 'jpg', icon: '📷', date: '2026-03-15', size: '3.1MB' },
      { name: '验收视频.mp4', type: 'mp4', icon: '🎬', date: '2026-03-15', size: '52MB' },
    ],
    100: [
      { name: '大数据评价报告.pdf', type: 'pdf', icon: '📄', date: '2026-03-18', size: '6.8MB' },
      { name: '影响程度下降分析.xlsx', type: 'xlsx', icon: '📊', date: '2026-03-18', size: '320KB' },
    ],
  };

  // 判断是否有滞后节点
  const expectedProgress = Math.min(100, Math.floor((Date.now() - new Date('2025-09-01').getTime()) / (1000 * 60 * 60 * 24 * 18)) * 10);
  const isDelayed = currentProgress < expectedProgress && currentProgress < 100;

  const milestones: MilestoneData[] = MILESTONES.map((ms, idx) => {
    const isCompleted = ms.percent <= currentProgress;
    const isCurrent = ms.percent === currentProgress + 10;
    const isDelayedNode = isCurrent && isDelayed;

    let status: MilestoneData['status'] = 'pending';
    if (isCompleted) status = 'completed';
    else if (isDelayedNode) status = 'delayed';
    else if (isCurrent) status = 'current';

    const completedDate = isCompleted ? materialTemplates[ms.percent]?.[0]?.date : undefined;
    const materials = isCompleted ? (materialTemplates[ms.percent] || []) : [];

    let delayReason: string | undefined;
    let delayDescription: string | undefined;
    if (isDelayedNode) {
      const reasonIdx = (hash + idx) % DELAY_REASONS.length;
      delayReason = DELAY_REASONS[reasonIdx];
      delayDescription = `因${delayReason}，该节点工作进展滞后，预计延期${((hash % 3) + 1) * 15}天完成。目前正在积极协调解决中。`;
    }

    return {
      ...ms,
      status,
      completedDate,
      materials,
      delayReason,
      delayDescription,
    };
  });

  return { currentProgress, milestones };
}

// 材料预览弹窗
function MaterialPreview({ material, onClose }: { material: MaterialItem; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.7)' }} onClick={onClose}>
      <div className="rounded-lg border border-[rgba(0,180,255,0.3)] p-6" style={{
        background: 'rgba(5,15,40,0.98)',
        boxShadow: '0 0 40px rgba(0,100,200,0.3)',
        minWidth: '400px',
        maxWidth: '600px',
      }} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-[#a0d8ff]" style={{ fontSize: '14px', fontWeight: 500 }}>材料预览</span>
          <button onClick={onClose} className="text-[#4a8cb8] hover:text-[#a0d8ff] transition-colors cursor-pointer">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="flex flex-col items-center gap-4">
          {material.type === 'jpg' && (
            <div className="w-full h-48 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,30,60,0.5)', border: '1px dashed rgba(0,180,255,0.2)' }}>
              <div className="text-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mx-auto mb-2">
                  <rect x="2" y="3" width="20" height="18" rx="2" stroke="#4a8cb8" strokeWidth="1.5" />
                  <circle cx="8.5" cy="10.5" r="2.5" stroke="#00b4ff" strokeWidth="1.5" />
                  <path d="M22 16l-5.293-5.293a1 1 0 00-1.414 0L10 16" stroke="#00b4ff" strokeWidth="1.5" />
                  <path d="M16 20l-3.293-3.293a1 1 0 00-1.414 0L2 26" stroke="#4a8cb8" strokeWidth="1.5" />
                </svg>
                <div className="text-[#4a8cb8]" style={{ fontSize: '11px' }}>图片预览区域</div>
              </div>
            </div>
          )}
          {material.type === 'mp4' && (
            <div className="w-full h-48 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,30,60,0.5)', border: '1px dashed rgba(0,180,255,0.2)' }}>
              <div className="text-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mx-auto mb-2">
                  <rect x="2" y="3" width="20" height="18" rx="2" stroke="#4a8cb8" strokeWidth="1.5" />
                  <path d="M10 8.5v7l6-3.5-6-3.5z" fill="#00b4ff" />
                </svg>
                <div className="text-[#4a8cb8]" style={{ fontSize: '11px' }}>视频预览区域</div>
              </div>
            </div>
          )}
          {(material.type === 'pdf' || material.type === 'xlsx') && (
            <div className="w-full h-48 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,30,60,0.5)', border: '1px dashed rgba(0,180,255,0.2)' }}>
              <div className="text-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mx-auto mb-2">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke="#4a8cb8" strokeWidth="1.5" />
                  <path d="M14 2v6h6" stroke="#00b4ff" strokeWidth="1.5" />
                  <line x1="8" y1="13" x2="16" y2="13" stroke="#4a8cb8" strokeWidth="1" />
                  <line x1="8" y1="17" x2="14" y2="17" stroke="#4a8cb8" strokeWidth="1" />
                </svg>
                <div className="text-[#4a8cb8]" style={{ fontSize: '11px' }}>文件预览区域</div>
              </div>
            </div>
          )}
          <div className="w-full">
            <div className="text-[#e0e8f0]" style={{ fontSize: '13px', fontWeight: 500 }}>{material.name}</div>
            <div className="flex gap-4 mt-1" style={{ fontSize: '11px' }}>
              <span className="text-[#4a8cb8]">上传时间：{material.date}</span>
              <span className="text-[#4a8cb8]">文件大小：{material.size}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GovernanceProgress({ school }: { school: SchoolData }) {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [previewMaterial, setPreviewMaterial] = useState<MaterialItem | null>(null);

  const { currentProgress, milestones } = useMemo(() => generateProgressData(school), [school]);

  const statusColors = {
    completed: { dot: '#00e676', line: '#00e676', bg: 'rgba(0,230,118,0.1)', border: 'rgba(0,230,118,0.3)' },
    current: { dot: '#00b4ff', line: '#00b4ff', bg: 'rgba(0,180,255,0.1)', border: 'rgba(0,180,255,0.3)' },
    delayed: { dot: '#ff9800', line: '#ff9800', bg: 'rgba(255,152,0,0.1)', border: 'rgba(255,152,0,0.3)' },
    pending: { dot: '#3a5a7a', line: '#1a3050', bg: 'transparent', border: 'rgba(0,180,255,0.08)' },
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <div className="w-1 h-4 rounded" style={{ background: 'linear-gradient(180deg, #00b4ff, #0055aa)' }} />
        <span className="text-[#00b4ff]" style={{ fontSize: '14px', fontWeight: 500 }}>治理进度</span>
        <span className="text-[#4a8cb8]" style={{ fontSize: '12px' }}>
          当前进度
        </span>
        <span className="text-[#00e676]" style={{ fontSize: '16px', fontWeight: 600 }}>{currentProgress}%</span>
      </div>

      {/* 总进度条 */}
      <div className="mb-3 px-1">
        <div className="relative h-5 rounded-full overflow-hidden" style={{ background: 'rgba(0,20,50,0.8)', border: '1px solid rgba(0,180,255,0.15)' }}>
          {/* 进度填充 */}
          <div className="absolute inset-y-0 left-0 rounded-full transition-all duration-500" style={{
            width: `${currentProgress}%`,
            background: currentProgress >= 100
              ? 'linear-gradient(90deg, #00c853, #00e676)'
              : 'linear-gradient(90deg, #0055aa, #00b4ff)',
            boxShadow: `0 0 12px ${currentProgress >= 100 ? 'rgba(0,230,118,0.5)' : 'rgba(0,180,255,0.4)'}`,
          }} />
          {/* 刻度线 */}
          {[10, 20, 30, 40, 50, 60, 70, 80, 90].map(p => (
            <div key={p} className="absolute top-0 bottom-0 w-px" style={{
              left: `${p}%`,
              background: p <= currentProgress ? 'rgba(255,255,255,0.2)' : 'rgba(0,180,255,0.1)',
            }} />
          ))}
          {/* 百分比标签 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white" style={{ fontSize: '11px', fontWeight: 600, textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
              {currentProgress}%
            </span>
          </div>
        </div>
        {/* 刻度标签 */}
        <div className="flex justify-between mt-1 px-0.5">
          {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(p => (
            <span key={p} className={p <= currentProgress ? 'text-[#64b5f6]' : 'text-[#2a4a6a]'} style={{ fontSize: '8px' }}>
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* 里程碑时间线 */}
      <div className="space-y-0">
        {milestones.map((ms, idx) => {
          const colors = statusColors[ms.status];
          const isExpanded = expandedIdx === idx;
          const isClickable = ms.status === 'completed' || ms.status === 'delayed';

          return (
            <div key={ms.percent}>
              {/* 节点行 */}
              <div
                className={`flex items-start gap-2 py-1 px-1.5 rounded-lg transition-all ${isClickable ? 'cursor-pointer hover:bg-[rgba(0,180,255,0.06)]' : ''}`}
                style={{ background: isExpanded ? colors.bg : 'transparent' }}
                onClick={() => isClickable && setExpandedIdx(isExpanded ? null : idx)}
              >
                {/* 左侧时间线 */}
                <div className="flex flex-col items-center flex-shrink-0" style={{ width: '20px' }}>
                  {/* 节点圆点 */}
                  <div className="relative flex items-center justify-center" style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    border: `2px solid ${colors.dot}`,
                    background: ms.status === 'completed' ? colors.dot : 'rgba(5,15,40,0.9)',
                    boxShadow: ms.status !== 'pending' ? `0 0 8px ${colors.dot}40` : 'none',
                  }}>
                    {ms.status === 'completed' && (
                      <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2.5 2.5L8 3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    {ms.status === 'current' && (
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: colors.dot, boxShadow: `0 0 6px ${colors.dot}` }} />
                    )}
                    {ms.status === 'delayed' && (
                      <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                        <path d="M5 2v4M5 7.5v.5" stroke="#ff9800" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    )}
                  </div>
                  {/* 连接线 */}
                  {idx < milestones.length - 1 && (
                    <div className="flex-1" style={{
                      width: '2px',
                      minHeight: '8px',
                      background: milestones[idx + 1].status !== 'pending' ? statusColors[milestones[idx + 1].status].line : '#1a3050',
                      opacity: 0.5,
                    }} />
                  )}
                </div>

                {/* 右侧内容 */}
                <div className="flex-1 min-w-0 -mt-0.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-1 py-0 rounded" style={{
                      fontSize: '9px',
                      fontWeight: 600,
                      color: colors.dot,
                      background: `${colors.dot}15`,
                      border: `1px solid ${colors.dot}30`,
                    }}>
                      {ms.percent}%
                    </span>
                    <span className={ms.status === 'pending' ? 'text-[#3a5a7a]' : 'text-[#e0e8f0]'} style={{ fontSize: '11px', fontWeight: 500 }}>
                      {ms.title}
                    </span>
                    {ms.status === 'completed' && ms.completedDate && (
                      <span className="text-[#4a8cb8]" style={{ fontSize: '10px' }}>
                        {ms.completedDate}
                      </span>
                    )}
                    {ms.status === 'delayed' && (
                      <span className="px-1.5 py-0.5 rounded text-[#ff9800]" style={{
                        fontSize: '9px',
                        background: 'rgba(255,152,0,0.1)',
                        border: '1px solid rgba(255,152,0,0.3)',
                      }}>
                        滞后
                      </span>
                    )}
                    {isClickable && (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`}>
                        <path d="M3 1.5l4 3.5-4 3.5" stroke="#4a8cb8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <div className={ms.status === 'pending' ? 'text-[#2a4a6a]' : 'text-[#6a9ec0]'} style={{ fontSize: '9px', lineHeight: '14px', marginTop: '1px' }}>
                    {ms.description}
                  </div>
                </div>
              </div>

              {/* 展开详情 */}
              {isExpanded && (
                <div className="ml-8 mr-1.5 mb-1 rounded-lg p-2" style={{
                  background: 'rgba(0,15,40,0.6)',
                  border: `1px solid ${colors.border}`,
                }}>
                  {/* 已提交材料 */}
                  {ms.materials.length > 0 && (
                    <div className="mb-2">
                      <div className="text-[#a0d8ff] mb-2" style={{ fontSize: '11px', fontWeight: 500 }}>
                        已提交材料 ({ms.materials.length})
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {ms.materials.map((mat, mIdx) => (
                          <div
                            key={mIdx}
                            className="flex items-center gap-2 px-2.5 py-2 rounded cursor-pointer transition-all hover:bg-[rgba(0,180,255,0.1)]"
                            style={{
                              background: 'rgba(0,20,50,0.5)',
                              border: '1px solid rgba(0,180,255,0.1)',
                            }}
                            onClick={(e) => { e.stopPropagation(); setPreviewMaterial(mat); }}
                          >
                            <span style={{ fontSize: '16px' }}>{mat.icon}</span>
                            <div className="flex-1 min-w-0">
                              <div className="text-[#a0d8ff] truncate" style={{ fontSize: '10px' }}>{mat.name}</div>
                              <div className="text-[#3a6a8a]" style={{ fontSize: '9px' }}>{mat.date} | {mat.size}</div>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="flex-shrink-0">
                              <path d="M2 8.5v1.5h8v-1.5M6 1.5v6M3.5 5L6 7.5 8.5 5" stroke="#4a8cb8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 滞后原因 */}
                  {ms.status === 'delayed' && ms.delayReason && (
                    <div className="mt-2 p-2.5 rounded" style={{
                      background: 'rgba(255,152,0,0.06)',
                      border: '1px solid rgba(255,152,0,0.2)',
                    }}>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M6 1L1 10h10L6 1z" stroke="#ff9800" strokeWidth="1" strokeLinejoin="round" />
                          <path d="M6 4.5v2.5M6 8.5v.5" stroke="#ff9800" strokeWidth="1" strokeLinecap="round" />
                        </svg>
                        <span className="text-[#ff9800]" style={{ fontSize: '11px', fontWeight: 500 }}>滞后原因</span>
                      </div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="px-1.5 py-0.5 rounded text-[#ffb74d]" style={{
                          fontSize: '10px',
                          background: 'rgba(255,152,0,0.15)',
                          border: '1px solid rgba(255,152,0,0.2)',
                        }}>
                          {ms.delayReason}
                        </span>
                      </div>
                      <div className="text-[#c0956a]" style={{ fontSize: '10px', lineHeight: '16px' }}>
                        {ms.delayDescription}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 材料预览弹窗 */}
      {previewMaterial && (
        <MaterialPreview material={previewMaterial} onClose={() => setPreviewMaterial(null)} />
      )}
    </div>
  );
}