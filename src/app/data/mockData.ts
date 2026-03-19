// 浙江省学校拥堵影响指数监测大屏 - Mock Data

export interface SchoolData {
  id: string;
  name: string;
  district: string;
  city: string;
  squad: string;
  address: string;
  type: string;
  studentCount: number;
  lat: number;
  lng: number;
  congestionIndex: number;
  indexChange: number; // negative means decreased
  morningPeak: string;
  afternoonPeak: string;
  trafficOrg: string;
  morningCongestionDuration: number;
  afternoonCongestionDuration: number;
  provinceRank: number;
  cityRank: number;
  status: 'excellent' | 'standard' | 'fail';
  responsiblePerson: string;
  phone: string;
  impactLength: number;
  impactDegree: number;
  impactDuration: number;
  hourlyData: number[];
  summerHourlyData: number[];
  impactHourlyData: number[];
}

export interface DistrictData {
  name: string;
  city: string;
  totalSchools: number;
  standardSchools: number;
  excellentSchools: number;
  failSchools: number;
  avgDecline: number;
  isCompliant: boolean;
}

export interface CityData {
  name: string;
  code: string;
  totalSchools: number;
  standardSchools: number;
  excellentSchools: number;
  failSchools: number;
  avgDecline: number;
  districts: DistrictData[];
  centerLat: number;
  centerLng: number;
}

export interface MonthlyData {
  month: string;
  complianceCount: number;
  complianceRate: number;
  avgDecline: number;
  impactLength: number;
  impactDegree: number;
  impactDuration: number;
  standardCount: number;
  excellentCount: number;
}

// 月度历史数据
export const monthlyHistory: MonthlyData[] = [
  { month: '2025-09', complianceCount: 420, complianceRate: 42.0, avgDecline: 15.2, impactLength: 4.8, impactDegree: 8.5, impactDuration: 42, standardCount: 120, excellentCount: 300 },
  { month: '2025-10', complianceCount: 480, complianceRate: 48.0, avgDecline: 17.8, impactLength: 4.6, impactDegree: 7.9, impactDuration: 38, standardCount: 130, excellentCount: 350 },
  { month: '2025-11', complianceCount: 520, complianceRate: 52.0, avgDecline: 19.5, impactLength: 4.5, impactDegree: 6.8, impactDuration: 35, standardCount: 135, excellentCount: 385 },
  { month: '2025-12', complianceCount: 560, complianceRate: 56.0, avgDecline: 21.3, impactLength: 3.8, impactDegree: 5.5, impactDuration: 33, standardCount: 140, excellentCount: 420 },
  { month: '2026-01', complianceCount: 610, complianceRate: 61.0, avgDecline: 23.1, impactLength: 3.0, impactDegree: 5.1, impactDuration: 28, standardCount: 145, excellentCount: 465 },
  { month: '2026-02', complianceCount: 650, complianceRate: 65.0, avgDecline: 24.8, impactLength: 2.4, impactDegree: 4.2, impactDuration: 20, standardCount: 148, excellentCount: 502 },
  { month: '2026-03', complianceCount: 682, complianceRate: 68.2, avgDecline: 26.5, impactLength: 1.8, impactDegree: 3.1, impactDuration: 15, standardCount: 150, excellentCount: 532 },
];

// 下降比例分布数据
export const declineDistribution = [
  { range: '0-5%', count: 38 },
  { range: '5-10%', count: 52 },
  { range: '10-15%', count: 68 },
  { range: '15-20%', count: 160 },
  { range: '20-25%', count: 185 },
  { range: '25-30%', count: 142 },
  { range: '30-35%', count: 128 },
  { range: '35-40%', count: 95 },
  { range: '40-45%', count: 62 },
  { range: '45-50%', count: 38 },
  { range: '50%+', count: 32 },
];

