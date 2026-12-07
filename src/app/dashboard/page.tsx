'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PublicationCard } from '@/components/PublicationCard';
import { Button } from '@/components/ui';
import { cn, formatCurrency } from '@/lib/utils';
import { Plus, BookOpen, TrendingUp, DollarSign, Loader2 } from 'lucide-react';

interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string | null;
  description: string | null;
  cover_image_url: string | null;
  status: 'draft' | 'published' | 'archived';
  copy_count: number;
  total_transfers: number;
  total_royalties_cents: number;
  created_at: string;
  updated_at: string;
}

interface Stats {
  totalBooks: number;
  totalCopies: number;
  totalTransfers: number;
  totalRoyalties: number;
}

export default function DashboardPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalBooks: 0,
    totalCopies: 0,
    totalTransfers: 0,
    totalRoyalties: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data: booksData, error: booksError } = await supabase
          .from('books')
          .select('*')
          .order('created_at', { ascending: false });

        if (booksError) throw booksError;

        setBooks(booksData || []);
        setStats({
          totalBooks: booksData?.length || 0,
          totalCopies: booksData?.reduce((sum, b) => sum + (b.copy_count || 0), 0) || 0,
          totalTransfers: booksData?.reduce((sum, b) => sum + (b.total_transfers || 0), 0) || 0,
          totalRoyalties: booksData?.reduce((sum, b) => sum + (b.total_royalties_cents || 0), 0) || 0,
        });
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="page-container flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-action animate-spin" />
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Page Header */}
      <header className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-description">Manage your publications and track performance</p>
        </div>
        <Link href="/dashboard/publications/new" className="btn-primary">
          <Plus className="w-5 h-5 mr-2" aria-hidden="true" />
          New Publication
        </Link>
      </header>

      {/* Stats Cards */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" aria-label="Statistics">
        <article className="card-warm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-small text-muted-ink">Total Publications</p>
              <p className="font-serif text-display-md text-ink mt-1">{stats.totalBooks}</p>
            </div>
            <div className="w-12 h-12 bg-action/10 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-action" aria-hidden="true" />
            </div>
          </div>
        </article>

        <article className="card-warm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-small text-muted-ink">Total Copies Minted</p>
              <p className="font-serif text-display-md text-ink mt-1">{stats.totalCopies.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 12 5c2.732 0 4.578 1.258 6 2.5 1.413-1.242 3.023-2.5 6-2.5 2.732 0 4.578 1.258 6 2.5 1.413-1.242 3.023-2.5 6-2.5 2.732 0 4.578 1.258 6 2.5V18a2 2 0 11-4 0v-3a6 6 0 00-12 0v3a2 2 0 01-4 0v-3a6 6 0 00-12 0v3a2 2 0 01-4 0V5a2 2 0 014 0v3a6 6 0 0012 0V5a2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </article>

        <article className="card-warm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-small text-muted-ink">Ownership Transfers</p>
              <p className="font-serif text-display-md text-ink mt-1">{stats.totalTransfers.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-warning" aria-hidden="true" />
            </div>
          </div>
        </article>

        <article className="card-warm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-small text-muted-ink">Total Royalties Earned</p>
              <p className="font-serif text-display-md text-ink mt-1">${(stats.totalRoyalties / 100).toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-action/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-action" aria-hidden="true" />
            </div>
          </div>
        </article>
      </section>

      {/* Publications List */}
      <section>
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="font-serif text-display-md text-ink">Your Publications</h2>
          <Link href="/dashboard/publications/new" className="btn-secondary">
            <Plus className="w-4 h-4 mr-2" aria-hidden="true" />
            Add Publication
          </Link>
        </header>

        {books.length === 0 ? (
          <div className="empty-state card-warm">
            <div className="empty-state-icon">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="empty-state-title">No publications yet</h3>
            <p className="empty-state-description">
              Upload your first publication to get started with QR-enabled digital vaults.
            </p>
            <Link href="/dashboard/publications/new" className="btn-primary inline-flex">
              <Plus className="w-4 h-4 mr-2" aria-hidden="true" />
              Create Your First Publication
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <PublicationCard
                key={book.id}
                publication={{
                  ...book,
                  coverImageUrl: book.cover_image_url,
                  status: book.status,
                  copyCount: book.copy_count,
                  totalTransfers: book.total_transfers,
                  totalRoyaltiesCents: book.total_royalties_cents,
                  createdAt: book.created_at,
                  updatedAt: book.updated_at,
                }}
                onView={(id) => window.location.href = `/dashboard/publications/${id}`}
                onEdit={(id) => window.location.href = `/dashboard/publications/${id}/edit`}
                onGenerateQr={(id) => window.location.href = `/dashboard/publications/${id}/qr`}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}