import React, { useEffect, useRef, useState, useCallback } from 'react';
import { cityData, allSchools, type SchoolData, districtCenters } from '../data/mockData';
import type { DrillState } from '../types';

declare global {
  interface Window {
    BMapGL: any;
    BMAP_NORMAL_MAP: any;
    BMAP_SATELLITE_MAP: any;
    BMAP_ANCHOR_TOP_LEFT: any;
    BMAP_ANCHOR_BOTTOM_RIGHT: any;
    initBaiduMap: () => void;
    _baiduMapResolve: (() => void) | null;
  }
}

interface MapViewProps {
  drill: DrillState;
  onDrillToCity: (cityName: string) => void;
  onDrillToDistrict: (districtName: string, cityName: string) => void;
  onSelectSchool: (school: SchoolData) => void;
  mapMode: 'bar' | 'scatter';
  onMapModeChange: (mode: 'bar' | 'scatter') => void;
  searchHighlightSchools?: SchoolData[];
}

// 百度地图深色样式
const darkMapStyle = [
  { "featureType": "background", "elementType": "all", "stylers": { "color": "#05152e" } },
  { "featureType": "water", "elementType": "all", "stylers": { "color": "#031628" } },
  { "featureType": "land", "elementType": "geometry", "stylers": { "color": "#05152e" } },
  { "featureType": "green", "elementType": "geometry", "stylers": { "color": "#061c35" } },
  { "featureType": "building", "elementType": "geometry", "stylers": { "color": "#081d3e" } },
  { "featureType": "manmade", "elementType": "all", "stylers": { "color": "#061a38" } },
  { "featureType": "highway", "elementType": "geometry", "stylers": { "color": "#0f3566", "visibility": "visible" } },
  { "featureType": "highway", "elementType": "geometry.fill", "stylers": { "color": "#0f3566" } },
  { "featureType": "highway", "elementType": "geometry.stroke", "stylers": { "color": "#0a2a5c" } },
  { "featureType": "highway", "elementType": "labels", "stylers": { "visibility": "off" } },
  { "featureType": "arterial", "elementType": "geometry", "stylers": { "color": "#0b2d55", "visibility": "visible" } },
  { "featureType": "arterial", "elementType": "geometry.fill", "stylers": { "color": "#0b2d55" } },
  { "featureType": "arterial", "elementType": "geometry.stroke", "stylers": { "color": "#082245" } },
  { "featureType": "arterial", "elementType": "labels", "stylers": { "visibility": "off" } },
  { "featureType": "local", "elementType": "geometry", "stylers": { "color": "#082448", "visibility": "visible" } },
  { "featureType": "local", "elementType": "geometry.fill", "stylers": { "color": "#082448" } },
  { "featureType": "local", "elementType": "geometry.stroke", "stylers": { "color": "#061a38" } },
  { "featureType": "local", "elementType": "labels", "stylers": { "visibility": "off" } },
  { "featureType": "railway", "elementType": "geometry", "stylers": { "color": "#0a1e3d", "visibility": "visible" } },
  { "featureType": "subway", "elementType": "geometry", "stylers": { "color": "#0a1e3d", "visibility": "visible" } },
  { "featureType": "boundary", "elementType": "all", "stylers": { "color": "#1a5a9e", "visibility": "visible" } },
  { "featureType": "poi", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "poilabel", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "poi", "elementType": "geometry", "stylers": { "visibility": "off" } },
  { "featureType": "poi", "elementType": "labels", "stylers": { "visibility": "off" } },
  { "featureType": "poi", "elementType": "labels.icon", "stylers": { "visibility": "off" } },
  { "featureType": "medical", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "education", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "commercial", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "entertainment", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "shopping", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "hotel", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "life", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "government", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "transportation", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "estate", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "scenicspots", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "scenicspotslabel", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "businesstowerlabel", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "companylabel", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "airportlabel", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "village", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "town", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "townlabel", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "villagelabel", "elementType": "all", "stylers": { "visibility": "off" } },
  { "featureType": "label", "elementType": "labels.text.fill", "stylers": { "color": "#2a6aaa" } },
  { "featureType": "label", "elementType": "labels.text.stroke", "stylers": { "color": "#030d1a", "weight": "2" } },
  { "featureType": "label", "elementType": "labels.icon", "stylers": { "visibility": "off" } },
  { "featureType": "districtlabel", "elementType": "labels", "stylers": { "visibility": "on" } },
  { "featureType": "districtlabel", "elementType": "labels.text.fill", "stylers": { "color": "#3a8cd0" } },
  { "featureType": "districtlabel", "elementType": "labels.text.stroke", "stylers": { "color": "#030d1a", "weight": "3" } },
  { "featureType": "districtlabel", "elementType": "labels.icon", "stylers": { "visibility": "off" } },
  { "featureType": "countrylabel", "elementType": "labels", "stylers": { "visibility": "off" } },
  { "featureType": "provincelabel", "elementType": "labels.text.fill", "stylers": { "color": "#3a8cd0" } },
  { "featureType": "citylabel", "elementType": "labels.text.fill", "stylers": { "color": "#4a9ce0" } },
  { "featureType": "citylabel", "elementType": "labels.text.stroke", "stylers": { "color": "#030d1a", "weight": "3" } },
  { "featureType": "citylabel", "elementType": "labels.icon", "stylers": { "visibility": "off" } },
];

