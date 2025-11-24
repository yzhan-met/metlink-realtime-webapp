import { RefreshCw, Languages } from 'lucide-react';
import { HeaderProps } from '../types';
import { useLanguage } from '../context/LanguageContext';

export function Header({ onRefresh, isLoading = false }: HeaderProps) {
  const { t, toggleLanguage, language } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-background-card/80 backdrop-blur-md border-b border-neutral-200/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-14">
          {/* 应用标题 */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-primary-500 rounded-lg">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2v0a2 2 0 01-2-2v-5H8z"
                />
              </svg>
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold text-neutral-900">
              {t('appTitle')}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {/* 语言切换按钮 */}
            <button
              onClick={toggleLanguage}
              className="
                relative flex items-center justify-center
                w-10 h-10 sm:w-10 sm:h-10
                rounded-xl
                transition-all duration-normal
                bg-transparent hover:bg-primary-50 active:scale-95
              "
              aria-label={language === 'zh' ? 'Switch to English' : '切换到中文'}
              title={language === 'zh' ? 'Switch to English' : '切换到中文'}
            >
              <Languages className="w-5 h-5 text-neutral-600 hover:text-primary-500 transition-colors" />
            </button>

            {/* 刷新按钮 */}
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className={`
                relative flex items-center justify-center
                w-10 h-10 sm:w-10 sm:h-10
                rounded-xl
                transition-all duration-normal
                ${isLoading
                  ? 'bg-primary-50 cursor-not-allowed'
                  : 'bg-transparent hover:bg-primary-50 active:scale-95'
                }
              `}
              aria-label={isLoading ? t('refreshing') : t('refresh')}
              title={t('refresh')}
            >
              <RefreshCw
                className={`
                  w-5 h-5 text-primary-500
                  ${isLoading ? 'animate-spin' : 'hover:rotate-180 transition-transform duration-normal'}
                `}
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}