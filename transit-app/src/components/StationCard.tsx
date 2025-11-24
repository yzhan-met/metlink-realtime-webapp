import { useState, useEffect, useCallback, useMemo } from 'react';
import { X, MapPin, AlertCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { StationCardProps, Departure } from '../types';
import { DepartureCard } from './DepartureCard';
import { FilterPanel } from './FilterPanel';
import { isWithinHours } from '../services/metlinkAPI';

export function StationCard({
  stationId,
  stationName,
  departures,
  onRemove,
  isLoading = false,
  error = null
}: StationCardProps) {
  const { t } = useLanguage();
  const [filteredDepartures, setFilteredDepartures] = useState<Departure[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // 过滤出有效时间范围内的班次（6小时内）
  const validDepartures = useMemo(() =>
    departures.filter(departure => {
      // 优先检查 arrival 数据，如果为空则检查 departure 数据
      const timeString = departure.arrival.aimed ||
        departure.arrival.expected ||
        departure.departure.aimed ||
        departure.departure.expected;
      return isWithinHours(timeString, 6);
    }), [departures]
  );

  // 处理过滤结果
  const handleFilterChange = useCallback((filtered: Departure[]) => {
    // 对过滤后的结果进行排序（优先使用 arrival，数据为空时使用 departure）
    const sorted = filtered.sort((a, b) => {
      const getTime = (dep: Departure) => {
        const timeString = dep.arrival.expected || dep.arrival.aimed || dep.departure.expected || dep.departure.aimed;
        return new Date(timeString).getTime();
      };
      const timeA = getTime(a);
      const timeB = getTime(b);
      return timeA - timeB;
    });
    setFilteredDepartures(sorted);
  }, []);

  // 当有效班次数据改变时，重新初始化过滤结果
  useEffect(() => {
    // 只有当没有活跃过滤条件时才重置
    if (validDepartures.length > 0 && filteredDepartures.length === 0) {
      handleFilterChange(validDepartures);
    }
  }, [validDepartures.length, filteredDepartures.length]);

  if (error) {
    return (
      <div className="bg-background-card rounded-xl p-6 lg:p-8 shadow-card">
        {/* 头部 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary-500" />
            <div>
              <h2 className="text-xl font-semibold text-neutral-900">
                {t('station')} {stationId}
              </h2>
              {stationName && (
                <p className="text-sm text-neutral-500">{stationName}</p>
              )}
            </div>
          </div>

          <button
            onClick={() => onRemove(stationId)}
            className="p-2 text-neutral-500 hover:text-error-500 hover:bg-error-50 rounded-lg transition-colors duration-normal"
            aria-label={`${t('removeStation')} ${stationId}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 错误状态 */}
        <div className="flex items-center justify-center py-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <AlertCircle className="w-8 h-8 text-error-500" />
            <div>
              <p className="text-sm font-medium text-neutral-900 mb-1">
                {t('fetchFailed')}
              </p>
              <p className="text-sm text-neutral-500">
                {error}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-background-card rounded-xl p-6 lg:p-8 shadow-card">
        {/* 头部骨架屏 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 bg-neutral-200 rounded animate-pulse" />
            <div className="space-y-2">
              <div className="h-6 w-24 bg-neutral-200 rounded animate-pulse" />
              <div className="h-4 w-32 bg-neutral-200 rounded animate-pulse" />
            </div>
          </div>

          <div className="w-5 h-5 bg-neutral-200 rounded animate-pulse" />
        </div>

        {/* 内容骨架屏 */}
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="bg-neutral-100 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-15 h-15 bg-neutral-200 rounded-lg animate-pulse" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-32 bg-neutral-200 rounded animate-pulse" />
                    <div className="h-3 w-24 bg-neutral-200 rounded animate-pulse" />
                  </div>
                </div>
                <div className="text-right space-y-2">
                  <div className="h-5 w-16 bg-neutral-200 rounded animate-pulse" />
                  <div className="h-3 w-12 bg-neutral-200 rounded animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background-card rounded-xl p-6 lg:p-8 shadow-card hover:shadow-card-hover transition-shadow duration-normal">
      {/* 头部 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-primary-500" />
          <div>
            <h2 className="text-xl font-semibold text-neutral-900">
              {t('station')} {stationId}
            </h2>
            {stationName && (
              <p className="text-sm text-neutral-500">{stationName}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* 折叠/展开按钮 */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 text-neutral-500 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-colors duration-normal"
            aria-label={isCollapsed ? `${t('expandStation')} ${stationId}` : `${t('collapseStation')} ${stationId}`}
          >
            {isCollapsed ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronUp className="w-5 h-5" />
            )}
          </button>

          {/* 移除按钮 */}
          <button
            onClick={() => onRemove(stationId)}
            className="p-2 text-neutral-500 hover:text-error-500 hover:bg-error-50 rounded-lg transition-colors duration-normal"
            aria-label={`${t('removeStation')} ${stationId}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 过滤器面板 - 只在展开时显示 */}
      {!isCollapsed && validDepartures.length > 0 && (
        <FilterPanel
          key={`filter-${stationId}-${validDepartures.length}`}
          departures={validDepartures}
          onFilterChange={handleFilterChange}
        />
      )}

      {/* 班次内容 */}
      {validDepartures.length > 0 ? (
        // 有班次数据
        isCollapsed ? (
          // 折叠状态 - 显示摘要
          <div className="bg-neutral-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-neutral-700">
                {t('summary')}
              </h3>
              <span className="text-xs text-neutral-500 bg-white px-2 py-1 rounded-full">
                {filteredDepartures.length > 0 ? filteredDepartures.length : validDepartures.length} {t('departures')}
              </span>
            </div>
            <div className="space-y-2">
              {/* 显示接下来几个班次 */}
              {(filteredDepartures.length > 0 ? filteredDepartures : validDepartures).slice(0, 3).map((departure, index) => {
                const timeString = departure.arrival.expected || departure.arrival.aimed || departure.departure.expected || departure.departure.aimed;
                return (
                  <div key={`summary-${index}`} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-6 bg-primary-500 text-white text-xs font-bold rounded flex items-center justify-center">
                        {departure.service_id}
                      </span>
                      <span className="text-neutral-600">
                        {departure.destination.name}
                      </span>
                    </div>
                    <span className="text-neutral-500">
                      {new Date(timeString).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })}
                    </span>
                  </div>
                );
              })}
              {(filteredDepartures.length > 0 ? filteredDepartures : validDepartures).length > 3 && (
                <div className="text-xs text-neutral-400 text-center pt-2 border-t border-neutral-200">
                  还有 {(filteredDepartures.length > 0 ? filteredDepartures : validDepartures).length - 3} {t('moreDepartures')}
                </div>
              )}
            </div>
          </div>
        ) : (
          // 展开状态 - 显示完整列表
          filteredDepartures.length > 0 ? (
            <div className="space-y-3">
              {filteredDepartures.map((departure, index) => (
                <DepartureCard key={`${departure.trip_id}-${index}`} departure={departure} />
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center py-8 text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 bg-neutral-300 rounded-full flex items-center justify-center">
                  <Clock className="w-4 h-4 text-neutral-500" />
                </div>
                <p className="text-sm font-medium text-neutral-700">
                  {t('noMatchingDepartures')}
                </p>
                <p className="text-sm text-neutral-500">
                  {t('adjustFilters')}
                </p>
              </div>
            </div>
          )
        )
      ) : (
        // 无班次数据
        <div className="flex items-center justify-center py-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 bg-neutral-300 rounded-full flex items-center justify-center">
              <Clock className="w-4 h-4 text-neutral-500" />
            </div>
            <p className="text-sm font-medium text-neutral-700">
              {t('noDepartures')}
            </p>
            <p className="text-sm text-neutral-500">
              {t('noDeparturesDesc')}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}