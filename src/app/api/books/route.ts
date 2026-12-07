import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase';
import { isValidIsbn } from '@/lib/utils';

const bookSchema = z.object({
  title: z.string().min(1).max(200),
  author: z.string().min(1).max(100),
  isbn: z.string().refine((val) => !val || isValidIsbn(val), {
    message: 'Invalid ISBN format (must be valid ISBN-10 or ISBN-13)',
  }).optional(),
  description: z.string().max(5000).optional(),
  category: z.string().max(50).optional(),
  jurisdiction: z.enum(['US', 'EU', 'UK', 'CA', 'AU', 'IN']).default('US'),
  coverImageUrl: z.string().url().optional(),
});

function getSupabase(request: NextRequest) {
  return createSupabaseServerClient(request);
}

export async function GET(request: NextRequest) {
  const supabase = getSupabase(request);

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 100);
  const status = searchParams.get('status');
  const search = searchParams.get('search');

  let query = supabase
    .from('books')
    .select('*', { count: 'exact' })
    .eq('publisher_id', user.id)
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1);

  if (status) query = query.eq('status', status);
  if (search) query = query.or(`title.ilike.%${search}%,author.ilike.%${search}%,isbn.ilike.%${search}%`);

  const { data, error, count } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({
    data,
    pagination: { page, limit, total: count || 0, totalPages: Math.ceil((count || 0) / limit) }
  });
}

export async function POST(request: NextRequest) {
  const supabase = getSupabase(request);

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const parsed = bookSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { data, error } = await supabase
    .from('books')
    .insert({ ...parsed.data, publisher_id: user.id })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}