// 各地市数据
export const cityData: CityData[] = [
  {
    name: '杭州市', code: 'hangzhou', totalSchools: 180, standardSchools: 42, excellentSchools: 48, failSchools: 52, avgDecline: 27.8,
    centerLat: 30.27, centerLng: 120.15,
    districts: [
      { name: '西湖区', city: '杭州市', totalSchools: 28, standardSchools: 7, excellentSchools: 8, failSchools: 7, avgDecline: 28.5, isCompliant: true },
      { name: '上城区', city: '杭州市', totalSchools: 22, standardSchools: 5, excellentSchools: 7, failSchools: 5, avgDecline: 30.2, isCompliant: true },
      { name: '拱墅区', city: '杭州市', totalSchools: 20, standardSchools: 5, excellentSchools: 5, failSchools: 6, avgDecline: 25.8, isCompliant: true },
      { name: '滨江区', city: '杭州市', totalSchools: 18, standardSchools: 4, excellentSchools: 5, failSchools: 5, avgDecline: 27.1, isCompliant: true },
      { name: '萧山区', city: '杭州市', totalSchools: 25, standardSchools: 6, excellentSchools: 6, failSchools: 8, avgDecline: 24.3, isCompliant: true },
      { name: '余杭区', city: '杭州市', totalSchools: 22, standardSchools: 5, excellentSchools: 6, failSchools: 6, avgDecline: 26.7, isCompliant: true },
      { name: '临平区', city: '杭州市', totalSchools: 18, standardSchools: 4, excellentSchools: 4, failSchools: 6, avgDecline: 23.9, isCompliant: false },
      { name: '钱塘区', city: '杭州市', totalSchools: 15, standardSchools: 3, excellentSchools: 4, failSchools: 5, avgDecline: 25.1, isCompliant: true },
      { name: '富阳区', city: '杭州市', totalSchools: 12, standardSchools: 3, excellentSchools: 3, failSchools: 4, avgDecline: 22.8, isCompliant: true },
    ]
  },
  {
    name: '宁波市', code: 'ningbo', totalSchools: 150, standardSchools: 38, excellentSchools: 35, failSchools: 45, avgDecline: 25.6,
    centerLat: 29.87, centerLng: 121.55,
    districts: [
      { name: '海曙区', city: '宁波市', totalSchools: 22, standardSchools: 6, excellentSchools: 5, failSchools: 6, avgDecline: 26.4, isCompliant: true },
      { name: '江北区', city: '宁波市', totalSchools: 18, standardSchools: 5, excellentSchools: 4, failSchools: 5, avgDecline: 25.1, isCompliant: true },
      { name: '镇海区', city: '宁波市', totalSchools: 15, standardSchools: 4, excellentSchools: 4, failSchools: 4, avgDecline: 27.8, isCompliant: true },
      { name: '北仑区', city: '宁波市', totalSchools: 18, standardSchools: 4, excellentSchools: 4, failSchools: 6, avgDecline: 23.5, isCompliant: false },
      { name: '鄞州区', city: '宁波市', totalSchools: 25, standardSchools: 6, excellentSchools: 6, failSchools: 8, avgDecline: 24.2, isCompliant: true },
      { name: '奉化区', city: '宁波市', totalSchools: 14, standardSchools: 3, excellentSchools: 3, failSchools: 5, avgDecline: 22.9, isCompliant: false },
      { name: '余姚市', city: '宁波市', totalSchools: 20, standardSchools: 5, excellentSchools: 5, failSchools: 6, avgDecline: 26.1, isCompliant: true },
      { name: '慈溪市', city: '宁波市', totalSchools: 18, standardSchools: 5, excellentSchools: 4, failSchools: 5, avgDecline: 27.3, isCompliant: true },
    ]
  },
  {
    name: '温州市', code: 'wenzhou', totalSchools: 130, standardSchools: 32, excellentSchools: 30, failSchools: 40, avgDecline: 24.8,
    centerLat: 28.00, centerLng: 120.67,
    districts: [
      { name: '鹿城区', city: '温州市', totalSchools: 22, standardSchools: 6, excellentSchools: 5, failSchools: 6, avgDecline: 25.7, isCompliant: true },
      { name: '龙湾区', city: '温州市', totalSchools: 18, standardSchools: 4, excellentSchools: 4, failSchools: 6, avgDecline: 23.4, isCompliant: false },
      { name: '瓯海区', city: '温州市', totalSchools: 20, standardSchools: 5, excellentSchools: 5, failSchools: 6, avgDecline: 24.8, isCompliant: true },
      { name: '洞头区', city: '温州市', totalSchools: 10, standardSchools: 3, excellentSchools: 2, failSchools: 3, avgDecline: 22.1, isCompliant: false },
      { name: '乐清市', city: '温州市', totalSchools: 22, standardSchools: 5, excellentSchools: 5, failSchools: 7, avgDecline: 25.3, isCompliant: true },
      { name: '瑞安市', city: '温州市', totalSchools: 20, standardSchools: 5, excellentSchools: 5, failSchools: 6, avgDecline: 26.1, isCompliant: true },
      { name: '永嘉县', city: '温州市', totalSchools: 18, standardSchools: 4, excellentSchools: 4, failSchools: 6, avgDecline: 24.2, isCompliant: false },
    ]
  },
  {
    name: '嘉兴市', code: 'jiaxing', totalSchools: 85, standardSchools: 22, excellentSchools: 20, failSchools: 25, avgDecline: 25.2,
    centerLat: 30.77, centerLng: 120.75,
    districts: [
      { name: '南湖区', city: '嘉兴市', totalSchools: 15, standardSchools: 4, excellentSchools: 4, failSchools: 4, avgDecline: 26.3, isCompliant: true },
      { name: '秀洲区', city: '嘉兴市', totalSchools: 12, standardSchools: 3, excellentSchools: 3, failSchools: 3, avgDecline: 27.1, isCompliant: true },
      { name: '海宁市', city: '嘉兴市', totalSchools: 15, standardSchools: 4, excellentSchools: 3, failSchools: 5, avgDecline: 23.8, isCompliant: false },
      { name: '平湖市', city: '嘉兴市', totalSchools: 14, standardSchools: 4, excellentSchools: 3, failSchools: 4, avgDecline: 25.5, isCompliant: true },
      { name: '桐乡市', city: '嘉兴市', totalSchools: 15, standardSchools: 4, excellentSchools: 4, failSchools: 4, avgDecline: 24.8, isCompliant: true },
      { name: '嘉善县', city: '嘉兴市', totalSchools: 14, standardSchools: 3, excellentSchools: 3, failSchools: 5, avgDecline: 23.2, isCompliant: false },
    ]
  },
  {
    name: '湖州市', code: 'huzhou', totalSchools: 65, standardSchools: 18, excellentSchools: 16, failSchools: 17, avgDecline: 27.3,
    centerLat: 30.89, centerLng: 120.09,
    districts: [
      { name: '吴兴区', city: '湖州市', totalSchools: 15, standardSchools: 4, excellentSchools: 4, failSchools: 4, avgDecline: 28.1, isCompliant: true },
      { name: '南浔区', city: '湖州市', totalSchools: 12, standardSchools: 3, excellentSchools: 3, failSchools: 3, avgDecline: 27.5, isCompliant: true },
      { name: '德清县', city: '湖州市', totalSchools: 13, standardSchools: 4, excellentSchools: 3, failSchools: 3, avgDecline: 28.7, isCompliant: true },
      { name: '长兴县', city: '湖州市', totalSchools: 13, standardSchools: 4, excellentSchools: 3, failSchools: 3, avgDecline: 26.2, isCompliant: true },
      { name: '安吉县', city: '湖州市', totalSchools: 12, standardSchools: 3, excellentSchools: 3, failSchools: 4, avgDecline: 25.8, isCompliant: true },
    ]
  },
  {
    name: '绍兴市', code: 'shaoxing', totalSchools: 80, standardSchools: 20, excellentSchools: 18, failSchools: 24, avgDecline: 25.9,
    centerLat: 30.00, centerLng: 120.58,
    districts: [
      { name: '越城区', city: '绍兴市', totalSchools: 18, standardSchools: 5, excellentSchools: 4, failSchools: 5, avgDecline: 26.8, isCompliant: true },
      { name: '柯桥区', city: '绍兴市', totalSchools: 16, standardSchools: 4, excellentSchools: 4, failSchools: 4, avgDecline: 27.5, isCompliant: true },
      { name: '上虞区', city: '绍兴市', totalSchools: 15, standardSchools: 4, excellentSchools: 3, failSchools: 5, avgDecline: 24.2, isCompliant: false },
      { name: '诸暨市', city: '绍兴市', totalSchools: 16, standardSchools: 4, excellentSchools: 4, failSchools: 4, avgDecline: 26.1, isCompliant: true },
      { name: '嵊州市', city: '绍兴市', totalSchools: 15, standardSchools: 3, excellentSchools: 3, failSchools: 6, avgDecline: 23.5, isCompliant: false },
    ]
  },
  {
    name: '金华市', code: 'jinhua', totalSchools: 78, standardSchools: 20, excellentSchools: 18, failSchools: 24, avgDecline: 25.1,
    centerLat: 29.08, centerLng: 119.65,
    districts: [
      { name: '婺城区', city: '金华市', totalSchools: 15, standardSchools: 4, excellentSchools: 4, failSchools: 4, avgDecline: 26.3, isCompliant: true },
      { name: '金东区', city: '金华市', totalSchools: 12, standardSchools: 3, excellentSchools: 3, failSchools: 3, avgDecline: 27.1, isCompliant: true },
      { name: '义乌市', city: '金华市', totalSchools: 18, standardSchools: 5, excellentSchools: 4, failSchools: 5, avgDecline: 24.8, isCompliant: true },
      { name: '东阳市', city: '金华市', totalSchools: 15, standardSchools: 4, excellentSchools: 3, failSchools: 5, avgDecline: 23.5, isCompliant: false },
      { name: '永康市', city: '金华市', totalSchools: 18, standardSchools: 4, excellentSchools: 4, failSchools: 7, avgDecline: 24.1, isCompliant: false },
    ]
  },
  {
    name: '衢州市', code: 'quzhou', totalSchools: 48, standardSchools: 14, excellentSchools: 12, failSchools: 12, avgDecline: 28.5,
    centerLat: 28.94, centerLng: 118.87,
    districts: [
      { name: '柯城区', city: '衢州市', totalSchools: 12, standardSchools: 4, excellentSchools: 3, failSchools: 2, avgDecline: 30.2, isCompliant: true },
      { name: '衢江区', city: '衢州市', totalSchools: 10, standardSchools: 3, excellentSchools: 3, failSchools: 2, avgDecline: 29.1, isCompliant: true },
      { name: '江山市', city: '衢州市', totalSchools: 12, standardSchools: 3, excellentSchools: 3, failSchools: 3, avgDecline: 27.5, isCompliant: true },
      { name: '龙游县', city: '衢州市', totalSchools: 8, standardSchools: 2, excellentSchools: 2, failSchools: 3, avgDecline: 25.8, isCompliant: false },
      { name: '常山县', city: '衢州市', totalSchools: 6, standardSchools: 2, excellentSchools: 1, failSchools: 2, avgDecline: 28.9, isCompliant: true },
    ]
  },
  {
    name: '舟山市', code: 'zhoushan', totalSchools: 30, standardSchools: 10, excellentSchools: 8, failSchools: 5, avgDecline: 30.2,
    centerLat: 30.04, centerLng: 122.11,
    districts: [
      { name: '定海区', city: '舟山市', totalSchools: 12, standardSchools: 4, excellentSchools: 3, failSchools: 2, avgDecline: 31.5, isCompliant: true },
      { name: '普陀区', city: '舟山市', totalSchools: 10, standardSchools: 3, excellentSchools: 3, failSchools: 2, avgDecline: 29.8, isCompliant: true },
      { name: '岱山县', city: '舟山市', totalSchools: 8, standardSchools: 3, excellentSchools: 2, failSchools: 1, avgDecline: 29.1, isCompliant: true },
    ]
  },
  {
    name: '台州市', code: 'taizhou', totalSchools: 82, standardSchools: 22, excellentSchools: 18, failSchools: 26, avgDecline: 24.5,
    centerLat: 28.66, centerLng: 121.42,
    districts: [
      { name: '椒江区', city: '台州市', totalSchools: 15, standardSchools: 4, excellentSchools: 4, failSchools: 4, avgDecline: 25.8, isCompliant: true },
      { name: '黄岩区', city: '台州市', totalSchools: 14, standardSchools: 4, excellentSchools: 3, failSchools: 4, avgDecline: 24.2, isCompliant: true },
      { name: '路桥区', city: '台州市', totalSchools: 13, standardSchools: 3, excellentSchools: 3, failSchools: 4, avgDecline: 24.8, isCompliant: true },
      { name: '温岭市', city: '台州市', totalSchools: 16, standardSchools: 4, excellentSchools: 3, failSchools: 6, avgDecline: 22.5, isCompliant: false },
      { name: '临海市', city: '台州市', totalSchools: 14, standardSchools: 4, excellentSchools: 3, failSchools: 5, avgDecline: 23.8, isCompliant: false },
      { name: '玉环市', city: '台州市', totalSchools: 10, standardSchools: 3, excellentSchools: 2, failSchools: 3, avgDecline: 26.1, isCompliant: true },
    ]
  },
  {
    name: '丽水市', code: 'lishui', totalSchools: 42, standardSchools: 12, excellentSchools: 10, failSchools: 10, avgDecline: 28.8,
    centerLat: 28.47, centerLng: 119.92,
    districts: [
      { name: '莲都区', city: '丽水市', totalSchools: 12, standardSchools: 4, excellentSchools: 3, failSchools: 2, avgDecline: 30.5, isCompliant: true },
      { name: '龙泉市', city: '丽水市', totalSchools: 8, standardSchools: 2, excellentSchools: 2, failSchools: 2, avgDecline: 28.2, isCompliant: true },
      { name: '青田县', city: '丽水市', totalSchools: 8, standardSchools: 2, excellentSchools: 2, failSchools: 2, avgDecline: 27.5, isCompliant: true },
      { name: '缙云县', city: '丽水市', totalSchools: 7, standardSchools: 2, excellentSchools: 2, failSchools: 1, avgDecline: 29.8, isCompliant: true },
      { name: '遂昌县', city: '丽水市', totalSchools: 7, standardSchools: 2, excellentSchools: 1, failSchools: 3, avgDecline: 27.1, isCompliant: false },
    ]
  },
];

