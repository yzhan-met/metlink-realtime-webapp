import { Navigation, Clock, Accessibility } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DepartureCardProps } from '../types';
import { parseDelayTime, formatTime } from '../services/metlinkAPI';

export function DepartureCard({ departure }: DepartureCardProps) {
  const { t } = useLanguage();
  const delayText = parseDelayTime(departure.delay);
  // 优先使用 arrival 时间，如果为空则使用 departure 时间
  const arrivalTime = formatTime(
    departure.arrival.expected ||
    departure.arrival.aimed ||
    departure.departure.expected ||
    departure.departure.aimed
  );
  const isDelayed = departure.status === 'delayed' || departure.delay !== 'PT0S';
  const isInbound = departure.direction === 'inbound';

  return (
    <div className="bg-neutral-50 rounded-xl p-4 hover:bg-neutral-100 transition-colors duration-normal">
      <div className="flex items-center justify-between">
        {/* 左侧 - 线路号标识 */}
        <div className="flex-shrink-0 mr-4">
          <div className="w-15 h-15 bg-primary-500 rounded-lg flex items-center justify-center min-w-[60px]">
            <span className="text-white font-bold text-lg">
              {departure.service_id}
            </span>
          </div>
        </div>

        {/* 中间 - 信息区 */}
        <div className="flex-1 min-w-0 mr-4">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-body text-neutral-900 truncate">
              {departure.destination.name}
            </h3>
            {departure.wheelchair_accessible && (
              <Accessibility className="w-4 h-4 text-neutral-500 flex-shrink-0" title={t('wheelchairAccessible')} />
            )}
          </div>

          {/* 方向标识 */}
          <div className="flex items-center gap-2">
            <span
              className={`
                inline-flex items-center px-2 py-1 rounded-md text-xs font-medium
                ${isInbound
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-neutral-200 text-neutral-700'
                }
              `}
            >
              <Navigation className="w-3 h-3 mr-1" />
              {isInbound ? t('inbound') : t('outbound')}
            </span>
            <span className="text-xs text-neutral-500">
              {t('operator')}: {departure.operator}
            </span>
          </div>
        </div>

        {/* 右侧 - 时间区 */}
        <div className="text-right flex-shrink-0">
          <div className="text-lg font-bold text-neutral-900 mb-1">
            {arrivalTime}
          </div>
          <div className={`
            text-xs font-medium
            ${isDelayed ? 'text-error-600' : 'text-success-600'}
          `}>
            {isDelayed ? delayText : t('onTime')}
          </div>
        </div>
      </div>
    </div>
  );
}