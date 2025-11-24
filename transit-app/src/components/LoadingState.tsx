import { StationCardProps } from '../types';

interface LoadingStateProps {
  count?: number;
}

export function LoadingState({ count = 1 }: LoadingStateProps) {
  return (
    <div className="space-y-6">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="bg-background-card rounded-xl p-6 lg:p-8 shadow-card">
          {/* 头部骨架屏 */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-neutral-200 rounded animate-pulse" />
              <div className="space-y-2">
                <div className="h-6 w-32 bg-neutral-200 rounded animate-pulse" />
                <div className="h-4 w-40 bg-neutral-200 rounded animate-pulse" />
              </div>
            </div>
            
            <div className="w-5 h-5 bg-neutral-200 rounded animate-pulse" />
          </div>

          {/* 内容骨架屏 */}
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, depIndex) => (
              <div key={depIndex} className="bg-neutral-100 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-15 h-15 bg-neutral-200 rounded-lg animate-pulse" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-40 bg-neutral-200 rounded animate-pulse" />
                      <div className="h-3 w-32 bg-neutral-200 rounded animate-pulse" />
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
      ))}
    </div>
  );
}