// Generate hourly data (00:00 to 23:00, 24 hours)
// 开学期间流量：上学高峰(7:00-9:00)和放学高峰(15:00-18:00)明显
function generateHourlyData(): number[] {
  const base = [
    // 00  01   02   03   04   05   06   07   08   09   10   11
      18,  12,   8,   6,   5,   8,  20,  45, 220, 260, 180, 110,
    // 12  13   14   15   16   17   18   19   20   21   22   23
      85,  75,  80, 120, 200, 240, 210, 140,  90,  65,  50,  35
  ];
  return base.map(v => Math.max(0, v + Math.floor(Math.random() * 30 - 15)));
}

// 暑假期间流量：无上下学高峰，整体平缓较低
function generateSummerHourlyData(): number[] {
  const base = [
    // 00  01   02   03   04   05   06   07   08   09   10   11
      10,   8,   5,   4,   3,   3,   5,  20,  35,  50,  60,  65,
    // 12  13   14   15   16   17   18   19   20   21   22   23
      55,  50,  55,  60,  65,  70,  60,  50,  40,  30,  22,  15
  ];
  return base.map(v => Math.max(0, v + Math.floor(Math.random() * 15 - 7)));
}

// 影响程度得分(0-100)：在上下学高峰时段影响最大
function generateImpactHourlyData(): number[] {
  const base = [
    // 00  01   02   03   04   05   06   07   08   09   10   11
       2,   1,   0,   0,   0,   0,   1,  15,  78,  85,  55,  20,
    // 12  13   14   15   16   17   18   19   20   21   22   23
      12,   8,  10,  25,  65,  80,  70,  35,  15,   8,   5,   3
  ];
  return base.map(v => Math.min(100, Math.max(0, v + Math.floor(Math.random() * 10 - 5))));
}

