'use client';

import { cn } from '@/lib/utils';

export type StatusType =
  | 'draft'
  | 'processing'
  | 'ready'
  | 'published'
  | 'failed'
  | 'archived'
  | 'pending'
  | 'completed'
  | 'cancelled'
  | 'burned';

interface StatusIndicatorProps {
  status: StatusType;
  size?: 'sm' | 'md';
  showIcon?: boolean;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  draft: { label: 'Draft', className: 'status-draft' },
  processing: { label: 'Processing', className: 'status-processing' },
  ready: { label: 'Ready', className: 'status-ready' },
  published: { label: 'Published', className: 'status-published' },
  failed: { label: 'Failed', className: 'status-failed' },
  archived: { label: 'Archived', className: 'status-archived' },
  pending: { label: 'Pending', className: 'status-pending' },
  completed: { label: 'Completed', className: 'status-completed' },
  cancelled: { label: 'Cancelled', className: 'status-cancelled' },
  burned: { label: 'Burned', className: 'status-burned' },
};

export function StatusIndicator({
  status,
  size = 'md',
  showIcon = true,
  className,
}: StatusIndicatorProps) {
  const config = statusConfig[status];

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-3 py-1 text-label',
  };

  return (
    <span
      className={cn(
        'status inline-flex items-center gap-1.5 rounded-full font-medium',
        config.className,
        sizeClasses[size],
        className
      )}
    >
      {showIcon && (
        <span className="flex-shrink-0" aria-hidden="true">
          {status === 'draft' && <span>📝</span>}
          {status === 'processing' && <span className="animate-spin">⏳</span>}
          {status === 'ready' && <span>✅</span>}
          {status === 'published' && <span>📚</span>}
          {status === 'failed' && <span>❌</span>}
          {status === 'archived' && <span>📦</span>}
          {status === 'pending' && <span>⏳</span>}
          {status === 'completed' && <span>✅</span>}
          {status === 'cancelled' && <span>🚫</span>}
          {status === 'burned' && <span>🔥</span>}
        </span>
      )}
      <span>{config.label}</span>
    </span>
  );
}

export default StatusIndicator;