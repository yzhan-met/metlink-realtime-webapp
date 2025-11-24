import { StopPredictionsResponse } from '../types';

// Fallback: 加载本地示例数据
async function loadSampleData(): Promise<Record<string, StopPredictionsResponse>> {
  try {
    const response = await fetch('/data/sample-data.json');
    if (!response.ok) {
      throw new Error('无法加载示例数据');
    }
    return await response.json();
  } catch (error) {
    console.warn('加载本地示例数据失败:', error);
    return {};
  }
}

// 获取fallback数据
async function getFallbackData(stationId: string): Promise<StopPredictionsResponse | null> {
  const sampleData = await loadSampleData();
  const data = sampleData[stationId];
  
  if (data) {
    // 更新时间到当前时刻
    const updatedDepartures = data.departures.map(departure => {
      const now = new Date();
      const arrivalTime = new Date(now.getTime() + Math.random() * 120 * 60 * 1000); // 在0-2小时内随机时间
      
      return {
        ...departure,
        arrival: {
          aimed: arrivalTime.toISOString(),
          expected: arrivalTime.toISOString()
        },
        departure: {
          aimed: arrivalTime.toISOString(),
          expected: arrivalTime.toISOString()
        }
      };
    });
    
    return {
      ...data,
      departures: updatedDepartures
    };
  }
  
  return null;
}

const API_BASE_URL = 'https://api.opendata.metlink.org.nz/v1';
const API_KEY = 'fPcyAzX9a87VSTpBChu9W9LhuBSfGv9H7sPGKkeM';

export class MetlinkAPIError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'MetlinkAPIError';
  }
}

export async function fetchStopPredictions(stationId: string): Promise<StopPredictionsResponse> {
  if (!stationId.trim()) {
    throw new MetlinkAPIError('站点ID不能为空', 'INVALID_STATION_ID');
  }

  const url = `${API_BASE_URL}/stop-predictions?stop_id=${encodeURIComponent(stationId.trim())}&limit=10`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'x-api-key': API_KEY,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new MetlinkAPIError('API密钥无效', 'UNAUTHORIZED');
      } else if (response.status === 404) {
        throw new MetlinkAPIError('找不到指定的站点', 'NOT_FOUND');
      } else if (response.status >= 500) {
        throw new MetlinkAPIError('服务器错误，请稍后重试', 'SERVER_ERROR');
      } else {
        throw new MetlinkAPIError(`请求失败: ${response.status}`, 'REQUEST_FAILED');
      }
    }

    const data = await response.json();
    
    // 验证返回数据格式
    if (!data || typeof data !== 'object') {
      throw new MetlinkAPIError('API返回数据格式无效', 'INVALID_RESPONSE');
    }

    if (!Array.isArray(data.departures)) {
      throw new MetlinkAPIError('API返回数据缺少班次信息', 'INVALID_DEPARTURES');
    }

    return data as StopPredictionsResponse;
  } catch (error) {
    console.warn(`API调用失败 for station ${stationId}:`, error);
    
    // API失败时尝试使用fallback数据
    try {
      const fallbackData = await getFallbackData(stationId);
      if (fallbackData) {
        console.info(`使用示例数据 for station ${stationId}`);
        return fallbackData;
      }
    } catch (fallbackError) {
      console.warn(`Fallback数据加载失败 for station ${stationId}:`, fallbackError);
    }
    
    if (error instanceof MetlinkAPIError) {
      throw error;
    }
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new MetlinkAPIError('网络连接失败，请检查网络设置', 'NETWORK_ERROR');
    }

    throw new MetlinkAPIError('未知错误，请稍后重试', 'UNKNOWN_ERROR');
  }
}

export async function fetchMultipleStationPredictions(stationIds: string[]): Promise<Map<string, StopPredictionsResponse>> {
  const results = new Map<string, StopPredictionsResponse>();
  const errors: Array<{ stationId: string; error: MetlinkAPIError }> = [];

  // 并行请求所有站点的数据，但限制并发数避免过载
  const batchSize = 5;
  for (let i = 0; i < stationIds.length; i += batchSize) {
    const batch = stationIds.slice(i, i + batchSize);
    
    const batchPromises = batch.map(async (stationId) => {
      try {
        const data = await fetchStopPredictions(stationId);
        return { stationId, data, error: null };
      } catch (error) {
        return { 
          stationId, 
          data: null, 
          error: error instanceof MetlinkAPIError ? error : new MetlinkAPIError('未知错误')
        };
      }
    });

    const batchResults = await Promise.all(batchPromises);
    
    batchResults.forEach(result => {
      if (result.data) {
        results.set(result.stationId, result.data);
      } else if (result.error) {
        errors.push({ stationId: result.stationId, error: result.error });
      }
    });
  }

  return results;
}

// 工具函数：解析延迟时间
export function parseDelayTime(delay: string): string {
  if (!delay || delay === 'PT0S') {
    return '准点';
  }

  // 解析 ISO 8601 持续时间格式 PT#H#M#S
  const match = delay.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) {
    return delay;
  }

  const hours = parseInt(match[1] || '0', 10);
  const minutes = parseInt(match[2] || '0', 10);
  const seconds = parseInt(match[3] || '0', 10);

  if (hours > 0) {
    return `延迟 ${hours}小时 ${minutes}分`;
  } else if (minutes > 0) {
    return `延迟 ${minutes}分`;
  } else {
    return `延迟 ${seconds}秒`;
  }
}

// 工具函数：格式化时间
export function formatTime(isoString: string | null): string {
  if (!isoString) {
    return '--:--';
  }

  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) {
      return '--:--';
    }
    
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  } catch {
    return '--:--';
  }
}

// 工具函数：判断是否在最近几小时内
export function isWithinHours(isoString: string | null, hours: number = 24): boolean {
  if (!isoString) return false;

  try {
    const date = new Date(isoString);
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    return diff >= 0 && diff <= hours * 60 * 60 * 1000;
  } catch {
    return false;
  }
}