// 生成学校数据
const schoolNames = [
  '实验小学', '第一中学', '育才小学', '文澜中学', '学军小学', '求是小学',
  '翠苑中学', '保俶塔实验学校', '行知中学', '采荷中学', '天长小学', '胜利小学',
  '建兰中学', '启正中学', '春蕾中学', '长寿桥小学', '卖鱼桥小学', '大关中学',
  '文三教育集团', '崇文实验学校', '长青小学', '濮家小学', '青蓝小学', '朝晖中学'
];

// 各区县下属中队映射
const districtSquadsMap: Record<string, string[]> = {
  '西湖区': ['三墩中队', '文新中队', '北山中队', '翠苑中队', '蒋村中队'],
  '上城区': ['望江中队', '湖滨中队', '南星中队', '紫阳中队'],
  '拱墅区': ['拱宸桥中队', '米市巷中队', '大关中队', '半山中队'],
  '滨江区': ['西兴中队', '长河中队', '浦沿中队'],
  '萧山区': ['城厢中队', '北干中队', '新街中队', '蜀山中队', '闻堰中队'],
  '余杭区': ['余杭中队', '仓前中队', '良渚中队', '瓶窑中队'],
  '临平区': ['临平中队', '南苑中队', '星桥中队', '乔司中队'],
  '钱塘区': ['白杨中队', '下沙中队', '前进中队'],
  '富阳区': ['富春中队', '银湖中队', '鹿山中队'],
  '海曙区': ['月湖中队', '白云中队', '望春中队', '段塘中队'],
  '江北区': ['中马中队', '白沙中队', '庄桥中队'],
  '镇海区': ['招宝山中队', '蛟川中队', '骆驼中队'],
  '北仑区': ['新碶中队', '小港中队', '大榭中队', '柴桥中队'],
  '鄞州区': ['钟公庙中队', '中河中队', '首南中队', '潘火中队', '姜山中队'],
  '奉化区': ['锦屏中队', '岳林中队', '溪口中队'],
  '余姚市': ['阳明中队', '梨洲中队', '凤山中队', '兰江中队'],
  '慈溪市': ['浒山中队', '古塘中队', '白沙路中队', '宗汉中队'],
  '鹿城区': ['五马中队', '南汇中队', '松台中队', '广化中队'],
  '龙湾区': ['永中中队', '蒲州中队', '海滨中队'],
  '瓯海区': ['新桥中队', '娄桥中队', '潘桥中队', '梧田中队'],
  '洞头区': ['北岙中队', '元觉中队'],
  '乐清市': ['乐成中队', '柳市中队', '虹桥中队', '北白象中队'],
  '瑞安市': ['安阳中队', '玉海中队', '锦湖中队', '塘下中队'],
  '永嘉县': ['上塘中队', '瓯北中队', '桥头中队'],
};

