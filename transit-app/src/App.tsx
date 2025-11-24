import { useTransitApp } from './hooks/useTransitApp';
import { useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { StationCard } from './components/StationCard';
import { EmptyState } from './components/EmptyState';
import { LoadingState } from './components/LoadingState';

function App() {
  const {
    stations,
    isLoading,
    isRefreshing,
    addStation,
    removeStation,
    refreshData,
    totalStations,
    loadedStations,
    lastRefreshed,
  } = useTransitApp();
  const { t } = useLanguage();

  const handleRefresh = async () => {
    if (totalStations > 0) {
      await refreshData();
    }
  };

  const handleAddStation = async (stationId: string): Promise<boolean> => {
    return await addStation(stationId);
  };

  return (
    <div className="min-h-screen bg-background-page font-primary">
      {/* 顶部导航栏 */}
      <Header
        onRefresh={handleRefresh}
        isLoading={isRefreshing}
      />

      {/* 主内容区域 */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-6 lg:py-8">
        {/* 添加站点区域 */}
        <div className="mb-8 sm:mb-6 lg:mb-8">
          <InputCard
            onAddStation={handleAddStation}
            isLoading={isLoading}
          />
        </div>

        {/* 站点列表区域 */}
        <div className="max-w-4xl mx-auto">
          {isLoading ? (
            // 初始加载状态
            <LoadingState count={2} />
          ) : totalStations === 0 ? (
            // 空状态
            <EmptyState />
          ) : (
            // 站点卡片列表
            <div className="space-y-6">
              {stations.map((station) => (
                <StationCard
                  key={station.stationId}
                  stationId={station.stationId}
                  stationName={station.stationName}
                  departures={station.data?.departures || []}
                  onRemove={removeStation}
                  isLoading={station.loading}
                  error={station.error}
                />
              ))}
            </div>
          )}

          {/* 底部留白 */}
          {totalStations > 0 && (
            <div className="h-12" />
          )}
        </div>

        {/* 响应式调整说明 */}
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-sm border border-neutral-200">
            <p className="text-xs text-neutral-600">
              {loadedStations}/{totalStations} {t('stationsLoaded')}
              {lastRefreshed && (
                <span className="ml-2 pl-2 border-l border-neutral-300">
                  {t('lastUpdated')}: {lastRefreshed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
