'use client';

import Image from 'next/image';
import { StatusIndicator } from '@/components/ui';
import { cn, formatDate } from '@/lib/utils';
import { BookOpen, Download, Settings, ExternalLink } from 'lucide-react';

export interface Publication {
  id: string;
  title: string;
  author: string;
  coverImageUrl?: string | null;
  status: 'draft' | 'published' | 'archived';
  copyCount: number;
  totalTransfers: number;
  totalRoyaltiesCents: number;
  createdAt: string;
  updatedAt: string;
}

interface PublicationCardProps {
  publication: Publication;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onGenerateQr?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function PublicationCard({
  publication,
  onView,
  onEdit,
  onGenerateQr,
  onDelete,
}: PublicationCardProps) {
  const statusMap: Record<string, 'draft' | 'published' | 'archived'> = {
    draft: 'draft',
    published: 'published',
    archived: 'archived',
  };

  return (
    <article className="publication-card group">
      {/* Cover Image */}
      <div className="relative publication-card-cover">
        {publication.coverImageUrl ? (
          <Image
            src={publication.coverImageUrl}
            alt={`Cover of ${publication.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-surface flex items-center justify-center">
            <svg className="w-16 h-16 text-muted-ink/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <StatusIndicator status={statusMap[publication.status] || 'draft'} size="sm" />
        </div>

        {/* Quick Actions on Hover */}
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onView?.(publication.id)}
            className="p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
            aria-label="View publication"
          >
            <svg className="w-5 h-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.052-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button
            onClick={() => onEdit?.(publication.id)}
            className="p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
            aria-label="Edit publication"
          >
            <svg className="w-5 h-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onGenerateQr?.(publication.id)}
            className="p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
            aria-label="Generate QR codes"
          >
            <svg className="w-5 h-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2M15 7a2 2 0 012 2m0 10a2 2 0 01-2 2h-2m-2-2h4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="publication-card-content">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="publication-card-title">{publication.title}</h3>
            <p className="text-body-small text-muted-ink mt-1 line-clamp-1">
              by {publication.author}
            </p>
          </div>
        </div>

        {/* Metadata */}
        <div className="publication-card-meta flex flex-wrap items-center gap-4 text-body-small text-muted-ink">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 12 5c2.732 0 4.578 1.258 6 2.5 1.413-1.242 3.023-2.5 6-2.5 2.732 0 4.578 1.258 6 2.5V18a2 2 0 11-4 0v-3a6 6 0 00-12 0v3a2 2 0 11-4 0v-3a6 6 0 00-12 0v3a2 2 0 01-4 0V5a2 2 0 014 0v3a6 6 0 0012 0V5a2 2 0 014 0z" />
            </svg>
            {publication.copyCount.toLocaleString()} copies
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 12 5c2.732 0 4.578 1.258 6 2.5 1.413-1.242 3.023-2.5 6-2.5 2.732 0 4.578 1.258 6 2.5V18a2 2 0 11-4 0v-3a6 6 0 00-12 0v3a2 2 0 01-4 0v-3a6 6 0 00-12 0v3a2 2 0 01-4 0V5a2 2 0 014 0v3a6 6 0 0012 0V5a2 2 0 014 0z" />
            </svg>
            {publication.totalTransfers} transfers
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            ${(publication.totalRoyaltiesCents / 100).toFixed(2)}
          </span>
        </div>

        {/* Dates */}
        <div className="flex items-center justify-between text-body-small text-muted-ink mt-4 pt-4 border-t border-border-subtle">
          <span>Created {formatDate(publication.createdAt)}</span>
          <span>Updated {formatDate(publication.updatedAt)}</span>
        </div>
      </div>
    </article>
  );
}

export default PublicationCard;