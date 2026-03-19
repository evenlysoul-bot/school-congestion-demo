import { type SchoolData } from '../data/mockData';

export function getSchoolProgress(school: SchoolData): number {
  const decline = Math.abs(school.indexChange);
  const hash = school.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  let progressBase = Math.floor(decline * 1.8 + (hash % 20));
  progressBase = Math.min(100, Math.max(0, progressBase));
  return Math.floor(progressBase / 10) * 10;
}
