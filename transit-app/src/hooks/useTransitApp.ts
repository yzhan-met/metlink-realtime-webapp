import { useState, useEffect, useCallback } from 'react';
import { storageManager, StoredStation } from '../utils/storage';
import { fetchMultipleStationPredictions, MetlinkAPIError } from '../services/metlinkAPI';
import { StopPredictionsResponse } from '../types';

interface StationData {
  stationId: string;
  stationName?: string;
  data: StopPredictionsResponse | null;
  error: string | null;
  loading: boolean;
  lastUpdated: Date | null;
}

interface UseTransitAppReturn {
  // 状态
  stations: StationData[];
  isLoading: boolean;
  isRefreshing: boolean;

  // 操作
  addStation: (stationId: string) => Promise<boolean>;
  removeStation: (stationId: string) => void;
  refreshData: () => Promise<void>;

  // 统计数据
  totalStations: number;
  loadedStations: number;
  hasErrors: boolean;
  lastRefreshed: Date | null;
}

export function useTransitApp(): UseTransitAppReturn {
  const [stations, setStations] = useState<StationData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);

  // 初始化时加载存储的站点
  useEffect(() => {
    const storedStations = storageManager.getAllStations();
    const initialStations: StationData[] = storedStations.map(station => ({
      stationId: station.id,
      stationName: station.name,
      data: null,
      error: null,
      loading: false,
      lastUpdated: null,
    }));

    setStations(initialStations);
    setIsLoading(false);
  }, []);



  // 添加站点
  const addStation = useCallback(async (stationId: string): Promise<boolean> => {
    // 先添加到存储
    const added = storageManager.addStation(stationId);
    if (!added) {
      return false;
    }

    // 更新状态
    const newStation: StationData = {
      stationId,
      data: null,
      error: null,
      loading: true,
      lastUpdated: null,
    };

    setStations(prev => [...prev, newStation]);

    // 开始加载数据
    try {
      const results = await fetchMultipleStationPredictions([stationId]);
      const result = results.get(stationId);

      setStations(prev => prev.map(station =>
        station.stationId === stationId
          ? {
            ...station,
            data: result || null,
            loading: false,
            lastUpdated: new Date(),
            error: result ? null : '未找到该站点的数据'
          }
          : station
      ));

      setLastRefreshed(new Date());
      return true;
    } catch (error) {
      const errorMessage = error instanceof MetlinkAPIError
        ? error.message
        : '获取数据失败';

      setStations(prev => prev.map(station =>
        station.stationId === stationId
          ? { ...station, loading: false, error: errorMessage }
          : station
      ));

      return false;
    }
  }, []);

  // 移除站点
  const removeStation = useCallback((stationId: string) => {
    storageManager.removeStation(stationId);
    setStations(prev => prev.filter(station => station.stationId !== stationId));
  }, []);

  // 刷新所有数据
  const refreshData = useCallback(async () => {
    if (stations.length === 0) return;

    setIsRefreshing(true);

    // 标记所有站点为加载中
    setStations(prev => prev.map(station => ({
      ...station,
      loading: true,
      error: null
    })));

    try {
      const stationIds = stations.map(station => station.stationId);
      const results = await fetchMultipleStationPredictions(stationIds);

      setStations(prev => prev.map(station => {
        const result = results.get(station.stationId);
        return {
          ...station,
          data: result || null,
          loading: false,
          lastUpdated: new Date(),
          error: result ? null : '未找到该站点的数据',
        };
      }));
      setLastRefreshed(new Date());
    } catch (error) {
      console.error('刷新数据失败:', error);
      // 如果整体刷新失败，保持现有状态
    } finally {
      setIsRefreshing(false);
    }
  }, [stations]);

  // 自动刷新逻辑
  useEffect(() => {
    // 每5分钟自动刷新 (300000ms)
    const intervalId = setInterval(() => {
      if (stations.length > 0 && !isLoading && !isRefreshing) {
        refreshData();
      }
    }, 300000);

    return () => clearInterval(intervalId);
  }, [stations.length, isLoading, isRefreshing, refreshData]);

  // 统计数据
  const totalStations = stations.length;
  const loadedStations = stations.filter(station => !station.loading && !station.error).length;
  const hasErrors = stations.some(station => station.error);

  return {
    stations,
    isLoading,
    isRefreshing,
    addStation,
    removeStation,
    refreshData,
    totalStations,
    loadedStations,
    hasErrors,
    lastRefreshed,
  };
}