function getSquadsForDistrict(districtName: string): string[] {
  if (districtSquadsMap[districtName]) return districtSquadsMap[districtName];
  const base = districtName.replace('区', '').replace('市', '').replace('县', '');
  return [`${base}一中队`, `${base}二中队`, `${base}三中队`];
}

export function generateSchools(): SchoolData[] {
  const schools: SchoolData[] = [];
  let id = 1;
  
  for (const city of cityData) {
    for (const district of city.districts) {
      const squads = getSquadsForDistrict(district.name);
      for (let i = 0; i < district.totalSchools; i++) {
        const nameIdx = i % schoolNames.length;
        const decline = 5 + Math.random() * 50;
        let status: SchoolData['status'];
        if (decline >= 25) status = 'excellent';
        else if (decline >= 20) status = 'standard';
        else status = 'fail';
        
        schools.push({
          id: `school-${id}`,
          name: `${district.name}${schoolNames[nameIdx]}`,
          district: district.name,
          city: city.name,
          squad: squads[i % squads.length],
          address: `${district.name}${['文一路', '文二路', '学院路', '教工路', '保俶路', '体育场路', '延安路', '庆春路'][i % 8]}${10 + i * 2}号`,
          type: i % 3 === 0 ? '中学' : '小学',
          studentCount: 800 + Math.floor(Math.random() * 3000),
          lat: city.centerLat + (Math.random() - 0.5) * 0.3,
          lng: city.centerLng + (Math.random() - 0.5) * 0.4,
          congestionIndex: 1.5 + Math.random() * 3,
          indexChange: -decline,
          morningPeak: '7:30-8:00',
          afternoonPeak: '15:30-17:30',
          trafficOrg: ['校内接送管理', '护学岗', '错时放学', '家长志愿者'][i % 4],
          morningCongestionDuration: 5 + Math.floor(Math.random() * 25),
          afternoonCongestionDuration: 8 + Math.floor(Math.random() * 30),
          provinceRank: id,
          cityRank: i + 1,
          status,
          responsiblePerson: ['张警官', '李警官', '王警官', '陈警官', '赵警官'][i % 5],
          phone: '138****' + String(1000 + Math.floor(Math.random() * 9000)),
          impactLength: 0.2 + Math.random() * 3,
          impactDegree: 1 + Math.random() * 4,
          impactDuration: 5 + Math.floor(Math.random() * 35),
          hourlyData: generateHourlyData(),
          summerHourlyData: generateSummerHourlyData(),
          impactHourlyData: generateImpactHourlyData(),
        });
        id++;
      }
    }
  }
  
  return schools.slice(0, 1000);
}

