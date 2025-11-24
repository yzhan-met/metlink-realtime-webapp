import { useState } from 'react';
import { Plus } from 'lucide-react';
import { InputCardProps } from '../types';
import { storageManager } from '../utils/storage';
import { useLanguage } from '../context/LanguageContext';

export function InputCard({ onAddStation, isLoading = false }: InputCardProps) {
  const { t } = useLanguage();
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // 验证输入
    const validation = storageManager.validateStationId(inputValue);
    if (!validation.isValid) {
      setError(validation.error || t('inputErrorInvalid'));
      return;
    }

    // 检查是否已存在
    if (storageManager.isStationStored(inputValue.trim())) {
      setError(t('inputErrorExists'));
      return;
    }

    try {
      const success = await onAddStation(inputValue.trim());
      if (success) {
        setInputValue('');
        setError(null);
      }
    } catch (error) {
      setError(t('inputErrorFailed'));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) {
      setError(null);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6">
      <form onSubmit={handleSubmit} className="bg-background-card rounded-xl p-6 shadow-card">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* 输入框 */}
          <div className="flex-1">
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder={t('inputPlaceholder')}
              disabled={isLoading}
              className={`
                w-full h-12 px-4 py-3
                bg-background-input
                border border-neutral-200
                rounded-xl
                text-body text-neutral-900
                placeholder:text-neutral-500
                transition-all duration-fast
                focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500
                ${error ? 'border-error-500' : ''}
                ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              aria-label="站点ID输入框"
              aria-describedby={error ? 'station-input-error' : undefined}
            />
            {error && (
              <p
                id="station-input-error"
                className="mt-2 text-sm text-error-600"
                role="alert"
              >
                {error}
              </p>
            )}
          </div>

          {/* 添加按钮 */}
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className={`
              h-12 px-6
              bg-primary-500 hover:bg-primary-600
              text-white font-semibold text-body
              rounded-xl
              transition-all duration-normal
              flex items-center justify-center gap-2
              min-w-[80px]
              ${isLoading || !inputValue.trim()
                ? 'opacity-50 cursor-not-allowed bg-neutral-200'
                : 'hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md'
              }
            `}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Plus className="w-5 h-5" />
                <span>{t('add')}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}