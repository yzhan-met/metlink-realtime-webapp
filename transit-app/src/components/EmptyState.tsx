import { MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface EmptyStateProps {
  className?: string;
}

export function EmptyState({ className = '' }: EmptyStateProps) {
  const { t } = useLanguage();
  return (
    <div className={`flex items-center justify-center py-12 ${className}`}>
      <div className="text-center max-w-md mx-auto px-4">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-neutral-200 rounded-2xl flex items-center justify-center">
            <MapPin className="w-8 h-8 text-neutral-400" />
          </div>
        </div>

        <h3 className="text-xl font-semibold text-neutral-700 mb-2">
          {t('emptyTitle')}
        </h3>

        <p className="text-sm text-neutral-500 leading-relaxed">
          {t('emptyDesc')}
        </p>
      </div>
    </div>
  );
}