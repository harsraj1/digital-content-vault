import { createBrowserClient } from '@supabase/ssr';

/**
 * Creates a Supabase client for use in the browser.
 * This client uses the Supabase auth helpers for Next.js to manage session cookies.
 */
export function createSupabaseBrowserClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

/**
 * Creates a Supabase client for use in Server Components and Server Actions.
 * This client uses the service role key for admin-level access.
 */
export function createSupabaseServerClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

/**
 * Creates a Supabase client with service role key for admin operations.
 * Use sparingly - only for admin operations that bypass RLS.
 */
export function createSupabaseAdminClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

/**
 * Type-safe Supabase client for use in components.
 * Re-exports the browser client for convenience.
 */
export const supabase = createSupabaseBrowserClient();

// Types for our database schema
export type Database = {
  public: {
    Tables: {
      books: {
        Row: {
          id: string;
          publisher_id: string;
          title: string;
          author: string;
          isbn: string | null;
          description: string | null;
          cover_image_url: string | null;
          status: 'draft' | 'published' | 'archived';
          jurisdiction: string;
          cover_pdf_path: string | null;
          interior_pdf_path: string | null;
          cover_qr_position: Json;
          vault_qr_position: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          publisher_id: string;
          title: string;
          author: string;
          isbn?: string | null;
          description?: string | null;
          cover_image_url?: string | null;
          status?: 'draft' | 'published' | 'archived';
          jurisdiction?: string;
          cover_pdf_path?: string | null;
          interior_pdf_path?: string | null;
          cover_qr_position?: Json;
          vault_qr_position?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          publisher_id?: string;
          title?: string;
          author?: string;
          isbn?: string | null;
          description?: string | null;
          cover_image_url?: string | null;
          status?: 'draft' | 'published' | 'archived';
          jurisdiction?: string;
          cover_pdf_path?: string | null;
          interior_pdf_path?: string | null;
          cover_qr_position?: Json;
          vault_qr_position?: Json;
          updated_at?: string;
        };
      };
      copies: {
        Row: {
          id: string;
          book_id: string;
          copy_number: number;
          qr_token: string;
          current_owner_id: string | null;
          status: 'minted' | 'active' | 'transferred' | 'burned';
          minted_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          book_id: string;
          copy_number: number;
          qr_token: string;
          current_owner_id?: string | null;
          status?: 'minted' | 'active' | 'transferred' | 'burned';
          minted_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          book_id?: string;
          copy_number?: number;
          qr_token?: string;
          current_owner_id?: string | null;
          status?: 'minted' | 'active' | 'transferred' | 'burned';
          updated_at?: string;
        };
      };
      transfers: {
        Row: {
          id: string;
          copy_id: string;
          from_user_id: string;
          to_user_id: string;
          royalty_amount_cents: number;
          status: 'pending' | 'buyer_accepted' | 'completed' | 'cancelled' | 'expired';
          expires_at: string;
          accepted_at: string | null;
          confirmed_at: string | null;
          cancelled_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          copy_id: string;
          from_user_id: string;
          to_user_id: string;
          royalty_amount_cents?: number;
          status?: 'pending' | 'buyer_accepted' | 'completed' | 'cancelled' | 'expired';
          expires_at?: string;
          accepted_at?: string | null;
          confirmed_at?: string | null;
          cancelled_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          copy_id?: string;
          from_user_id?: string;
          to_user_id?: string;
          royalty_amount_cents?: number;
          status?: 'pending' | 'buyer_accepted' | 'completed' | 'cancelled' | 'expired';
          expires_at?: string;
          accepted_at?: string | null;
          confirmed_at?: string | null;
          cancelled_at?: string | null;
          updated_at?: string;
        };
      };
      assets: {
        Row: {
          id: string;
          book_id: string;
          type: 'image' | 'note' | 'audio' | 'document';
          file_path: string;
          file_name: string;
          file_size_bytes: number;
          mime_type: string;
          page_start: number | null;
          page_end: number | null;
          description: string | null;
          version: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          book_id: string;
          type: 'image' | 'note' | 'audio' | 'document';
          file_path: string;
          file_name: string;
          file_size_bytes: number;
          mime_type: string;
          page_start?: number | null;
          page_end?: number | null;
          description?: string | null;
          version?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          book_id?: string;
          type?: 'image' | 'note' | 'audio' | 'document';
          file_path?: string;
          file_name?: string;
          file_size_bytes?: number;
          mime_type?: string;
          page_start?: number | null;
          page_end?: number | null;
          description?: string | null;
          version?: number;
          updated_at?: string;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          user_id: string | null;
          action: string;
          resource_type: string;
          resource_id: string;
          metadata: Json;
          ip_address: string | null;
          user_agent: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          action: string;
          resource_type: string;
          resource_id: string;
          metadata?: Json;
          ip_address?: string | null;
          user_agent?: string | null;
          created_at?: string;
        };
      };
      admins: {
        Row: {
          id: string;
          user_id: string;
          granted_by: string | null;
          role: 'admin' | 'superadmin';
          active: boolean;
          created_at: string;
          revoked_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          granted_by?: string | null;
          role?: 'admin' | 'superadmin';
          active?: boolean;
          created_at?: string;
          revoked_at?: string | null;
        };
      };
    };
    Functions: {
      generate_qr_token: {
        Args: Record<PropertyKey, never>;
        Returns: string;
      };
      complete_transfer: {
        Args: { transfer_id: string; seller_id: string };
        Returns: void;
      };
      burn_copy: {
        Args: { copy_id: string; admin_user_id?: string };
        Returns: void;
      };
      is_admin: {
        Args: { user_id?: string };
        Returns: boolean;
      };
      owns_book: {
        Args: { book_id: string; user_id?: string };
        Returns: boolean;
      };
      owns_copy: {
        Args: { copy_id: string; user_id?: string };
        Returns: boolean;
      };
      can_access_book_assets: {
        Args: { book_id: string; user_id?: string };
        Returns: boolean;
      };
      can_access_vault: {
        Args: { copy_id: string; user_id?: string };
        Returns: boolean;
      };
      can_initiate_transfer: {
        Args: { copy_id: string; user_id?: string };
        Returns: boolean;
      };
      get_accessible_asset_ids: {
        Args: { user_id?: string };
        Returns: string[];
      };
      get_accessible_copy_ids: {
        Args: { user_id?: string };
        Returns: string[];
      };
      get_accessible_transfer_ids: {
        Args: { user_id?: string };
        Returns: string[];
      };
    };
  };
};

// Helper type for JSON columns
type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

// Export a typed client for use with our database types
export function createTypedSupabaseClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}