export const allSchools = generateSchools();

// 获取所有区县
export function getAllDistricts(): DistrictData[] {
  return cityData.flatMap(city => city.districts);
}

// 统计指标
export function getOverallStats() {
  const total = 1000;
  const currentMonth = monthlyHistory[monthlyHistory.length - 1];
  const compliantCount = currentMonth.complianceCount;
  const allDistricts = getAllDistricts();
  const compliantDistricts = allDistricts.filter(d => d.isCompliant);
  
  return {
    totalSchools: total,
    complianceRate: currentMonth.complianceRate,
    complianceCount: compliantCount,
    avgDecline: currentMonth.avgDecline,
    totalDistricts: allDistricts.length,
    compliantDistricts: compliantDistricts.length,
    districtComplianceRate: (compliantDistricts.length / allDistricts.length * 100).toFixed(1),
  };
}

// 月份选项
export const monthOptions = [
  '2025-09', '2025-10', '2025-11', '2025-12',
  '2026-01', '2026-02', '2026-03'
];

// 辖区筛选选项
export const jurisdictionOptions = {
  level1: ['浙江省交警总队'],
  level2: cityData.map(c => c.name.replace('市', '') + '交警支队'),
  level3: cityData.flatMap(c => c.districts.map(d => d.name.replace('区', '').replace('市', '').replace('县', '') + '交警大队')),
  level4: ['三墩交警中队', '文新交警中队', '北山交警中队', '翠苑交警中队'],
};