// 各城市中心经纬度
const cityCenters: Record<string, { lng: number; lat: number }> = {
  '杭州市': { lng: 120.15, lat: 30.27 },
  '宁波市': { lng: 121.55, lat: 29.87 },
  '温州市': { lng: 120.67, lat: 28.00 },
  '嘉兴市': { lng: 120.75, lat: 30.77 },
  '湖州市': { lng: 120.09, lat: 30.89 },
  '绍兴市': { lng: 120.58, lat: 30.00 },
  '金华市': { lng: 119.65, lat: 29.08 },
  '衢州市': { lng: 118.87, lat: 28.94 },
  '舟山市': { lng: 122.11, lat: 30.04 },
  '台州市': { lng: 121.42, lat: 28.66 },
  '丽水市': { lng: 119.92, lat: 28.47 },
};

const BAIDU_MAP_KEY = 'QqzHak1VLtoUxJJDP8TllsJ0gujDs4wr';

function loadBaiduMap(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.BMapGL) { resolve(); return; }
    window._baiduMapResolve = resolve;
    (window as any).initBaiduMap = () => {
      if (window._baiduMapResolve) { window._baiduMapResolve(); window._baiduMapResolve = null; }
    };
    const script = document.createElement('script');
    script.src = `https://api.map.baidu.com/api?v=1.0&type=webgl&ak=${BAIDU_MAP_KEY}&callback=initBaiduMap`;
    script.onerror = () => reject(new Error('百度地图加载失败'));
    document.head.appendChild(script);
  });
}

// ===== 覆盖物HTML生成 =====

