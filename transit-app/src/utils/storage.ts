const STORAGE_KEY = 'transit-app-stations';

export interface StoredStation {
  id: string;
  name?: string;
  addedAt: string; // ISO string
}

export class LocalStorageManager {
  private static instance: LocalStorageManager;
  
  private constructor() {
    // 私有构造函数实现单例模式
  }

  public static getInstance(): LocalStorageManager {
    if (!LocalStorageManager.instance) {
      LocalStorageManager.instance = new LocalStorageManager();
    }
    return LocalStorageManager.instance;
  }

  // 获取所有存储的站点ID
  public getStoredStations(): string[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];
      
      const stations: StoredStation[] = JSON.parse(stored);
      return stations.map(station => station.id);
    } catch (error) {
      console.warn('读取本地存储失败:', error);
      return [];
    }
  }

  // 添加站点到本地存储
  public addStation(stationId: string, stationName?: string): boolean {
    try {
      const stations = this.getStoredStations();
      
      // 检查站点是否已存在
      if (stations.includes(stationId)) {
        return false;
      }

      const newStation: StoredStation = {
        id: stationId,
        name: stationName,
        addedAt: new Date().toISOString(),
      };

      const allStations = this.getAllStations();
      allStations.push(newStation);
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allStations));
      return true;
    } catch (error) {
      console.error('保存到本地存储失败:', error);
      return false;
    }
  }

  // 从本地存储移除站点
  public removeStation(stationId: string): boolean {
    try {
      const allStations = this.getAllStations();
      const filteredStations = allStations.filter(station => station.id !== stationId);
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredStations));
      return true;
    } catch (error) {
      console.error('从本地存储移除失败:', error);
      return false;
    }
  }

  // 获取所有站点详细信息
  public getAllStations(): StoredStation[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];
      
      const stations: StoredStation[] = JSON.parse(stored);
      return Array.isArray(stations) ? stations : [];
    } catch (error) {
      console.warn('读取本地存储失败:', error);
      return [];
    }
  }

  // 清空所有存储的站点
  public clearAllStations(): boolean {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('清空本地存储失败:', error);
      return false;
    }
  }

  // 检查站点是否已存储
  public isStationStored(stationId: string): boolean {
    const stations = this.getStoredStations();
    return stations.includes(stationId);
  }

  // 验证站点ID格式
  public validateStationId(stationId: string): { isValid: boolean; error?: string } {
    if (!stationId || !stationId.trim()) {
      return { isValid: false, error: '站点ID不能为空' };
    }

    const trimmedId = stationId.trim();
    
    // 检查是否只包含字母和数字
    if (!/^[A-Za-z0-9]+$/.test(trimmedId)) {
      return { isValid: false, error: '站点ID只能包含字母和数字' };
    }

    // 检查长度（站点ID通常为3-8位）
    if (trimmedId.length < 3 || trimmedId.length > 8) {
      return { isValid: false, error: '站点ID长度应为3-8位' };
    }

    return { isValid: true };
  }
}

// 导出单例实例
export const storageManager = LocalStorageManager.getInstance();