// 区县中心坐标（杭州市各区为主，其他城市自动生成）
export const districtCenters: Record<string, { lng: number; lat: number }> = {
  // 杭州市
  '西湖区': { lng: 120.10, lat: 30.26 },
  '上城区': { lng: 120.17, lat: 30.25 },
  '拱墅区': { lng: 120.14, lat: 30.32 },
  '滨江区': { lng: 120.19, lat: 30.21 },
  '萧山区': { lng: 120.27, lat: 30.18 },
  '余杭区': { lng: 120.00, lat: 30.42 },
  '临平区': { lng: 120.30, lat: 30.42 },
  '钱塘区': { lng: 120.48, lat: 30.30 },
  '富阳区': { lng: 119.96, lat: 30.05 },
  // 宁波市
  '海曙区': { lng: 121.55, lat: 29.87 },
  '江北区': { lng: 121.56, lat: 29.89 },
  '镇海区': { lng: 121.71, lat: 29.95 },
  '北仑区': { lng: 121.84, lat: 29.90 },
  '鄞州区': { lng: 121.55, lat: 29.82 },
  '奉化区': { lng: 121.41, lat: 29.66 },
  '余姚市': { lng: 121.15, lat: 30.04 },
  '慈溪市': { lng: 121.23, lat: 30.17 },
  // 温州市
  '鹿城区': { lng: 120.65, lat: 28.02 },
  '龙湾区': { lng: 120.81, lat: 27.93 },
  '瓯海区': { lng: 120.63, lat: 27.97 },
  '洞头区': { lng: 121.16, lat: 27.84 },
  '乐清市': { lng: 120.98, lat: 28.12 },
  '瑞安市': { lng: 120.65, lat: 27.78 },
  '永嘉县': { lng: 120.69, lat: 28.15 },
  // 嘉兴市
  '南湖区': { lng: 120.78, lat: 30.75 },
  '秀洲区': { lng: 120.71, lat: 30.76 },
  '海宁市': { lng: 120.68, lat: 30.51 },
  '平湖市': { lng: 121.02, lat: 30.70 },
  '桐乡市': { lng: 120.57, lat: 30.63 },
  '嘉善县': { lng: 120.93, lat: 30.83 },
  // 湖州市
  '吴兴区': { lng: 120.12, lat: 30.86 },
  '南浔区': { lng: 120.42, lat: 30.85 },
  '德清县': { lng: 119.97, lat: 30.54 },
  '长兴县': { lng: 119.91, lat: 31.00 },
  '安吉县': { lng: 119.68, lat: 30.64 },
  // 绍兴市
  '越城区': { lng: 120.58, lat: 30.00 },
  '柯桥区': { lng: 120.49, lat: 30.08 },
  '上虞区': { lng: 120.87, lat: 30.03 },
  '诸暨市': { lng: 120.24, lat: 29.72 },
  '嵊州市': { lng: 120.82, lat: 29.59 },
  // 金华市
  '婺城区': { lng: 119.57, lat: 29.09 },
  '金东区': { lng: 119.69, lat: 29.10 },
  '义乌市': { lng: 120.08, lat: 29.31 },
  '东阳市': { lng: 120.24, lat: 29.29 },
  '永康市': { lng: 120.03, lat: 28.89 },
  // 衢州市
  '柯城区': { lng: 118.87, lat: 28.97 },
  '衢江区': { lng: 118.96, lat: 28.98 },
  '江山市': { lng: 118.63, lat: 28.74 },
  '龙游县': { lng: 119.17, lat: 29.03 },
  '常山县': { lng: 118.51, lat: 28.90 },
  // 舟山市
  '定海区': { lng: 122.11, lat: 30.02 },
  '普陀区': { lng: 122.30, lat: 29.95 },
  '岱山县': { lng: 122.20, lat: 30.24 },
  // 台州市
  '椒江区': { lng: 121.44, lat: 28.68 },
  '黄岩区': { lng: 121.26, lat: 28.65 },
  '路桥区': { lng: 121.37, lat: 28.58 },
  '温岭市': { lng: 121.39, lat: 28.37 },
  '临海市': { lng: 121.14, lat: 28.86 },
  '玉环市': { lng: 121.23, lat: 28.14 },
  // 丽水市
  '莲都区': { lng: 119.91, lat: 28.45 },
  '龙泉市': { lng: 119.14, lat: 28.07 },
  '青田县': { lng: 120.29, lat: 28.14 },
  '缙云县': { lng: 120.09, lat: 28.66 },
  '遂昌县': { lng: 119.28, lat: 28.59 },
};

