// 公交站点数据类型定义
export interface Departure {
  stop_id: string;
  service_id: string;
  direction: 'inbound' | 'outbound';
  operator: string;
  origin: {
    stop_id: string;
    name: string;
  };
  destination: {
    stop_id: string;
    name: string;
  };
  delay: string; // ISO 8601格式，如 "PT4M5S"
  vehicle_id: string | null;
  name: string;
  arrival: {
    aimed: string; // ISO 8601时间格式
    expected: string | null;
  };
  departure: {
    aimed: string;
    expected: string | null;
  };
  status: 'delayed' | null;
  monitored: boolean;
  wheelchair_accessible: boolean;
  trip_id: string;
  trip_headsign: string;
}

export interface StopPredictionsResponse {
  farezone: string;
  closed: boolean;
  departures: Departure[];
}

export interface TransitAPIError {
  message: string;
  code?: string;
}

// 组件 Props 类型
export interface StationCardProps {
  stationId: string;
  stationName: string;
  departures: Departure[];
  onRemove: (stationId: string) => void;
  isLoading?: boolean;
  error?: string | null;
}

export interface DepartureCardProps {
  departure: Departure;
}

export interface InputCardProps {
  onAddStation: (stationId: string) => Promise<boolean>;
  isLoading?: boolean;
}

export interface HeaderProps {
  onRefresh: () => void;
  isLoading?: boolean;
}