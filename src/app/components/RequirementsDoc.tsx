import React from 'react';

export function RequirementsDoc({ onClose }: { onClose: () => void }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-white overflow-auto" id="prd-doc">
      {/* 工具栏 - 打印时隐藏 */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between print:hidden shadow-sm">
        <button
          onClick={onClose}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
          style={{ fontSize: '14px' }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          返回大屏
        </button>
        <div className="flex items-center gap-3">
          <span className="text-gray-400" style={{ fontSize: '13px' }}>{'点击下方按钮，在弹出的打印对话框中选择"另存为PDF"'}</span>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer shadow"
            style={{ fontSize: '14px', fontWeight: 500 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="6" y="14" width="12" height="8" stroke="white" strokeWidth="2"/>
            </svg>
            保存为 PDF
          </button>
        </div>
      </div>

      {/* 文档内容 */}
      <div className="max-w-[900px] mx-auto px-10 py-10 text-gray-800" style={{ fontFamily: "'PingFang SC','Microsoft YaHei','Helvetica Neue',Arial,sans-serif", lineHeight: 1.8 }}>
        
        {/* 封面 */}
        <div className="text-center mb-12 pb-8 border-b-2 border-blue-600">
          <div className="text-blue-600 mb-2" style={{ fontSize: '14px', letterSpacing: '0.3em' }}>PRODUCT REQUIREMENTS DOCUMENT</div>
          <h1 className="text-gray-900 mb-4" style={{ fontSize: '28px', fontWeight: 700, lineHeight: 1.4 }}>浙江省学校拥堵影响指数监测大屏</h1>
          <h2 className="text-gray-500 mb-6" style={{ fontSize: '18px', fontWeight: 400 }}>产品需求文档（PRD）</h2>
          <div className="inline-flex gap-8 text-gray-400" style={{ fontSize: '13px' }}>
            <span>版本：V1.2</span>
            <span>编写日期：2026-03-18</span>
            <span>状态：待评审</span>
          </div>
        </div>

        {/* 目录 */}
        <div className="mb-10 p-6 bg-gray-50 rounded-lg border border-gray-200 break-inside-avoid">
          <h2 className="text-gray-800 mb-3" style={{ fontSize: '18px', fontWeight: 600 }}>目录</h2>
          <div className="grid grid-cols-2 gap-1 text-blue-600" style={{ fontSize: '13px' }}>
            <div>1. 产品概述</div>
            <div>5. 布局与视觉规范</div>
            <div>2. 系统所需数据</div>
            <div>6. 性能指标</div>
            <div>3. 功能清单</div>
            <div>7. 验收标准</div>
            <div>4. 功能详情</div>
            <div>8. 附录</div>
          </div>
        </div>

        {/* ===== 1. 产品概述 ===== */}
        <Section num="1" title="产品概述">
          <InfoList items={[
            { label: '产品名称', value: '浙江省学校拥堵影响指数监测大屏' },
            { label: '产品定位', value: '面向浙江省公安交警系统的展厅级可视化监测平台，用于实时监控全省1000所学校上下学期间的交通拥堵影响指数，追踪考核目标完成进度（2026年底拥堵影响指数下降20%达标 / 25%优秀），辅助各级交警单位精准施策。' },
            { label: '目标用户', value: (
              <ul className="list-disc list-inside mt-1 space-y-0.5">
                <li>省交警总队领导及业务处室（全省视角，宏观决策）</li>
                <li>各地市交警支队（地市视角，辖区管理）</li>
                <li>区县交警大队（区县视角，具体执法）</li>
                <li>基层交警中队（中队视角，护学岗管理）</li>
              </ul>
            )},
            { label: '核心价值', value: (
              <ul className="list-disc list-inside mt-1 space-y-0.5">
                <li>将分散的学校拥堵数据集中可视化，一屏掌握全省治理进展</li>
                <li>通过四级下钻（省 {'>'} 市 {'>'} 区县 {'>'} 中队/学校），逐级穿透到具体责任单位和学校</li>
                <li>清晰的达标/未达标分类与排名，推动考核落地</li>
                <li>24小时流量趋势分析，辅助科学制定护学时段与交通组织方案</li>
              </ul>
            )},
          ]} />
        </Section>

        {/* ===== 2. 系统所需数据 ===== */}
        <Section num="2" title="系统所需数据">
          <SubSection title="2.1 数据源清单">
            <Table
              headers={['序号', '数据表名', '数据描述', '产出方', '更新频率', '数据量']}
              rows={[
                ['1', '学校拥堵系数结果表', '每月1000所学校的拥堵影响指数计算结果', '数据分析团队', '月度', '1000条/月'],
                ['2', '学校基础属性表', '学校经纬度、名称、类型、学生人数等静态信息', '业务管理部门', '按需维护', '1000条'],
                ['3', '用户组架构表', '总队-支队-大队-中队的组织层级关系', '人事/组织管理', '按需维护', '约200条'],
              ]}
            />
          </SubSection>

          <SubSection title="2.2 学校拥堵系数结果表（月度产出）">
            <Table
              headers={['字段名', '类型', '说明', '示例']}
              rows={[
                ['school_id', 'VARCHAR(32)', '学校唯一标识', 'school-001'],
                ['month', 'VARCHAR(7)', '统计月份', '2026-03'],
                ['congestion_index', 'DECIMAL(4,2)', '当月拥堵影响指数（综合得分）', '2.85'],
                ['index_change_pct', 'DECIMAL(5,2)', '相比基准期的下降百分比（负值表示下降）', '-26.50'],
                ['impact_length', 'DECIMAL(4,2)', '拥堵影响里程（km）', '1.80'],
                ['impact_degree', 'DECIMAL(4,2)', '拥堵影响程度（指数）', '3.10'],
                ['impact_duration', 'INT', '拥堵影响时长（分钟）', '18'],
                ['morning_congestion_duration', 'INT', '早高峰拥堵时长（分钟）', '12'],
                ['afternoon_congestion_duration', 'INT', '晚高峰拥堵时长（分钟）', '18'],
                ['province_rank', 'INT', '全省排名', '156'],
                ['city_rank', 'INT', '全市排名', '23'],
                ['status', 'ENUM', '达标状态：excellent/standard/fail', 'standard'],
                ['hourly_data', 'JSON(ARRAY[24])', '24小时开学期间流量数据（辆/5min）', '[18,12,8,...]'],
                ['summer_hourly_data', 'JSON(ARRAY[24])', '24小时暑假期间流量数据（辆/5min）', '[10,8,5,...]'],
                ['impact_hourly_data', 'JSON(ARRAY[24])', '24小时影响程度得分（0-100）', '[2,1,0,...]'],
              ]}
            />
            <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200 text-gray-700" style={{ fontSize: '12px' }}>
              <div style={{ fontWeight: 600 }} className="mb-1">达标状态判定规则：</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li><code className="bg-blue-100 px-1 rounded">excellent</code>（优秀）：index_change_pct {'<='} -25%（下降25%及以上）</li>
                <li><code className="bg-blue-100 px-1 rounded">standard</code>（达标）：index_change_pct {'<='} -20%（下降20%及以上）</li>
                <li><code className="bg-blue-100 px-1 rounded">fail</code>（未达标）：index_change_pct {'>'} -20%（下降不足20%）</li>
              </ul>
            </div>
          </SubSection>

          <SubSection title="2.3 学校基础属性表">
            <Table
              headers={['字段名', '类型', '说明', '示例']}
              rows={[
                ['school_id', 'VARCHAR(32)', '学校唯一标识', 'school-001'],
                ['name', 'VARCHAR(64)', '学校名称', '西湖区实验小学'],
                ['city', 'VARCHAR(16)', '所属地市', '杭州市'],
                ['district', 'VARCHAR(16)', '所属区县', '西湖区'],
                ['squad', 'VARCHAR(32)', '责任中队', '三墩中队'],
                ['address', 'VARCHAR(128)', '详细地址', '西湖区文一路12号'],
                ['type', 'VARCHAR(16)', '学校类型（小学/中学）', '小学'],
                ['student_count', 'INT', '学生人数', '2350'],
                ['lat', 'DECIMAL(8,6)', '纬度', '30.270000'],
                ['lng', 'DECIMAL(9,6)', '经度', '120.150000'],
                ['morning_peak', 'VARCHAR(16)', '上学高峰时段', '7:30-8:00'],
                ['afternoon_peak', 'VARCHAR(16)', '放学高峰时段', '15:30-17:30'],
                ['traffic_org', 'VARCHAR(32)', '交通组织类型', '校内接送管理'],
                ['responsible_person', 'VARCHAR(16)', '负责人姓名', '张警官'],
                ['phone', 'VARCHAR(16)', '联系方式', '138****5678'],
              ]}
            />
          </SubSection>

          <SubSection title="2.4 用户组架构表（总队-支队-大队-中队）">
            <Table
              headers={['字段名', '类型', '说明', '示例']}
              rows={[
                ['org_id', 'VARCHAR(32)', '组织唯一标识', 'org-001'],
                ['org_name', 'VARCHAR(64)', '组织名称', '三墩中队'],
                ['org_level', 'ENUM', '层级：province/city/district/squad', 'squad'],
                ['parent_org_id', 'VARCHAR(32)', '上级组织ID', 'org-010'],
                ['city', 'VARCHAR(16)', '所属地市', '杭州市'],
                ['district', 'VARCHAR(16)', '所属区县（仅大队/中队有值）', '西湖区'],
                ['responsible_person', 'VARCHAR(16)', '负责人', '王队长'],
              ]}
            />
            <div className="mt-3 p-3 bg-gray-50 rounded border border-gray-200 text-gray-600" style={{ fontSize: '12px' }}>
              <div style={{ fontWeight: 600 }} className="mb-1">架构对应关系：</div>
              <div>总队（省级，1个）→ 支队（地市级，11个）→ 大队（区县级，约80+个）→ 中队（基层，约300+个，每区县3-5个）</div>
              <div className="mt-1">大屏映射：省 = 总队视角、市 = 支队视角、区县 = 大队视角（左侧面板切换为中队达标视图）</div>
            </div>
          </SubSection>
        </Section>

        {/* ===== 3. 功能清单 ===== */}
        <Section num="3" title="功能清单">
          <Table
            headers={['序号', '功能模块', '功能名称', '优先级', '备注']}
            rows={[
              ['1', '顶部导航栏', '大屏标题与动态副标题', 'P0', '根据下钻层级动态变化'],
              ['2', '顶部导航栏', '月份筛选器', 'P0', '下拉选择统计月份'],
              ['3', '顶部导航栏', '面包屑导航', 'P0', '省>市>区县层级跳转'],
              ['4', '顶部导航栏', '辖区下钻选择器', 'P0', '右侧下拉快速切换辖区'],
              ['5', '顶部主指标', '学校数量达标率卡片', 'P0', '悬停显示历史达标趋势弹窗'],
              ['6', '顶部主指标', '拥堵系数下降均值卡片', 'P0', '悬停显示下降分析弹窗'],
              ['7', '左侧面板', '区县达标分析（省/市层级）', 'P0', '含达标概览+未达标分析+排名'],
              ['8', '左侧面板', '中队达标视图（区县层级）', 'P0', '含中队概览+明细+展开学校'],
              ['9', '右侧面板', '学校数据统计', 'P0', '四分类计数卡片（可点击筛选）'],
              ['10', '右侧面板', '学校明细列表', 'P0', '搜索+排序+迷你进度条+点击展开二级看板'],
              ['10.1', '右侧面板', '学校二级看板（内联展开）', 'P0', '点击学校行展开详情卡片，含核心指标+明细信息'],
              ['10.2', '右侧面板', '搜索地图联动', 'P0', '搜索结果自动定位地图标注'],
              ['10.3', '右侧面板', 'Excel导出', 'P0', '导出当前筛选后的学校清单为.xlsx文件'],
              ['11', '中间地图', '百度地图底图（深色主题）', 'P0', '全屏底图，自定义深色样式'],
              ['12', '中间地图', '柱状图统计模式', 'P0', '地图上叠加柱状图覆盖物'],
              ['13', '中间地图', '撒点模式', 'P0', '聚合气泡或学校标记点'],
              ['14', '中间地图', '地图模式切换按钮', 'P1', '底部居中悬浮切换'],
              ['15', '中间地图', '悬浮信息卡', 'P1', '省级视图鼠标悬停显示城市概要'],
              ['16', '学校详情弹窗', '学校基础信息展示', 'P0', '双栏布局弹窗（1300px宽）'],
              ['17', '学校详情弹窗', '拥堵监测指标展示', 'P0', '左栏四指标卡片'],
              ['18', '学校详情弹窗', '24小时流量变化趋势图', 'P0', '左栏三线对比（开学/暑假/影响程度）'],
              ['19', '学校详情弹窗', '高峰护校信息', 'P1', '合并至基础信息区域'],
              ['20', '学校详情弹窗', '治理进度', 'P0', '右栏进度条+10节点里程碑时间线'],
              ['21', '学校详情弹窗', '治理材料预览', 'P1', '支持表格/PDF/照片/视频材料查看'],
              ['22', '学校详情弹窗', '滞后原因查看', 'P1', '滞后节点展示具体原因及说明'],
            ]}
          />
        </Section>

        {/* ===== 4. 功能详情 ===== */}
        <Section num="4" title="功能详情">

          {/* 4.1 */}
          <FeatureDetail
            id="4.1"
            name="顶部导航栏 - 大屏标题"
            description="页面顶部居中显示系统标题，根据当前下钻层级动态变化标题内容和英文副标题。左右两侧有科技感装饰翼线动画。"
            userStory="作为展厅参观者，我希望一眼看到当前正在查看的行政辖区名称，以便快速理解数据范围。"
            calcLogic={<ul className="list-disc list-inside space-y-0.5">
              <li>省级视图：显示"浙江省学校拥堵影响指数监测大屏"</li>
              <li>市级视图：显示"&#123;城市名&#125;学校拥堵影响指数监测"</li>
              <li>区县视图：显示"&#123;区县名&#125;学校拥堵影响指数监测"</li>
            </ul>}
            interaction="纯展示，无点击交互。标题字号在省级视图为24px，下钻后缩小至20px。"
          />

          {/* 4.2 */}
          <FeatureDetail
            id="4.2"
            name="顶部导航栏 - 月份筛选器"
            description="左上角下拉选择框，选择要查看的统计月份。切换月份后全页面所有指标联动刷新。"
            userStory="作为交警支队领导，我希望切换不同月份查看历史数据��以便追踪拥堵治理的趋势变化。"
            calcLogic="查询 month = 选定月份 的所有记录，重新计算各维度聚合指标��"
            interaction="选择月份 → 全局状态变更 → 所有面板、指标、地图覆盖物根据选定月份数据重新渲染。默认选中最近一个月份。"
            io={{ input: '用户选择目标月份（如"2026年03月"）', output: '全局数据刷新' }}
            boundary="如果选定月份无数据则显示空状态。"
          />

          {/* 4.3 */}
          <FeatureDetail
            id="4.3"
            name="顶部导航栏 - 面包屑导航"
            description={'位于月份选择器右侧，显示当前层级路径（如"浙江省 > 杭州市 > 西湖区"），每一级点击跳回。'}
            userStory="作为操作人员，我希望随时可以点击面包屑返回上一级视图，以便在不同层级间灵活切换。"
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li>省级视图：仅显示"浙江省"（高亮蓝色，带背景色）</li>
              <li>市级视图：显示"浙江省 {'>'} &#123;城市名&#125;"，"浙江省"可点击跳回省级</li>
              <li>区县视图：显示"浙江省 {'>'} &#123;城市名&#125; {'>'} &#123;区县名&#125;"，前两级均可点击跳转</li>
              <li>非省级视图时，最右侧显示"{'<'} 返回"按钮，点击返回上一级</li>
              <li><strong>点击"浙江省"</strong> → 重置到省级视图，地图缩放到全省</li>
              <li><strong>点击城市名</strong> → 跳转到市级视图，地图缩放到该城市</li>
              <li><strong>点击"返回"</strong> → 返回上一级（区县→市，市→省）</li>
            </ul>}
          />

          {/* 4.4 */}
          <FeatureDetail
            id="4.4"
            name="顶部导航栏 - 辖区下钻选择器"
            description="右上角辖区快速切换下拉菜单，按钮显示当前辖区名称，点击展开层级树状选择列表。"
            userStory="作为交警大队负责人，我希望快速定位到我负责的区县，以便直接查看辖区数据。"
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li>点击按钮 → 展开下拉面板</li>
              <li><strong>省级视图下</strong>：顶部显示"浙江省（全省）"入口 + 11个城市列表（每个城市右侧显示学校数）</li>
              <li><strong>市/区县级视图下</strong>：显示所有城市列表；当前选中城市自动展开其下属区县列表（缩进显示）</li>
              <li>点击城市 → 跳转到该城市视图；点击区县 → 跳转到该区县视图</li>
              <li>当前选中项有蓝色/绿色圆点标识</li>
              <li>点击面板外任意区域 → 收起下拉</li>
            </ul>}
          />

          {/* 4.5 */}
          <FeatureDetail
            id="4.5"
            name="顶部主指标 - 学校数量达标率卡片"
            description="悬浮在地图上方中部的核心指标卡片，展示当前辖区的学校达标率。"
            userStory="作为省总队领导，我希望第一眼看到全省达标率，以便掌握整体治理进展。"
            calcLogic={<div>
              <CodeBlock code={`达标率 = (status != 'fail' 的学校数) / 当前辖区总学校数 × 100%\n达标学校数 = status 为 excellent + standard 的学校总数`} />
              <ul className="list-disc list-inside mt-2 space-y-0.5">
                <li>省级：统计全部1000所学校</li>
                <li>市级：统计该城市下所有学校</li>
                <li>区县级：统计该区县下所有学校</li>
              </ul>
            </div>}
            interaction={<div>
              <div style={{ fontWeight: 500 }} className="mb-1">悬停弹窗 - 历史达标数量趋势：</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>鼠标移入卡片 → 弹出"历史达标数量趋势"看板</li>
                <li><strong>堆叠柱状图</strong>：X轴为月份（7个月），Y轴为学校数量；每个柱子由两段堆叠组成（从下到上：达标=蓝色、优秀=绿色），柱顶标注总达标数</li>
                <li><strong>趋势线</strong>：叠加在柱状图上的折线，连接每月总达标数</li>
                <li>鼠标移出 → 弹窗消失</li>
              </ul>
              <CodeBlock code={`每月达标数 = standardCount + excellentCount\n数据来源：monthlyHistory 表按 month 查询`} />
            </div>}
          />

          {/* 4.6 */}
          <FeatureDetail
            id="4.6"
            name="顶部主指标 - 拥堵系数下降均值卡片"
            description="展示当前辖区所有学校拥堵影响指数平均下降比例。"
            userStory="作为业务处室人员，我希望看到全省/辖区的平均下降水平，以便评估整体治理效果。"
            calcLogic={<CodeBlock code={`下降均值 = SUM(|各学校index_change_pct|) / 学校总数\n省级：取 monthlyHistory 最新月份的 avgDecline\n市级：取该城市 avgDecline\n区县级：取该区县 avgDecline`} />}
            interaction={<div>
              <div style={{ fontWeight: 500 }} className="mb-1">悬停弹窗 - 下降指标分析，包含三个区域：</div>
              <div className="mt-2 mb-1" style={{ fontWeight: 500 }}>区域一：四分类统计卡片</div>
              <Table
                headers={['指标', '计算逻辑', '颜色']}
                rows={[
                  ["未达标数", "COUNT(status = 'fail')", '红色'],
                  ["达标数", "COUNT(status = 'standard')", '蓝色'],
                  ["优秀数", "COUNT(status = 'excellent')", '绿色'],
                ]}
              />
              <div className="mt-2 mb-1" style={{ fontWeight: 500 }}>区域二：影响系数趋势折线图（多线对比）</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>X轴：月份（7个月）；左Y轴（0-50）：下降均值(%)；右Y轴（0-55）：影响时长/里程/程度</li>
                <li>下降均值(%)：蓝色面积填充曲线，实线，strokeWidth=2.5</li>
                <li>影响时长(min)：橙色虚线（strokeDasharray="6 3"）</li>
                <li>影响里程(km)：绿色点线（strokeDasharray="2 4"，数值×5映射到右轴，Tooltip还原真值）</li>
                <li>影响程度(指数)：粉色长短交替虚线（strokeDasharray="8 2 2 2"，空心圆点标记，数值×5映射）</li>
                <li>所有折线使用 type="natural" 平滑样条曲线</li>
              </ul>
              <div className="mt-2 mb-1" style={{ fontWeight: 500 }}>区域三：下降比例分布直方图</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>X轴：下降比例区间（0-5%、5-10%、...、35-40%、40%+）；Y轴：学校数量</li>
                <li>三条参考线：达标线(20%)=红色、优秀线(25%)=绿色</li>
              </ul>
            </div>}
          />

          {/* 4.7 */}
          <FeatureDetail
            id="4.7"
            name="左侧面板 - 区县达标分析（省/市层级显示）"
            description="在省级和市级视图下，左侧面板显示区县维度的达标分析，包含三个子面板：达标概览、未达标区县分析、达标区县排名。"
            userStory="作为支队领导，我希望看到辖区各区县的达标情况排名，以便聚焦未达标区县精准督导。"
            calcLogic={<div>
              <div style={{ fontWeight: 500 }} className="mb-1">4.7.1 区县达标概览</div>
              <CodeBlock code={`区县达标比例 = 达标区县数 / 区县总数 × 100%\n区县是否达标（isCompliant）：该区县 avgDecline >= 20%\n优秀区县数 = COUNT(avgDecline >= 25%)`} />
              <div className="mt-3" style={{ fontWeight: 500 }}>4.7.2 未达标区县分析表格</div>
              <ul className="list-disc list-inside mt-1 space-y-0.5">
                <li>展示字段：区县名 | 地市 | 未达标校数 | 监测校数 | 达标校数 | 优秀校数 | 下降%</li>
                <li>排序：按未达标学校数从多到少降序排列</li>
                <li>数据范围：筛选 isCompliant = false 的区县</li>
              </ul>
              <div className="mt-3" style={{ fontWeight: 500 }}>4.7.3 达标区县排名表格</div>
              <ul className="list-disc list-inside mt-1 space-y-0.5">
                <li>展示字段：排名# | 区县名 | 地市 | 下降% | 监测校数 | 达标数 | 优秀数</li>
                <li>排序：按 avgDecline 从高到低降序排列</li>
                <li>前三名显示金/银/铜牌图标</li>
              </ul>
            </div>}
            interaction={<div>
              <ul className="list-disc list-inside space-y-0.5">
                <li><strong>点击未达标区县表格行</strong> → 下钻到该区县视图（地图缩放+面板刷新）</li>
                <li><strong>点击达标排名表格行</strong> → 下钻到该区县视图</li>
              </ul>
            </div>}
          />

          {/* 4.8 */}
          <FeatureDetail
            id="4.8"
            name="左侧面板 - 中队达标视图（区县层级显示）"
            description="当下钻到区县层级时，左侧面板自动切换为中队达标视图，展示该区县下属各交警中队的达标情况及其管辖学校列表。"
            userStory="作为交警大队长，我希望看到辖区每个中队的达标率和管辖学校情况，以便督促未达标中队加强护学工作。"
            calcLogic={<div>
              <div style={{ fontWeight: 500 }} className="mb-1">4.8.1 中队整体概览</div>
              <CodeBlock code={`中队达标率 = 达标中队数 / 中队总数 × 100%\n中队是否达标 = 未达标学校数为0 OR 未达标学校占比 < 30%\n管辖学校数 = 该区县下所有学校总数\n达标学校数 = status != 'fail' 的学校数`} />
              <div className="mt-3" style={{ fontWeight: 500 }}>4.8.2 各中队达标明细</div>
              <ul className="list-disc list-inside mt-1 space-y-0.5">
                <li>管辖学校数 = 该中队下的学校总数</li>
                <li>达标率 = (totalSchools - failSchools) / totalSchools × 100%</li>
                <li>下降均值 = AVG(|该中队所有学校的 index_change_pct|)</li>
                <li>进度条各段宽度 = 各状态学校数 / totalSchools × 100%</li>
                <li>颜色分段：优秀(绿#00e676) / 达标(蓝#64b5f6) / 未达标(红#ff5252)</li>
              </ul>
            </div>}
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li><strong>点击中队卡片</strong> → 展开/折叠该中队下属学校列表</li>
              <li>展开后显示每所学校的：学校名 + 状态标签 + 类型 + 交通组织方式 + 拥堵系数 + 下降百分比</li>
              <li>再次点击同一中队 → 收起列表</li>
              <li>同一时间只能展开一个中队（手风琴效果）</li>
            </ul>}
          />

          {/* 4.9 */}
          <FeatureDetail
            id="4.9"
            name="右侧面板 - 学校数据统计"
            description="右侧面板上部展示当前辖区学校四分类统计卡片，可点击切换筛选。"
            userStory="作为操作人员，我希望快速筛选未达标学校，以便重点关注需要整改的学校。"
            calcLogic={<Table
              headers={['分类', '计算逻辑', '颜色']}
              rows={[
                ["未达标", "COUNT(status = 'fail')", '红色 #ff5252'],
                ["达标", "COUNT(status = 'standard')", '蓝色 #64b5f6'],
                ["优秀", "COUNT(status = 'excellent')", '绿色 #00e676'],
              ]}
            />}
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li>点击某个分类卡片 → 下方学校列表仅显示该分类学校，卡片边框高亮加粗</li>
              <li>再次点击同一分类 → 取消筛选，显示全部学校</li>
              <li>同时只能选中一个分类筛选（单选切换）</li>
            </ul>}
          />

          {/* 4.10 */}
          <FeatureDetail
            id="4.10"
            name="右侧面板 - 学校明细列表"
            description="右侧面板下部展示学校列表，支持模糊搜索（含地图联动）、排序、迷你治理进度条、点击展开内联二级看板、Excel导出。标题栏右侧设有绿色「导出」按钮。"
            userStory="作为中队民警，我希望搜索到特定学校并快速预览其详情，以便制定针对性的护学方案。"
            calcLogic={<div>
              <CodeBlock code={`数据源 = getSchoolsByDrill(当前层级, 城市名, 区县名)\n筛选 = statusFilter AND fuzzyMatch(searchText) 组合过滤\n排序 = sortBy === 'decline' ? |indexChange| DESC : congestionIndex DESC\n截取前100条（性能限制）`} />
              <div className="mt-3" style={{ fontWeight: 500 }}>每行展示内容</div>
              <ul className="list-disc list-inside mt-1 space-y-0.5">
                <li>左侧展开箭头（▶ / ▼）指示展开/收起状态</li>
                <li>学校名称 + 达标状态标签（优秀/达标/未达标）</li>
                <li>城市 · 区县 | 学校类型</li>
                <li>迷你治理进度条（彩色，按进度分色：≥80%绿/#00e676、≥50%蓝/#00b4ff、≥30%橙/#ff9800、{'<'}30%红/#ff5252）+ 百分比数字</li>
                <li>拥堵系数（保留2位小数）+ 下降幅度（≥20%绿色↓，否则红色↑）</li>
              </ul>
            </div>}
            interaction={<div>
              <div className="mb-2" style={{ fontWeight: 500 }}>搜索与地图联动</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li><strong>搜索</strong>：输入框支持按学校名或区县名模糊搜索（fuzzyMatch，字符顺序匹配），实时过滤列表</li>
                <li><strong>地图联动</strong>：搜索结果自动传递给地图组件（searchHighlightSchools），地图自动定位并高亮匹配学校</li>
                <li>搜索框右侧有清除按钮，清除后恢复地图原始状态</li>
                <li>搜索结果提示显示匹配学校数量和「已定位至地图」文案</li>
              </ul>
              <div className="mt-3 mb-1" style={{ fontWeight: 500 }}>排序</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>下拉选择"按下降排序"（默认，|indexChange| DESC）或"按指数排序"（congestionIndex DESC）</li>
              </ul>
              <div className="mt-3 mb-1" style={{ fontWeight: 500 }}>点击学校行 → 展开/收起内联二级看板</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>点击学校行 → 展开该学校的内联二级看板（手风琴模式，同时只展开一个）</li>
                <li>再次点击 → 收起当前二级看板</li>
                <li>展开行背景高亮为 rgba(0,180,255,0.1)</li>
                <li>左侧箭头随展开/收起旋转动画（0° ↔ 90°）</li>
              </ul>
              <div className="mt-3 mb-1" style={{ fontWeight: 500 }}>二级看板内容</div>
              <pre className="bg-gray-50 p-3 rounded border border-gray-200 text-gray-600 overflow-x-auto mt-1" style={{ fontSize: '12px', lineHeight: 1.6 }}>
{`┌────────────────────────────────────────┐
│ 学校详情              [查看完整详情 →] │  看板头部
├──────────┬──────────┬──────────────────┤
│  #排名    │  学生人数  │    市内排名      │  核心指标（3列）
│  全省排名  │          │                 │
├──────────┴──────────┴──────────────────┤
│ 学校地址：xxx                          │  明细信息
│ 责任中队：xxx                          │  （12项）
│ 管控类别：xxx                          │
│ 负责人：xxx  | 联系电话：xxx            │
│ 上学高峰：xxx | 放学高峰：xxx           │
│ 高峰拥堵时长：上学xx分钟/放学xx分钟      │
│ 影响长度：xxx米 | 影响程度：xxx          │
│ 影响时长：xxx分钟                       │
│ 治理进度：xx% (彩色高亮)                │
└────────────────────────────────────────┘`}
              </pre>
              <ul className="list-disc list-inside mt-2 space-y-0.5">
                <li>看板头部右侧「查看完整详情 →」按钮：点击打开全屏学校详情弹窗（见4.15），使用 e.stopPropagation() 阻止冒泡</li>
                <li>核心指标区：全省排名（金色#ffd740）、学生人数（蓝色#a0d8ff）、市内排名（蓝色#a0d8ff）</li>
                <li>明细信息区：12项键值对，label为#4a8cb8色，value为#a0d8ff色</li>
                <li>治理进度项根据进度值变色：≥80%绿色、≥50%蓝色、{'<'}50%橙色</li>
              </ul>
              <div className="mt-3 mb-1" style={{ fontWeight: 500 }}>Excel导出</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>标题栏右侧「导出」按钮（绿色#00e676，带下载图标SVG）</li>
                <li>点击后导出当前筛选结果为 .xlsx Excel 文件（使用 xlsx 库）</li>
                <li>文件名：{'{'}列表标题{'}'}_YYYY-MM-DD.xlsx</li>
                <li>导出字段（16列）：全省排名、学校名称、达标状态、学校类型、学生人数、地市、区县、地址、责任中队、负责人、管控类别、治理进度、拥堵系数、下降幅度、上学高峰、放学高峰</li>
                <li>自动设置列宽以适配内容</li>
              </ul>
            </div>}
          />

          {/* 4.11 */}
          <FeatureDetail
            id="4.11"
            name="中间地图 - 百度地图底图"
            description="全屏百度地图（BMapGL WebGL版）作为底图，采用自定义深色科技风样式，关闭POI标注等干扰元素。"
            calcLogic={<div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>API KEY：QqzHak1VLtoUxJJDP8TllsJ0gujDs4wr</li>
                <li>初始中心点：(120.5, 29.5)，缩放级别8</li>
                <li>关闭：POI标注、商业标注、景点标注、机场标注等</li>
                <li>保留：行政边界、道路骨架、区县标签、城市标签</li>
              </ul>
              <div className="mt-2" style={{ fontWeight: 500 }}>视角跟随规则：</div>
              <Table
                headers={['层级', '中心点', '缩放级别', '倾斜角']}
                rows={[
                  ['省级', '(120.5, 29.5) 浙江省中心', '8', '15°'],
                  ['市级', '该城市中心经纬度', '11', '15°'],
                  ['区县级', '该区县中心经纬度', '14', '20°'],
                ]}
              />
            </div>}
          />

          {/* 4.12 */}
          <FeatureDetail
            id="4.12"
            name="中间地图 - 柱状图统计模式"
            description="在省级和市级视图下，地图上叠加柱状图覆盖物，直观展示各地区学校分布和达标情况。每组包含4根柱子（总数/达标/优秀/未达标），柱高按比例映射，使用蓝色渐变填充+顶部发光效果。"
            userStory="作为展厅参观者，我希望通过地图上的柱状图一眼看到各城市/区县的达标分布，以便快速定位问题区域。"
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li><strong>省级视图</strong>：每个城市位置显示一组柱状图</li>
              <li>鼠标悬停 → 显示城市悬浮信息卡（见4.14）</li>
              <li><strong>点��柱状图</strong> → 下钻到该城市视图</li>
              <li><strong>市级视图</strong>：每个区县位置显示一组柱状图（尺寸略小）</li>
              <li><strong>点击柱状图</strong> → 下钻到该区县视图</li>
            </ul>}
          />

          {/* 4.13 */}
          <FeatureDetail
            id="4.13"
            name="中间地图 - 撒点模式"
            description="在地图上以气泡/标记点形式展示学校位置和状态。聚合气泡（圆形数字+脉冲动画）用于宏观视图，学校标记点（水滴形+状态色+呼吸光晕）用于微观视图。"
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li><strong>聚合气泡</strong>（省级/市级zoom{'<'}13）：点击→下钻到该区域；悬停→显示信息卡（仅省级）</li>
              <li><strong>学校标记点</strong>（市级zoom≥13 / 区县级）：点击→弹出学校详情弹窗</li>
              <li>标记颜色：优秀=绿色(#00e676) | 达标=蓝色(#64b5f6) | 未达标=红色(#ff5252)</li>
              <li><strong>缩放联动</strong>（市级撒点模式）：zoom{'<'}13显示聚合气泡，zoom≥13自动切换为学校标记点，缩放结束后清除旧覆盖物并重新渲染</li>
            </ul>}
          />

          {/* 4.14 */}
          <FeatureDetail
            id="4.14"
            name="中间地图 - 悬浮信息卡"
            description="在省级视图下，鼠标悬停在城市柱状图/气泡上时，跟随鼠标显示城市概要信息卡。仅在 drill.level === 'province' 时显示，下钻后自动隐藏。"
            calcLogic={<Table
              headers={['字段', '计算逻辑']}
              rows={[
                ['城市名', '直接显'],
                ['监测学校', 'totalSchools + " 所"'],
                ['达标学校', 'standardSchools + excellentSchools + " 所"'],
                ['未达标学校', 'failSchools + " 所"'],
                ['下降均值', 'avgDecline + "%"'],
                ['达标率', '(totalSchools - failSchools) / totalSchools × 100%'],
              ]}
            />}
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li>信息卡跟随鼠标移动（offset: x+16px, y-20px）</li>
              <li>鼠标接近屏幕右边缘（{'<'}240px）时，信息卡翻转到鼠标左侧</li>
              <li>底部显示"点击下钻查看详情"提示</li>
              <li>pointer-events: none，不阻挡鼠标操作</li>
            </ul>}
          />

          {/* 4.15 */}
          <FeatureDetail
            id="4.15"
            name="学校详情弹窗"
            description="点击学校标记点或右侧列表中的学校行时，弹出全屏遮罩模态弹窗（1300px宽，92vh高，双栏布局），一屏展示学校完整数据、24小时流量趋势和治理进度。左栏展示基础信息、拥堵监测指标卡片和流量趋势图，右栏（480px）展示治理进度时间线。"
            userStory="作为中队民警，我希望查看学校的详细拥堵数据、24小时流量曲线和治理进展，以便精确安排护学岗时段和跟踪治理工程进度。"
            calcLogic={<div>
              <div style={{ fontWeight: 500 }}>弹窗双栏布局：</div>
              <pre className="bg-gray-50 p-3 rounded border border-gray-200 text-gray-600 overflow-x-auto mt-1" style={{ fontSize: '12px', lineHeight: 1.6 }}>
{`┌─────────────────────────────────────────────────────┐
│  [学校图标] 学校名称  [状态标签]          [×关闭]   │  头部栏
├────────────────────────┬────────────────────────────┤
│  基础信息（3列紧凑）     │  治理进度                 │
│  辖区|类型|学生|地址      │  当前进度 XX%             │
│  中队|负责人|交通组织     │  [══════════───] 进度条   │
│────────────────────────│                            │
│  拥堵监测（4卡片）       │  ● 10% 基础信息采集 ✓     │
│  [拥堵系数][下降幅度]    │  ● 20% 护学岗落实 ✓       │
│  [省排/市排][高峰时段]   │  ● 30% 一校一策方案 ✓     │
│────────────────────────│  ● 40% 六必上设施 ✓       │
│  流量变化趋势图          │  ○ 50% 前期准备 (当前)    │
│  [24小时三线对比图]      │  ○ 60% 六必上完成         │
│  [开学/暑假/影响程度]    │  ○ 70% 实质性开工         │
│  [图例]                 │  ○ 80% 进度超50%          │
│                        │  ○ 90% 工程完成           │
│                        │  ○ 100% 全部达标          │
└────────────────────────┴────────────────────────────┘`}
              </pre>
              
              <div className="mt-3 mb-1" style={{ fontWeight: 500 }}>头部栏</div>
              <div>左侧：学校图标（渐变SVG） + 学校名称 + 达标状态标签（优秀/达标/未达标，对应颜色）。右侧：仅关闭按钮(×)，无其他功能按钮。</div>
              
              <div className="mt-3 mb-1" style={{ fontWeight: 500 }}>左栏 - 基础信息（三列紧凑布局）</div>
              <div>辖区 | 类型 | 学生人数 | 地址（跨2列） | 中队 | 负责人 | 交通组织。高峰护校信息合并至此区域。</div>
              
              <div className="mt-3 mb-1" style={{ fontWeight: 500 }}>左栏 - 拥堵监测（四指标卡片横排）</div>
              <Table
                headers={['卡片', '数据字段', '格式说明']}
                rows={[
                  ['拥堵系数', 'congestionIndex', '大字号居中，保留2位小数'],
                  ['下降幅度', '|indexChange|', '百分比+箭头图标；≥20%绿色，<20%红色'],
                  ['省排/市排', 'provinceRank / cityRank', '两个数字用"/"分隔，金色/蓝色'],
                  ['高峰时段', 'morningPeak / afternoonPeak', '上下两行，含拥堵时长(min)'],
                ]}
              />
              
              <div className="mt-3 mb-1" style={{ fontWeight: 500 }}>左栏 - 24小时流量变化趋势图</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>图表类型：ComposedChart（面积图+折线图复合），自适应填充左栏剩余高度</li>
                <li>X轴：00:00 ~ 23:00（每隔2小时显示刻度）</li>
                <li>左Y轴：流量（辆/5min）；右Y轴：影响得分（0-100）</li>
                <li>高峰时段高亮：上学(07-09时)橙色半透明 + 放学(15-18时)橙色半透明</li>
              </ul>
              <Table
                headers={['曲线名称', '数据源', 'Y轴', '样式']}
                rows={[
                  ['流量(开学)', 'hourly_data', '左轴', '蓝色面积填充曲线(Area)，实线，strokeWidth=2.5'],
                  ['流量(暑假)', 'summer_hourly_data', '左轴', '灰蓝色虚线(strokeDasharray="6 4")，无面积'],
                  ['影响程度', 'impact_hourly_data', '右轴', '粉紫色长短虚线(strokeDasharray="8 2 2 2")，空心圆点'],
                ]}
              />
              <div className="mt-1 text-gray-500" style={{ fontSize: '12px' }}>所有折线均使用 type=&quot;natural&quot; 平滑样条曲线</div>
            </div>}
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li><strong>点击关闭按钮(×)</strong> → 关闭弹窗返回主界面</li>
              <li><strong>右栏治理进度</strong> → 详见 4.17 治理进度功能</li>
            </ul>}
          />

          {/* 4.16 */}
          <FeatureDetail
            id="4.16"
            name="地图模式切换按钮"
            description={'底部居中悬浮的切换按钮组，在"柱状图模式"和"撒点模式"间切换。'}
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li>当前选中模式：蓝色高亮背景</li>
              <li>未选中模式：灰色文字，hover时微亮</li>
              <li><strong>点击切换</strong> → 地图覆盖物立即重新渲染（清除旧覆盖物→创建新覆盖物）</li>
              <li>切换不影响当前下钻层级和地图视角</li>
            </ul>}
          />

          {/* 4.17 */}
          <FeatureDetail
            id="4.17"
            name="治理进度（学校详情弹窗右栏）"
            description="学校详情弹窗右栏（480px）展示该学校的综合治理进度，包含总进度条、10个里程碑节点时间线、已完成节点的材料预览、滞后节点的原因说明。所有内容一屏展示。"
            userStory="作为交警大队长，我希望查看每所学校的治理进展到了哪个阶段，以及滞后原因和已提交的佐证材料，以便督办推进。"
            calcLogic={<div>
              <div style={{ fontWeight: 500 }} className="mb-1">总进度条（0-100%）</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>进度范围：0%~100%，以10%为步进单位</li>
                <li>进度条样式：圆角横条，蓝色渐变填充（linear-gradient #0055aa→#00b4ff），100%时变为绿色渐变</li>
                <li>刻度线：每10%一条分隔线，已达到的为白色半透明，未达到的为深色</li>
                <li>刻度标签：进度条下方显示0~100数字标签</li>
                <li>进度条内居中显示当前百分比文字</li>
              </ul>

              <div className="mt-3" style={{ fontWeight: 500 }}>10个治理进度节点</div>
              <Table
                headers={['进度', '节点名称', '完成标准', '佐证材料']}
                rows={[
                  ['10%', '基础信息采集', '完成基础信息的采集工作', '以录入民生实事系统为准'],
                  ['20%', '高峰护学岗落实', '落实上下学高峰护学岗，确保"一校一警"', '以现场照片或视频监控回放为准'],
                  ['30%', '一校一策方案设计', '完成"一校一策"交通拥堵综合治理方案设计', '以方案文稿为准'],
                  ['40%', '"六必上"设施开工', '学校门口道路"六必上"设施（限速标志、警示标志、过街设施、隔离设施、速度控制设施、监控设施）开工建设；已建设"校内接送"系统未启用的学校完成安全评价和改造设计', '以现场照片、相关资料为准'],
                  ['50%', '治理工程前期准备', '"一校一策"工程完成前期要素准备（场地、资金、施工力量等）', '以相关资料为准'],
                  ['60%', '"六必上"设施完成', '完成"六必上"设施的设置；计划开通定制公交送学专线的学校完成路线踏勘和设计', '以现场照片、相关资料为准'],
                  ['70%', '治理工程实质性开工', '"一校一策"交通拥堵综合治理工程进入实质性开工', '以现场照片为准'],
                  ['80%', '治理工程进度超50%', '工程进度超50%；"校内接送"系统启用；定制公交送学专线按计划开通', '以工程量计量资料、现场照片为准'],
                  ['90%', '治理工程全部完成', '"一校一策"交通拥堵综合治理工程全部完成', '以工程验收资料为准'],
                  ['100%', '全部完成并达标', '完成所有工作，且经评价对周边路网影响程度下降20%以上', '以大数据评价结果为准'],
                ]}
              />

              <div className="mt-3" style={{ fontWeight: 500 }}>节点状态定义</div>
              <Table
                headers={['状态', '图标样式', '颜色', '触发条件']}
                rows={[
                  ['已完成', '绿色实心圆 + 白色✓', '#00e676', '该节点百分比 ≤ 当前进度'],
                  ['进行中', '蓝色空心圆 + 蓝色实心点', '#00b4ff', '该节点 = 当前进度+10 且未滞后'],
                  ['滞后', '橙色空心圆 + 感叹号', '#ff9800', '该节点 = 当前进度+10 且进度落后于预期'],
                  ['待开始', '灰色空心圆', '#3a5a7a', '该节点 > 当前进度+10'],
                ]}
              />

              <div className="mt-3" style={{ fontWeight: 500 }}>材料预览功能</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>已完成节点可点击展开，显示该节点已提交的佐证材料列表</li>
                <li>支持的材料类型：表格(.xlsx)、PDF文件(.pdf)、照片(.jpg)、视频(.mp4)</li>
                <li>每个材料项显示：文件类型图标 + 文件名 + 上传日期 + 文件大小</li>
                <li>点击材料项 → 弹出材料预览弹窗（z-index 300），展示文件预览区域和文件信息</li>
              </ul>

              <div className="mt-3" style={{ fontWeight: 500 }}>滞后原因功能</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>滞后节点可点击展开，显示具体滞后原因标签和详细说明</li>
                <li>滞后原因分类：资金原因、场地原因、招投标原因、汛期原因、自然灾害原因、国家政策原因、项目调整原因、审批进度原因、项目规划变更原因、政策处理原因、季节原因、不利气候原因、周边项目施工影响、设计方案变更原因</li>
                <li>滞后说明包含：原因标签 + 预计延期天数 + 协调进展描述</li>
              </ul>
            </div>}
            interaction={<ul className="list-disc list-inside space-y-0.5">
              <li><strong>点击已完成节点</strong> → 展开该节点详情，显示已提交材料列表</li>
              <li><strong>点击滞后节点</strong> → 展开该节点详情，显示滞后原因说明</li>
              <li><strong>点击材料项</strong> → 弹出材料预览弹窗</li>
              <li>同一时间只能展开一个节点（手风琴效果）</li>
              <li>再次点击已展开节点 → 收起</li>
              <li>待开始和进行中节点不可点击展开</li>
            </ul>}
          />
        </Section>

        {/* ===== 5. 布局与视觉规范 ===== */}
        <Section num="5" title="布局与视觉规范">
          <SubSection title="5.1 整体布局">
            <ul className="list-disc list-inside space-y-1 mb-3">
              <li>设计分辨率：1920 × 1080（全屏无滚动）</li>
              <li>顶部导航栏高度：64px</li>
              <li>左右面板宽度：各320px</li>
              <li>中间区域：自适应剩余宽度（百度地图全屏底图）</li>
            </ul>
            <pre className="bg-gray-50 p-4 rounded border border-gray-200 text-gray-600 overflow-x-auto" style={{ fontSize: '12px', lineHeight: 1.6 }}>
{`┌────────────────────── 顶部导航栏 (64px) ──────────────────────┐
│ [月份][面包屑]      [标题+装饰翼]      [辖区选择器][时间]  │
├──────────┬────────────────────────────┬──────────┤
│          │    [顶部主指标卡片×2]       │          │
│  左侧面板 │                            │  右侧面板 │
│  (320px) │   百度地图全屏底图           │  (320px) │
│          │                            │          │
│          │   [地图模式切换按钮]         │          │
└──────────┴────────────────────────────┴──────────┘`}
            </pre>
            <div className="mt-3 text-gray-600" style={{ fontSize: '12px' }}>
              <strong>层级关系</strong>：地图(z-0) → 装饰层(z-1) → 悬浮UI层(z-10) → 导航(z-50) → 指标(z-60) → 弹窗(z-100/200)
            </div>
          </SubSection>

          <SubSection title="5.2 面板样式">
            <ul className="list-disc list-inside space-y-1">
              <li>背景：rgba(0,20,50,0.72) + backdrop-filter: blur(12px) 毛玻璃效果</li>
              <li>边框：1px solid rgba(0,180,255,0.15)</li>
              <li>阴影：0 0 20px rgba(0,50,120,0.15), inset 0 1px 0 rgba(0,180,255,0.08)</li>
              <li>圆角：8px</li>
            </ul>
          </SubSection>

          <SubSection title="5.3 色彩体系">
            <Table
              headers={['用途', '色值', '场景']}
              rows={[
                ['优秀', '#00e676', '下降≥25%的标签、数字、进度条'],
                ['达标', '#64b5f6', '下降≥20%的标签、主题蓝'],
                ['未达标', '#ff5252', '下降<20%的标签、告警'],
                ['主题蓝', '#00b4ff', '标题、图标、交互高亮'],
                ['辅助文字', '#4a8cb8 / #6a9ec0', '标签、次要信息'],
                ['主要文字', '#a0d8ff / #e0e8f0', '数据文字、内容'],
                ['背景深色', '#05152e / #030d1a', '地图背景、弹窗背景'],
              ]}
            />
          </SubSection>
        </Section>

        {/* ===== 6. 性能指标 ===== */}
        <Section num="6" title="性能指标">
          <Table
            headers={['指标', '目标值', '说明']}
            rows={[
              ['首屏渲染时间', '< 3秒', '含百度地图加载'],
              ['据刷新响应时间', '< 1秒', '月份切换/层级下钻后的数据重算和UI更新'],
              ['地图覆盖物渲染', '< 500ms', '1000个学校标记点的全量渲染'],
              ['弹窗打开响应', '< 200ms', '点击学校后详情弹窗出现'],
              ['并发支撑', '50用户', '展厅场景，非高并发'],
              ['系统可用性', '99.5%', '展厅大屏7×12小时运行'],
              ['浏览器兼容', 'Chrome 90+', '展厅专用设备，指定浏览器'],
              ['内存占用', '< 500MB', '长时间运行不内存泄漏'],
            ]}
          />
        </Section>

        {/* ===== 7. 验收标准 ===== */}
        <Section num="7" title="验收标准">
          <SubSection title="7.1 功能验收">
            <CheckList items={[
              '月份筛选器切换后，所有面板数据正确联动刷新',
              '四级下钻（省→市→区县→学校详情）流程通畅，面包屑正确更新',
              '辖区下钻选择器的层级树正确展示，点击跳转准确',
              '顶部两个主指标卡片悬停弹窗正常显示/隐藏',
              '达标率和下降均值的计算结果与原始数据一致',
              '左侧面板在省/市级显示区县分析，区县级显示中队视图',
              '中队列表展开/折叠交互正常，展示正确的下属学校',
              '右侧面板四分类筛选按钮正常切换，搜索和排序功能有效',
              '右侧面板每行显示迷你治理进度条，颜色按进度分级正确',
              '点击学校行展开内联二级看板，显示核心指标+12项明细信息',
              '二级看板手风琴效果正常（同时只展开一个，再次点击收起）',
              '二级看板「查看完整详情」按钮正确打开学校详情弹窗',
              '搜索框支持模糊搜索，结果自动联动地图定位高亮',
              'Excel导出按钮正常导出当前筛选后的学校清单（16列完整字段）',
              '学校详情弹窗双栏布局正确展示：左栏信息+图表、右栏治理进度',
              '学校详情弹窗头部仅显示学校名称、状态标签和关闭按钮',
              '治理进度条正确显示0-100%进度，刻度线和标签对齐',
              '10个治理节点状态（已完成/进行中/滞后/待开始）正确判定和显示',
              '已完成节点点击展开可查看已提交材料列表',
              '材料预览弹窗正常弹出，显示文件预览区域和文件信息',
              '滞后节点展开可查看滞后原因标签和详细说明',
              '节点展开/收起手风琴效果正常工作',
              '百度地图正常加载，深色主题样式应用正确',
              '柱状图模式和撒点模式切换正常，覆盖物正确渲染',
              '省级视图悬浮信息卡跟随鼠标显示，下钻后隐藏',
              '地图视角跟随下钻层级自动调整中心点和缩放级别',
              '撒点模式缩放联动（zoom<13聚合/zoom≥13撒点）正常工作',
            ]} />
          </SubSection>
          <SubSection title="7.2 数据验收">
            <CheckList items={[
              '全省学校总数 = 1000所',
              '达标率计算：(excellent+standard) / total × 100%',
              '下降均值计算：AVG(|index_change_pct|)',
              '学校状态判定：fail(<20%) / standard(20-25%) / excellent(≥25%)',
              '中队达标判定：未达标学校数=0 OR 未达标占比<30%',
              '区县达标判定：avgDecline >= 20%',
            ]} />
          </SubSection>
          <SubSection title="7.3 性能验收">
            <CheckList items={[
              '首屏加载时间 < 3秒',
              '层级切换响应 < 1秒',
              '地图覆盖物渲染 < 500ms',
              '无内存泄漏（连续运行8小时稳定）',
            ]} />
          </SubSection>
          <SubSection title="7.4 异常处理">
            <CheckList items={[
              '百度地图加载失败时显示友好提示',
              '空数据时各面板显示空状态提示',
              '地图覆盖物清理异常时静默处理（try-catch）',
              'window.innerWidth 访问异常时提供默认值（1920）',
            ]} />
          </SubSection>
        </Section>

        {/* ===== 8. 附录 ===== */}
        <Section num="8" title="附录">
          <SubSection title="8.1 浙江省行政区划覆盖范围">
            <Table
              headers={['城市', '区县数量', '学校配额', '中心经纬度']}
              rows={[
                ['杭州市', '9', '220', '(120.15, 30.27)'],
                ['宁波市', '8', '160', '(121.55, 29.87)'],
                ['温州市', '7', '135', '(120.67, 28.00)'],
                ['嘉兴市', '6', '85', '(120.75, 30.77)'],
                ['湖州市', '5', '63', '(120.09, 30.89)'],
                ['绍兴市', '5', '80', '(120.58, 30.00)'],
                ['金华市', '5', '75', '(119.65, 29.08)'],
                ['衢州市', '5', '55', '(118.87, 28.94)'],
                ['舟山市', '3', '30', '(122.11, 30.04)'],
                ['台州市', '6', '55', '(121.42, 28.66)'],
                ['丽水市', '5', '42', '(119.92, 28.47)'],
              ]}
            />
          </SubSection>

          <SubSection title="8.2 用户组架构映射关系">
            <pre className="bg-gray-50 p-4 rounded border border-gray-200 text-gray-600 overflow-x-auto" style={{ fontSize: '12px', lineHeight: 1.8 }}>
{`浙江省交警总队（省级） ─── 大屏"省"视图
  ├── 杭州交警支队（市级） ─── 大屏"市"视图
  │     ├── 西湖交警大队（区县级） ─── 大屏"区县"视图
  │     │     ├── 三墩中队 ─── 左侧面板"中队达标视图"
  │     │     ├── 文新中队
  │     │     ├── 北山中队
  │     │     ├── 翠苑中队
  │     │     └── 蒋村中队
  │     ├── 上城交警大队
  │     │     ├── 望江中队
  │     │     └── ...
  │     └── ...
  ├── 宁波交警支队
  │     └── ...
  └── ...（共11个地市）`}
            </pre>
          </SubSection>

          <SubSection title="8.3 考核目标定义">
            <ul className="list-disc list-inside space-y-1">
              <li><strong>基准期</strong>：以系统上线前的拥堵影指数为基准（具体基准期由数据分析团队定义）</li>
              <li><strong>考核期</strong>：2026年底</li>
              <li><strong>达标标准</strong>：拥堵影响指数相比基准期下降20%</li>
              <li><strong>优秀标准</strong>：拥堵影响指数相比基准期下降25%</li>
              <li><strong>拥堵影响指数</strong>：综合考虑拥堵长度（km）、拥堵程度（指数）、拥堵时长（min）的复合指标，由数据分析团队按月计算产出</li>
            </ul>
          </SubSection>
        </Section>

        {/* 页脚 */}
        <div className="mt-16 pt-6 border-t border-gray-200 text-center text-gray-400" style={{ fontSize: '12px' }}>
          <div>浙江省学校拥堵影响指数监测大屏 - 产品需求文档 V1.2</div>
          <div className="mt-1">编写日期：2026年3月18日 | 文档状态：待评审</div>
        </div>
      </div>

      {/* 打印样式 */}
      <style>{`
        @media print {
          .print\\:hidden { display: none !important; }
          body { background: white !important; }
          #prd-doc { position: static !important; overflow: visible !important; }
          @page { margin: 15mm 12mm; size: A4; }
          .break-inside-avoid { break-inside: avoid; }
        }
      `}</style>
    </div>
  );
}