function createBarChartHTML(data: { name: string; totalSchools: number; standardSchools: number; excellentSchools: number; failSchools: number }, isDistrict = false): string {
  const categories = [
    { key: 'totalSchools', label: '总数' },
    { key: 'standardSchools', label: '达标' },
    { key: 'excellentSchools', label: '优秀' },
    { key: 'failSchools', label: '未达标' },
  ];
  const maxVal = data.totalSchools || 1;
  const maxBarHeight = isDistrict ? 60 : 80;
  const uid = data.name.replace(/[^a-zA-Z0-9]/g, '');

  let barsHTML = '';
  categories.forEach((cat, idx) => {
    const val = (data as any)[cat.key] || 0;
    const h = Math.max(6, (val / maxVal) * maxBarHeight);
    const gradId = `bg_${uid}_${idx}`;
    barsHTML += `
      <div style="display:flex;flex-direction:column;align-items:center;gap:1px;position:relative;z-index:2;">
        <span style="font-size:${isDistrict ? '8' : '9'}px;color:#00d4ff;font-weight:600;text-shadow:0 0 6px rgba(0,212,255,0.6);margin-bottom:2px;">${val}</span>
        <div style="position:relative;width:${isDistrict ? '8' : '10'}px;height:${h}px;">
          <svg width="${isDistrict ? '8' : '10'}" height="${h}" style="display:block;">
            <defs>
              <linearGradient id="${gradId}" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stop-color="#002a5c" stop-opacity="0.6"/>
                <stop offset="40%" stop-color="#0066cc" stop-opacity="0.8"/>
                <stop offset="100%" stop-color="#00d4ff" stop-opacity="0.95"/>
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="${isDistrict ? '8' : '10'}" height="${h}" rx="1.5" ry="1.5" fill="url(#${gradId})"/>
            <rect x="1" y="0" width="3" height="${h}" rx="0.5" ry="0.5" fill="rgba(255,255,255,0.08)"/>
          </svg>
          <div style="position:absolute;top:0;left:50%;transform:translateX(-50%);width:14px;height:3px;background:radial-gradient(ellipse,rgba(0,212,255,0.7) 0%,transparent 70%);filter:blur(1px);"></div>
        </div>
        <span style="font-size:${isDistrict ? '6' : '7'}px;color:#4a8cb8;margin-top:1px;white-space:nowrap;">${cat.label}</span>
      </div>
    `;
  });

  return `
    <div style="display:flex;flex-direction:column;align-items:center;pointer-events:auto;cursor:pointer;">
      <div style="position:relative;display:flex;align-items:flex-end;gap:${isDistrict ? '8' : '12'}px;padding:${isDistrict ? '4px 8px 3px' : '6px 10px 4px'};border-radius:6px;background:rgba(2,12,35,0.8);border:1px solid rgba(0,180,255,0.2);backdrop-filter:blur(6px);box-shadow:0 0 20px rgba(0,80,180,0.15),inset 0 1px 0 rgba(0,180,255,0.08);">
        ${barsHTML}
        <div style="position:absolute;bottom:16px;left:8px;right:8px;height:1px;background:linear-gradient(90deg,transparent,rgba(0,180,255,0.3),rgba(0,180,255,0.5),rgba(0,180,255,0.3),transparent);z-index:0;"></div>
      </div>
      <div style="margin-top:3px;font-size:${isDistrict ? '11' : '12'}px;color:#a0d8ff;font-weight:500;text-shadow:0 0 8px rgba(0,180,255,0.5);white-space:nowrap;background:rgba(5,15,40,0.65);padding:1px 8px;border-radius:10px;border:1px solid rgba(0,180,255,0.15);">
        ${data.name}
      </div>
    </div>
  `;
}

function createSchoolMarkerHTML(school: SchoolData): string {
  const colors: Record<string, { main: string; glow: string; shadow: string }> = {
    excellent: { main: '#00e676', glow: 'rgba(0,200,83,0.6)',   shadow: '0 0 12px rgba(0,230,118,0.8)' },
    standard:  { main: '#64b5f6', glow: 'rgba(21,101,192,0.6)', shadow: '0 0 12px rgba(33,150,243,0.8)' },
    fail:      { main: '#ff5252', glow: 'rgba(213,0,0,0.6)',     shadow: '0 0 12px rgba(244,67,54,0.8)' },
  };
  const c = colors[school.status] || colors.fail;

  return `
    <div style="position:relative;cursor:pointer;pointer-events:auto;display:flex;flex-direction:column;align-items:center;">
      <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:28px;height:28px;border-radius:50%;background:${c.glow};filter:blur(8px);animation:markerPulse 2s ease-in-out infinite;"></div>
      <svg width="28" height="36" viewBox="0 0 28 36" style="position:relative;filter:drop-shadow(${c.shadow});">
        <defs>
          <linearGradient id="mg_${school.id}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${c.main}" stop-opacity="1"/>
            <stop offset="100%" stop-color="${c.glow}" stop-opacity="0.8"/>
          </linearGradient>
        </defs>
        <path d="M14 0C6.3 0 0 6.3 0 14c0 10.5 14 22 14 22s14-11.5 14-22C28 6.3 21.7 0 14 0z" fill="url(#mg_${school.id})"/>
        <circle cx="14" cy="12" r="6" fill="rgba(10,22,40,0.35)"/>
        <path d="M14 8l-5 4h2v4h6v-4h2l-5-4z" fill="rgba(255,255,255,0.9)"/>
      </svg>
    </div>
  `;
}