// 按城市获取统计
export function getCityStats(cityName: string) {
  const city = cityData.find(c => c.name === cityName);
  if (!city) return getOverallStats();
  
  const citySchools = allSchools.filter(s => s.city === cityName);
  const compliantSchools = citySchools.filter(s => s.status !== 'fail');
  const compliantDistricts = city.districts.filter(d => d.isCompliant);
  
  return {
    totalSchools: city.totalSchools,
    complianceRate: Number(((compliantSchools.length / citySchools.length) * 100).toFixed(1)),
    complianceCount: compliantSchools.length,
    avgDecline: city.avgDecline,
    totalDistricts: city.districts.length,
    compliantDistricts: compliantDistricts.length,
    districtComplianceRate: (compliantDistricts.length / city.districts.length * 100).toFixed(1),
  };
}

// 按区县获取统计
export function getDistrictStats(districtName: string) {
  const allDistricts = getAllDistricts();
  const district = allDistricts.find(d => d.name === districtName);
  if (!district) return getOverallStats();
  
  const districtSchools = allSchools.filter(s => s.district === districtName);
  const compliantSchools = districtSchools.filter(s => s.status !== 'fail');
  
  return {
    totalSchools: district.totalSchools,
    complianceRate: Number(((compliantSchools.length / (districtSchools.length || 1)) * 100).toFixed(1)),
    complianceCount: compliantSchools.length,
    avgDecline: district.avgDecline,
    totalDistricts: 1,
    compliantDistricts: district.isCompliant ? 1 : 0,
    districtComplianceRate: district.isCompliant ? '100.0' : '0.0',
  };
}

// 根据下钻层级获取统计
export function getStatsByDrill(drillLevel: 'province' | 'city' | 'district', cityName?: string, districtName?: string) {
  if (drillLevel === 'district' && districtName) return getDistrictStats(districtName);
  if (drillLevel === 'city' && cityName) return getCityStats(cityName);
  return getOverallStats();
}

// 根据下钻层级过滤学校
export function getSchoolsByDrill(drillLevel: 'province' | 'city' | 'district', cityName?: string, districtName?: string) {
  if (drillLevel === 'district' && districtName) return allSchools.filter(s => s.district === districtName);
  if (drillLevel === 'city' && cityName) return allSchools.filter(s => s.city === cityName);
  return allSchools;
}

// 根据下钻层级过滤区县
export function getDistrictsByDrill(drillLevel: 'province' | 'city' | 'district', cityName?: string, districtName?: string) {
  if (drillLevel === 'district' && districtName) {
    const allD = getAllDistricts();
    return allD.filter(d => d.name === districtName);
  }
  if (drillLevel === 'city' && cityName) {
    const city = cityData.find(c => c.name === cityName);
    return city ? city.districts : [];
  }
  return getAllDistricts();
}

// 中队统计数据接口
export interface SquadStats {
  name: string;
  totalSchools: number;
  failSchools: number;
  standardSchools: number;
  excellentSchools: number;
  avgDecline: number;
  avgCongestionIndex: number;
  isCompliant: boolean;
  responsiblePerson: string;
}

// 获取区县下属中队统计
export function getSquadStatsByDistrict(districtName: string): SquadStats[] {
  const distSchools = allSchools.filter(s => s.district === districtName);
  const squadsMap = new Map<string, SchoolData[]>();
  distSchools.forEach(s => {
    const arr = squadsMap.get(s.squad) || [];
    arr.push(s);
    squadsMap.set(s.squad, arr);
  });

  const result: SquadStats[] = [];
  squadsMap.forEach((schools, squadName) => {
    const fail = schools.filter(s => s.status === 'fail').length;
    const standard = schools.filter(s => s.status === 'standard').length;
    const excellent = schools.filter(s => s.status === 'excellent').length;
    const avgDec = schools.reduce((sum, s) => sum + Math.abs(s.indexChange), 0) / schools.length;
    const avgIdx = schools.reduce((sum, s) => sum + s.congestionIndex, 0) / schools.length;
    const compliant = fail === 0 || (fail / schools.length) < 0.3;

    result.push({
      name: squadName,
      totalSchools: schools.length,
      failSchools: fail,
      standardSchools: standard,
      excellentSchools: excellent,
      avgDecline: Number(avgDec.toFixed(1)),
      avgCongestionIndex: Number(avgIdx.toFixed(2)),
      isCompliant: compliant,
      responsiblePerson: schools[0]?.responsiblePerson || '未分配',
    });
  });

  return result.sort((a, b) => b.avgDecline - a.avgDecline);
}