/* ===== 辅助组件 ===== */

function Section({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10" style={{ pageBreakInside: 'auto' }}>
      <h2 className="flex items-center gap-3 pb-2 mb-4 border-b-2 border-blue-600 text-gray-800" style={{ fontSize: '20px', fontWeight: 700 }}>
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white" style={{ fontSize: '14px', fontWeight: 700, flexShrink: 0 }}>{num}</span>
        {title}
      </h2>
      {children}
    </div>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5 break-inside-avoid">
      <h3 className="text-gray-700 mb-2" style={{ fontSize: '15px', fontWeight: 600 }}>{title}</h3>
      {children}
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-gray-700" style={{ fontSize: '12px' }}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="text-left py-2 px-2 bg-gray-100 border border-gray-200" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className="py-1.5 px-2 border border-gray-200">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InfoList({ items }: { items: { label: string; value: React.ReactNode }[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i}>
          <span className="inline-block px-2 py-0.5 rounded bg-blue-50 text-blue-700 mr-2" style={{ fontSize: '12px', fontWeight: 600 }}>{item.label}</span>
          <div className="mt-1 text-gray-700 pl-1" style={{ fontSize: '13px' }}>{item.value}</div>
        </div>
      ))}
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="bg-gray-50 p-3 rounded border border-gray-200 text-gray-600 overflow-x-auto mt-1" style={{ fontSize: '12px', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
      {code}
    </pre>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <div className="space-y-1">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-2" style={{ fontSize: '13px' }}>
          <span className="inline-block w-4 h-4 border border-gray-300 rounded flex-shrink-0 mt-0.5" />
          <span className="text-gray-700">{item}</span>
        </div>
      ))}
    </div>
  );
}