function createClusterHTML(count: number): string {
  const r = Math.min(28, Math.max(14, 10 + count / 12));
  const d = r * 2;
  return `
    <div style="position:relative;cursor:pointer;pointer-events:auto;">
      <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:${d + 16}px;height:${d + 16}px;border-radius:50%;background:rgba(0,85,170,0.25);animation:clusterPulse 3s ease-in-out infinite;"></div>
      <div style="width:${d}px;height:${d}px;border-radius:50%;background:rgba(0,102,204,0.55);border:2px solid #00b4ff;display:flex;align-items:center;justify-content:center;position:relative;box-shadow:0 0 15px rgba(0,180,255,0.4);">
        <span style="color:#fff;font-size:${count > 100 ? 12 : 11}px;font-weight:700;">${count}</span>
      </div>
    </div>
  `;
}

export function MapView({ drill, onDrillToCity, onDrillToDistrict, onSelectSchool, mapMode, onMapModeChange, searchHighlightSchools }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const overlaysRef = useRef<any[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [hoveredInfo, setHoveredInfo] = useState<{ name: string; data: any } | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const searchOverlaysRef = useRef<any[]>([]);

  // 搜索结果地图联动：居中并高亮
  useEffect(() => {
    if (!mapRef.current || !mapLoaded) return;
    const map = mapRef.current;
    const BMapGL = window.BMapGL;
    
    // Clear previous search highlights
    searchOverlaysRef.current.forEach(o => {
      try { map.removeOverlay(o); } catch (e) { /* ignore */ }
    });
    searchOverlaysRef.current = [];

    if (!searchHighlightSchools || searchHighlightSchools.length === 0) return;

    // Calculate bounds to fit all results
    if (searchHighlightSchools.length === 1) {
      const s = searchHighlightSchools[0];
      map.centerAndZoom(new BMapGL.Point(s.lng, s.lat), 15);
    } else {
      const lngs = searchHighlightSchools.map(s => s.lng);
      const lats = searchHighlightSchools.map(s => s.lat);
      const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
      const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
      const lngSpan = Math.max(...lngs) - Math.min(...lngs);
      const latSpan = Math.max(...lats) - Math.min(...lats);
      const span = Math.max(lngSpan, latSpan);
      const zoom = span > 3 ? 7 : span > 1.5 ? 9 : span > 0.5 ? 11 : span > 0.1 ? 13 : 14;
      map.centerAndZoom(new BMapGL.Point(centerLng, centerLat), zoom);
    }

    // Add highlight markers for search results
    searchHighlightSchools.forEach(school => {
      const point = new BMapGL.Point(school.lng, school.lat);
      const html = createSchoolMarkerHTML(school);
      const label = new BMapGL.Label(html, { position: point, offset: new BMapGL.Size(-14, -36) });
      label.setStyle({ border: 'none', background: 'transparent', padding: '0' });
      label.addEventListener('click', () => { onSelectSchool(school); });
      map.addOverlay(label);
      searchOverlaysRef.current.push(label);
    });
  }, [searchHighlightSchools, mapLoaded, onSelectSchool]);

  // 加载百度地图
  useEffect(() => {
    loadBaiduMap()
      .then(() => {
        if (!containerRef.current) return;
        const BMapGL = window.BMapGL;
        const map = new BMapGL.Map(containerRef.current, { enableMapClick: false });
        const center = new BMapGL.Point(120.5, 29.5);
        map.centerAndZoom(center, 8);
        map.enableScrollWheelZoom(true);
        map.setMapStyleV2({ styleJson: darkMapStyle });
        map.setTilt(15);
        mapRef.current = map;
        setMapLoaded(true);
      })
      .catch(() => { setMapError(true); });

    return () => { if (mapRef.current) { mapRef.current.destroy?.(); mapRef.current = null; } };
  }, []);

  const clearOverlays = useCallback(() => {
    if (!mapRef.current) return;
    overlaysRef.current.forEach(o => {
      try { mapRef.current.removeOverlay(o); } catch (e) { /* ignore */ }
    });
    overlaysRef.current = [];
  }, []);

  // 下钻层级变化时，移动地图视角
  useEffect(() => {
    if (!mapRef.current || !mapLoaded) return;
    const map = mapRef.current;
    const BMapGL = window.BMapGL;

    if (drill.level === 'province') {
      map.centerAndZoom(new BMapGL.Point(120.5, 29.5), 8);
      map.setTilt(15);
    } else if (drill.level === 'city' && drill.cityName) {
      const cc = cityCenters[drill.cityName];
      if (cc) {
        map.centerAndZoom(new BMapGL.Point(cc.lng, cc.lat), 11);
        map.setTilt(15);
      }
    } else if (drill.level === 'district' && drill.districtName) {
      const dc = districtCenters[drill.districtName];
      if (dc) {
        map.centerAndZoom(new BMapGL.Point(dc.lng, dc.lat), 14);
        map.setTilt(20);
      }
    }
  }, [drill, mapLoaded]);

  // 渲染覆盖物
  useEffect(() => {
    if (!mapRef.current || !mapLoaded) return;
    const map = mapRef.current;
    const BMapGL = window.BMapGL;

    clearOverlays();

    if (drill.level === 'province') {
      // ===== 省级：显示各城市 =====
      if (mapMode === 'bar') {
        cityData.forEach(city => {
          const center = cityCenters[city.name];
          if (!center) return;
          const point = new BMapGL.Point(center.lng, center.lat);
          const html = createBarChartHTML(city);
          const label = new BMapGL.Label(html, { position: point, offset: new BMapGL.Size(-65, -100) });
          label.setStyle({ border: 'none', background: 'transparent', padding: '0' });

          label.addEventListener('click', () => { onDrillToCity(city.name); });
          label.addEventListener('mouseover', (e: any) => {
            setHoveredInfo({ name: city.name, data: city });
            setHoverPos({ x: e.clientX || 0, y: e.clientY || 0 });
          });
          label.addEventListener('mousemove', (e: any) => {
            setHoverPos({ x: e.clientX || 0, y: e.clientY || 0 });
          });
          label.addEventListener('mouseout', () => { setHoveredInfo(null); });

          map.addOverlay(label);
          overlaysRef.current.push(label);
        });
      } else {
        // 撒点模式 - 聚合
        cityData.forEach(city => {
          const center = cityCenters[city.name];
          if (!center) return;
          const point = new BMapGL.Point(center.lng, center.lat);
          const html = createClusterHTML(city.totalSchools);
          const label = new BMapGL.Label(html, { position: point, offset: new BMapGL.Size(-20, -20) });
          label.setStyle({ border: 'none', background: 'transparent', padding: '0' });
          label.addEventListener('click', () => { onDrillToCity(city.name); });
          label.addEventListener('mouseover', (e: any) => {
            setHoveredInfo({ name: city.name, data: city });
            setHoverPos({ x: e.clientX || 0, y: e.clientY || 0 });
          });
          label.addEventListener('mousemove', (e: any) => {
            setHoverPos({ x: e.clientX || 0, y: e.clientY || 0 });
          });
          label.addEventListener('mouseout', () => { setHoveredInfo(null); });
          map.addOverlay(label);
          overlaysRef.current.push(label);
        });
      }
    } else if (drill.level === 'city' && drill.cityName) {
      // ===== 城市级：显示区县 =====
      const city = cityData.find(c => c.name === drill.cityName);
      if (!city) return;

      if (mapMode === 'bar') {
        city.districts.forEach(dist => {
          const dc = districtCenters[dist.name];
          if (!dc) return;
          const point = new BMapGL.Point(dc.lng, dc.lat);
          const html = createBarChartHTML(dist, true);
          const label = new BMapGL.Label(html, { position: point, offset: new BMapGL.Size(-55, -80) });
          label.setStyle({ border: 'none', background: 'transparent', padding: '0' });

          label.addEventListener('click', () => { onDrillToDistrict(dist.name, city.name); });
          label.addEventListener('mouseover', (e: any) => {
            setHoveredInfo({ name: dist.name, data: { ...dist, cityName: city.name } });
            setHoverPos({ x: e.clientX || 0, y: e.clientY || 0 });
          });
          label.addEventListener('mousemove', (e: any) => {
            setHoverPos({ x: e.clientX || 0, y: e.clientY || 0 });
          });
          label.addEventListener('mouseout', () => { setHoveredInfo(null); });

          map.addOverlay(label);
          overlaysRef.current.push(label);
        });
      } else {
        // 撒点：区县聚合 或 学校
        const zoom = map.getZoom();
        if (zoom < 13) {
          city.districts.forEach(dist => {
            const dc = districtCenters[dist.name];
            if (!dc) return;
            const point = new BMapGL.Point(dc.lng, dc.lat);
            const html = createClusterHTML(dist.totalSchools);
            const label = new BMapGL.Label(html, { position: point, offset: new BMapGL.Size(-20, -20) });
            label.setStyle({ border: 'none', background: 'transparent', padding: '0' });
            label.addEventListener('click', () => { onDrillToDistrict(dist.name, city.name); });
            label.addEventListener('mouseover', (e: any) => {
              setHoveredInfo({ name: dist.name, data: { ...dist, cityName: city.name } });
              setHoverPos({ x: e.clientX || 0, y: e.clientY || 0 });
            });
            label.addEventListener('mousemove', (e: any) => {
              setHoverPos({ x: e.clientX || 0, y: e.clientY || 0 });
            });
            label.addEventListener('mouseout', () => { setHoveredInfo(null); });
            map.addOverlay(label);
            overlaysRef.current.push(label);
          });
        } else {
          const citySchools = allSchools.filter(s => s.city === drill.cityName);
          citySchools.forEach(school => {
            const point = new BMapGL.Point(school.lng, school.lat);
            const html = createSchoolMarkerHTML(school);
            const label = new BMapGL.Label(html, { position: point, offset: new BMapGL.Size(-14, -36) });
            label.setStyle({ border: 'none', background: 'transparent', padding: '0' });
            label.addEventListener('click', () => { onSelectSchool(school); });
            map.addOverlay(label);
            overlaysRef.current.push(label);
          });
        }

        // 缩放时重新渲染
        const onZoomEnd = () => {
          clearOverlays();
          // 重新触发effect - use a simple re-render trick
          const z = map.getZoom();
          if (z < 13) {
            city.districts.forEach(dist => {
              const dc = districtCenters[dist.name];
              if (!dc) return;
              const point = new BMapGL.Point(dc.lng, dc.lat);
              const html = createClusterHTML(dist.totalSchools);
              const label = new BMapGL.Label(html, { position: point, offset: new BMapGL.Size(-20, -20) });
              label.setStyle({ border: 'none', background: 'transparent', padding: '0' });
              label.addEventListener('click', () => { onDrillToDistrict(dist.name, city.name); });
              map.addOverlay(label);
              overlaysRef.current.push(label);
            });
          } else {
            const citySchools = allSchools.filter(s => s.city === drill.cityName);
            citySchools.forEach(school => {
              const point = new BMapGL.Point(school.lng, school.lat);
              const html = createSchoolMarkerHTML(school);
              const label = new BMapGL.Label(html, { position: point, offset: new BMapGL.Size(-14, -36) });
              label.setStyle({ border: 'none', background: 'transparent', padding: '0' });
              label.addEventListener('click', () => { onSelectSchool(school); });
              map.addOverlay(label);
              overlaysRef.current.push(label);
            });
          }
        };
        map.addEventListener('zoomend', onZoomEnd);
        return () => { map.removeEventListener('zoomend', onZoomEnd); };
      }
    } else if (drill.level === 'district' && drill.districtName) {
      // ===== 区县级：显示学校点位 =====
      const distSchools = allSchools.filter(s => s.district === drill.districtName);
      distSchools.forEach(school => {
        const point = new BMapGL.Point(school.lng, school.lat);
        const html = createSchoolMarkerHTML(school);
        const label = new BMapGL.Label(html, { position: point, offset: new BMapGL.Size(-14, -36) });
        label.setStyle({ border: 'none', background: 'transparent', padding: '0' });
        label.addEventListener('click', () => { onSelectSchool(school); });
        map.addOverlay(label);
        overlaysRef.current.push(label);
      });
    }
  }, [drill, mapMode, mapLoaded, clearOverlays, onSelectSchool, onDrillToCity, onDrillToDistrict]);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-lg" style={{
      background: 'radial-gradient(ellipse at center, rgba(0,30,80,0.6) 0%, rgba(0,10,30,0.9) 100%)',
    }}>
      <div ref={containerRef} className="absolute inset-0 z-0" style={{ background: '#030d1a' }} />

      {!mapLoaded && !mapError && (
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-2 border-[#00b4ff] border-t-transparent rounded-full animate-spin" />
            <span className="text-[#4a8cb8]" style={{ fontSize: '13px' }}>百度地图加载中...</span>
          </div>
        </div>
      )}

      {mapError && (
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center px-6 py-4 rounded-lg border border-[rgba(255,80,80,0.3)]" style={{ background: 'rgba(50,10,10,0.8)' }}>
            <div className="text-[#ff5252] mb-2" style={{ fontSize: '14px' }}>地图加载失败</div>
            <div className="text-[#8a6060]" style={{ fontSize: '12px' }}>请检查网络连接或百度地图API密钥</div>
          </div>
        </div>
      )}

      {/* 图例 */}
      {(drill.level === 'province' || (drill.level === 'city' && mapMode === 'bar')) ? (
        <div className="absolute bottom-3 left-3 z-30 flex items-center gap-3 px-3 py-1.5 rounded border border-[rgba(0,180,255,0.15)]" style={{
          background: 'rgba(5,15,40,0.88)', backdropFilter: 'blur(8px)', fontSize: '10px',
        }}>
          <span className="text-[#6a9ec0]" style={{ fontSize: '10px', marginRight: '2px' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '3px' }}>
              <rect x="1" y="3" width="3" height="8" rx="0.5" fill="#00b4ff" opacity="0.7" />
              <rect x="5" y="1" width="3" height="10" rx="0.5" fill="#00b4ff" opacity="0.9" />
              <rect x="9" y="5" width="3" height="6" rx="0.5" fill="#00b4ff" opacity="0.6" />
            </svg>
            图例
          </span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#00b4ff]" />总数</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#64b5f6]" />达标</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#00e676]" />优秀</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#ff5252]" />未达标</span>
        </div>
      ) : (
        <div className="absolute bottom-3 left-3 z-30 flex items-center gap-3 px-3 py-1.5 rounded border border-[rgba(0,180,255,0.15)]" style={{
          background: 'rgba(5,15,40,0.88)', backdropFilter: 'blur(8px)', fontSize: '10px',
        }}>
          <span className="text-[#6a9ec0]" style={{ fontSize: '10px', marginRight: '2px' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '3px' }}>
              <circle cx="3" cy="4" r="2" fill="#00b4ff" />
              <circle cx="8" cy="3" r="1.5" fill="#00b4ff" />
              <circle cx="6" cy="8" r="2.5" fill="#00b4ff" />
            </svg>
            图例
          </span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#ff5252]" style={{ boxShadow: '0 0 6px rgba(255,82,82,0.6)' }} />未达标</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#64b5f6]" style={{ boxShadow: '0 0 6px rgba(100,181,246,0.6)' }} />达标</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#00e676]" style={{ boxShadow: '0 0 6px rgba(0,230,118,0.6)' }} />优秀</span>
        </div>
      )}

      {/* 悬浮信息卡 - 跟随鼠标 */}
      {hoveredInfo && drill.level === 'province' && (
        <div className="fixed z-[9999] px-4 py-3 rounded-lg border border-[rgba(0,180,255,0.3)] pointer-events-none" style={{
          background: 'rgba(5,15,40,0.95)',
          backdropFilter: 'blur(12px)',
          minWidth: '180px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          left: `${hoverPos.x + 16}px`,
          top: `${hoverPos.y - 20}px`,
          transform: hoverPos.x > (typeof window !== 'undefined' ? window.innerWidth : 1920) - 240 ? 'translateX(calc(-100% - 32px))' : 'none',
        }}>
          <div className="flex items-center gap-2 mb-2 pb-1.5" style={{ borderBottom: '1px solid rgba(0,180,255,0.15)' }}>
            <svg width="14" height="14" viewBox="0 0 14 14">
              <circle cx="7" cy="7" r="5" fill="none" stroke="#00b4ff" strokeWidth="1.2" />
              <circle cx="7" cy="7" r="2" fill="#00b4ff" />
            </svg>
            <span className="text-[#a0d8ff]" style={{ fontSize: '14px', fontWeight: 500 }}>{hoveredInfo.name}</span>
          </div>
          <div className="space-y-1" style={{ fontSize: '12px' }}>
            <div className="flex justify-between">
              <span className="text-[#4a8cb8]">监测学校</span>
              <span className="text-[#a0d8ff]">{hoveredInfo.data.totalSchools} 所</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4a8cb8]">达标学校</span>
              <span className="text-[#00e676]">{(hoveredInfo.data.standardSchools || 0) + (hoveredInfo.data.excellentSchools || 0)} 所</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4a8cb8]">未达标学校</span>
              <span className="text-[#ff5252]">{hoveredInfo.data.failSchools} 所</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4a8cb8]">下降均值</span>
              <span className="text-[#ffd740]">{hoveredInfo.data.avgDecline}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4a8cb8]">达标率</span>
              <span className="text-[#00e676]">{((hoveredInfo.data.totalSchools - hoveredInfo.data.failSchools) / hoveredInfo.data.totalSchools * 100).toFixed(1)}%</span>
            </div>
          </div>
          {/* 点击提示 */}
          <div className="mt-2 pt-1.5 text-center" style={{ borderTop: '1px solid rgba(0,180,255,0.1)', fontSize: '10px', color: '#3a6a8a' }}>
            点击下钻查看详情
          </div>
        </div>
      )}

      <style>{`
        @keyframes markerPulse {
          0%, 100% { transform: translate(-50%,-50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%,-50%) scale(1.6); opacity: 0.15; }
        }
        @keyframes clusterPulse {
          0%, 100% { transform: translate(-50%,-50%) scale(1); opacity: 0.25; }
          50% { transform: translate(-50%,-50%) scale(1.4); opacity: 0.08; }
        }
        .BMap_stdMpCtrl, .BMap_cpyCtrl, .anchorBL, .BMap_scaleCtrl {
          display: none !important;
        }
        .BMap_Marker, .BMap_noprint, .BMap_bubble_pop,
        .BMap_pop, .BMap_shadow, .BMap_pano,
        [class*="BMap_bubble"], [class*="BMap_pop"],
        .anchorTL, .anchorTR, .anchorBR {
          display: none !important;
        }
        .BMapLib_SearchInfoWindow { display: none !important; }
      `}</style>
    </div>
  );
}