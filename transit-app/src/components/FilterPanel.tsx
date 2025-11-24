import { useState, useMemo, useEffect } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Departure } from '../types';

interface FilterPanelProps {
  departures: Departure[];
  onFilterChange: (filteredDepartures: Departure[]) => void;
}

export function FilterPanel({ departures, onFilterChange }: FilterPanelProps) {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedDirections, setSelectedDirections] = useState<Set<string>>(new Set());
  const [selectedRoutes, setSelectedRoutes] = useState<Set<string>>(new Set());

  // 获取所有可用的线路号
  const availableRoutes = useMemo(() => {
    const routes = new Set(departures.map(d => d.service_id));
    return Array.from(routes).sort((a, b) => a.localeCompare(b));
  }, [departures]);

  // 过滤逻辑
  const filteredDepartures = useMemo(() => {
    let filtered = [...departures];

    // 方向过滤
    if (selectedDirections.size > 0) {
      filtered = filtered.filter(departure => selectedDirections.has(departure.direction));
    }

    // 线路号过滤
    if (selectedRoutes.size > 0) {
      filtered = filtered.filter(departure => selectedRoutes.has(departure.service_id));
    }

    return filtered;
  }, [departures, selectedDirections, selectedRoutes]);

  // 应用过滤器结果
  useEffect(() => {
    onFilterChange(filteredDepartures);
  }, [filteredDepartures, onFilterChange]);

  // 切换方向选择
  const toggleDirection = (direction: string) => {
    const newSelection = new Set(selectedDirections);
    if (newSelection.has(direction)) {
      newSelection.delete(direction);
    } else {
      newSelection.add(direction);
    }
    setSelectedDirections(newSelection);
  };

  // 切换线路号选择
  const toggleRoute = (route: string) => {
    const newSelection = new Set(selectedRoutes);
    if (newSelection.has(route)) {
      newSelection.delete(route);
    } else {
      newSelection.add(route);
    }
    setSelectedRoutes(newSelection);
  };

  // 清除所有过滤器
  const clearFilters = () => {
    setSelectedDirections(new Set());
    setSelectedRoutes(new Set());
  };

  const hasActiveFilters = selectedDirections.size > 0 || selectedRoutes.size > 0;

  return (
    <div className="mb-6">
      {/* 过滤器标题 */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors duration-normal"
          aria-expanded={isExpanded}
          aria-controls="filter-panel"
        >
          <Filter className="w-4 h-4" />
          <span>{t('filterDepartures')}</span>
          {hasActiveFilters && (
            <span className="px-2 py-0.5 text-xs bg-primary-100 text-primary-700 rounded-full">
              {(selectedDirections.size + selectedRoutes.size)}
            </span>
          )}
          <ChevronDown className={`w-4 h-4 transition-transform duration-normal ${isExpanded ? 'rotate-180' : ''}`} />
        </button>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-700 transition-colors duration-normal"
          >
            <X className="w-3 h-3" />
            {t('clearFilters')}
          </button>
        )}
      </div>

      {/* 过滤器面板 */}
      {isExpanded && (
        <div id="filter-panel" className="mt-4 p-4 bg-neutral-50 rounded-xl space-y-4">
          {/* 方向过滤 */}
          <div>
            <h4 className="text-sm font-medium text-neutral-900 mb-3">{t('direction')}</h4>
            <div className="flex gap-2">
              {['inbound', 'outbound'].map(direction => (
                <button
                  key={direction}
                  onClick={() => toggleDirection(direction)}
                  className={`
                    px-3 py-2 text-sm font-medium rounded-lg border transition-all duration-normal
                    ${selectedDirections.has(direction)
                      ? 'bg-primary-500 text-white border-primary-500'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-300'
                    }
                  `}
                >
                  {direction === 'inbound' ? t('inbound') : t('outbound')}
                </button>
              ))}
            </div>
          </div>

          {/* 线路号过滤 */}
          <div>
            <h4 className="text-sm font-medium text-neutral-900 mb-3">{t('route')}</h4>
            <div className="flex flex-wrap gap-2">
              {availableRoutes.map(route => (
                <button
                  key={route}
                  onClick={() => toggleRoute(route)}
                  className={`
                    px-3 py-2 text-sm font-medium rounded-lg border transition-all duration-normal
                    ${selectedRoutes.has(route)
                      ? 'bg-primary-500 text-white border-primary-500'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-300'
                    }
                  `}
                >
                  {route}
                </button>
              ))}
            </div>
            {availableRoutes.length === 0 && (
              <p className="text-sm text-neutral-500">{t('noAvailableRoutes')}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}