function FeatureDetail({ id, name, description, userStory, calcLogic, interaction, io, boundary }: {
  id: string;
  name: string;
  description: string;
  userStory?: string;
  calcLogic?: React.ReactNode;
  interaction?: React.ReactNode;
  io?: { input: string; output: string };
  boundary?: string;
}) {
  return (
    <div className="mb-6 p-4 rounded-lg border border-gray-200 bg-white break-inside-avoid" style={{ pageBreakInside: 'avoid' }}>
      <h4 className="text-gray-800 mb-2" style={{ fontSize: '15px', fontWeight: 600 }}>{id} {name}</h4>
      <div className="space-y-2" style={{ fontSize: '13px' }}>
        <div><Label text="功能描述" /><span className="text-gray-700">{description}</span></div>
        {userStory && <div><Label text="用户故事" /><span className="text-gray-600 italic">{userStory}</span></div>}
        {io && <div>
          <Label text="输入/输出" />
          <span className="text-gray-700">输入：{io.input} → 输出：{io.output}</span>
        </div>}
        {calcLogic && <div><Label text="计算逻辑" /><div className="mt-1 text-gray-700">{calcLogic}</div></div>}
        {interaction && <div><Label text="交互说明" /><div className="mt-1 text-gray-700">{interaction}</div></div>}
        {boundary && <div><Label text="边界条件" /><span className="text-gray-600">{boundary}</span></div>}
      </div>
    </div>
  );
}

function Label({ text }: { text: string }) {
  return <span className="inline-block px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 mr-2 mb-1" style={{ fontSize: '11px', fontWeight: 600 }}>{text}</span>;
}