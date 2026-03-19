export type DrillLevel = 'province' | 'city' | 'district';

export interface DrillState {
  level: DrillLevel;
  cityName?: string;
  districtName?: string;
}
