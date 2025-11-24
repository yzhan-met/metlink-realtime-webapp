import { MapPin } from 'lucide-react';

interface EmptyStateProps {
  className?: string;
}

export function EmptyState({ className = '' }: EmptyStateProps) {
  return (
    <div className={`flex items-center justify-center py-12 ${className}`}>
      <div className="text-center max-w-md mx-auto px-4">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-neutral-200 rounded-2xl flex items-center justify-center">
            <MapPin className="w-8 h-8 text-neutral-400" />
          </div>
        </div>
        
        <h3 className="text-xl font-semibold text-neutral-700 mb-2">
          还没有关注的站点
        </h3>
        
        <p className="text-sm text-neutral-500 leading-relaxed">
          输入站点ID开始查询实时公交信息，支持添加多个常用站点进行管理
        </p>
      </div>
    </div>
  );
}