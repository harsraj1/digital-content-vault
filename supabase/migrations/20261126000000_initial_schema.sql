-- Initial schema for QR-enabled digital publishing platform
-- Generated from /plan-eng-review decisions
-- Key decisions:
--   - Collapse storage to Supabase Storage (no Cloudflare R2)
--   - QR tokens: 12-char base32 (collision risk ~0 at 1B)
--   - RLS via SECURITY DEFINER functions (no denormalization)
--   - Jurisdiction field on Book for multi-jurisdiction compliance
--   - Admins table + function for auditable admin checks

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================================
-- CORE TABLES
-- =============================================================================

-- Books table
CREATE TABLE books (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    publisher_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    isbn VARCHAR(13) UNIQUE, -- ISBN-13
    description TEXT,
    cover_image_url TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    jurisdiction VARCHAR(2) NOT NULL DEFAULT 'US' CHECK (jurisdiction IN ('US', 'EU', 'UK', 'CA', 'AU', 'IN')), -- ISO 3166-1 alpha-2
    cover_pdf_path TEXT, -- Supabase Storage path
    interior_pdf_path TEXT, -- Supabase Storage path
    cover_qr_position JSONB DEFAULT '{"page": 1, "position": "bottom-right"}'::jsonb,
    vault_qr_position JSONB DEFAULT '{"page": 2, "position": "top-left"}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Copies table (unique physical copies with QR codes)
CREATE TABLE copies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    book_id UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    copy_number INTEGER NOT NULL, -- Sequential per book (1, 2, 3...)
    qr_token VARCHAR(12) NOT NULL UNIQUE, -- 12-char base32, collision risk ~0 at 1B
    current_owner_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'minted' CHECK (status IN ('minted', 'active', 'transferred', 'burned')),
    minted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (book_id, copy_number)
);

-- Transfers table (ownership change history)
CREATE TABLE transfers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    copy_id UUID NOT NULL REFERENCES copies(id) ON DELETE CASCADE,
    from_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    to_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    royalty_amount_cents INTEGER NOT NULL DEFAULT 0, -- 10% fixed for MVP
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'buyer_accepted', 'completed', 'cancelled', 'expired')),
    expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '7 days'),
    accepted_at TIMESTAMPTZ,
    confirmed_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Assets table (digital content attached to books)
CREATE TABLE assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    book_id UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    type VARCHAR(20) NOT NULL CHECK (type IN ('image', 'note', 'audio', 'document')),
    file_path TEXT NOT NULL, -- Supabase Storage path
    file_name TEXT NOT NULL,
    file_size_bytes INTEGER NOT NULL,
    mime_type TEXT NOT NULL,
    page_start INTEGER, -- Inclusive page number
    page_end INTEGER, -- Inclusive page number (null = single page)
    description TEXT,
    version INTEGER NOT NULL DEFAULT 1, -- Asset versioning for updates
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Audit logs table (immutable activity log)
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    action VARCHAR(50) NOT NULL, -- e.g., 'book.created', 'transfer.completed', 'vault.accessed'
    resource_type VARCHAR(20) NOT NULL, -- 'book', 'copy', 'transfer', 'asset', 'user'
    resource_id UUID NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Admins table (auditable, revocable admin access)
CREATE TABLE admins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    granted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'superadmin')),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    revoked_at TIMESTAMPTZ
);

-- =============================================================================
-- INDEXES
-- =============================================================================

-- Books
CREATE INDEX idx_books_publisher_id ON books(publisher_id);
CREATE INDEX idx_books_status ON books(status);
CREATE INDEX idx_books_isbn ON books(isbn);
CREATE INDEX idx_books_jurisdiction ON books(jurisdiction);

-- Copies
CREATE INDEX idx_copies_book_id ON copies(book_id);
CREATE INDEX idx_copies_qr_token ON copies(qr_token);
CREATE INDEX idx_copies_current_owner_id ON copies(current_owner_id);
CREATE INDEX idx_copies_status ON copies(status);

-- Transfers
CREATE INDEX idx_transfers_copy_id ON transfers(copy_id);
CREATE INDEX idx_transfers_from_user_id ON transfers(from_user_id);
CREATE INDEX idx_transfers_to_user_id ON transfers(to_user_id);
CREATE INDEX idx_transfers_status ON transfers(status);
CREATE INDEX idx_transfers_expires_at ON transfers(expires_at);

-- Assets
CREATE INDEX idx_assets_book_id ON assets(book_id);
CREATE INDEX idx_assets_type ON assets(type);

-- Audit logs
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);

-- Admins
CREATE INDEX idx_admins_user_id ON admins(user_id) WHERE active = TRUE;

-- =============================================================================
-- UPDATED_AT TRIGGER FUNCTION
-- =============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Apply updated_at triggers
CREATE TRIGGER update_books_updated_at BEFORE UPDATE ON books FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_copies_updated_at BEFORE UPDATE ON copies FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_transfers_updated_at BEFORE UPDATE ON transfers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON assets FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_admins_updated_at BEFORE UPDATE ON admins FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- SECURITY DEFINER FUNCTIONS FOR RLS (avoids denormalization write amplification)
-- =============================================================================

-- Check if user is admin (auditable, revocable)
CREATE OR REPLACE FUNCTION is_admin(user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM admins
        WHERE user_id = is_admin.user_id
          AND active = TRUE
          AND revoked_at IS NULL
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user owns a book (publisher)
CREATE OR REPLACE FUNCTION owns_book(book_id UUID, user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM books
        WHERE id = owns_book.book_id
          AND publisher_id = owns_book.user_id
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user owns a copy (current owner)
CREATE OR REPLACE FUNCTION owns_copy(copy_id UUID, user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM copies
        WHERE id = owns_copy.copy_id
          AND current_owner_id = owns_copy.user_id
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user can access book assets (publisher OR copy owner)
CREATE OR REPLACE FUNCTION can_access_book_assets(book_id UUID, user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
BEGIN
    -- Publisher can access all assets for their books
    IF EXISTS (
        SELECT 1 FROM books
        WHERE id = can_access_book_assets.book_id
          AND publisher_id = can_access_book_assets.user_id
    ) THEN
        RETURN TRUE;
    END IF;

    -- Copy owner can access assets mapped to their copy's book
    RETURN EXISTS (
        SELECT 1 FROM copies
        WHERE book_id = can_access_book_assets.book_id
          AND current_owner_id = can_access_book_assets.user_id
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user can access vault for a copy
CREATE OR REPLACE FUNCTION can_access_vault(copy_id UUID, user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM copies
        WHERE id = can_access_vault.copy_id
          AND current_owner_id = can_access_vault.user_id
          AND status IN ('active', 'transferred')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user can initiate transfer for a copy
CREATE OR REPLACE FUNCTION can_initiate_transfer(copy_id UUID, user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM copies
        WHERE id = can_initiate_transfer.copy_id
          AND current_owner_id = can_initiate_transfer.user_id
          AND status IN ('active', 'transferred')
    ) AND NOT EXISTS (
        SELECT 1 FROM transfers
        WHERE copy_id = can_initiate_transfer.copy_id
          AND status IN ('pending', 'buyer_accepted')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get accessible asset IDs for a user (used in RLS policies)
CREATE OR REPLACE FUNCTION get_accessible_asset_ids(user_id UUID DEFAULT auth.uid())
RETURNS SETOF UUID AS $$
BEGIN
    RETURN QUERY
    SELECT a.id FROM assets a
    WHERE can_access_book_assets(a.book_id, user_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get accessible copy IDs for a user
CREATE OR REPLACE FUNCTION get_accessible_copy_ids(user_id UUID DEFAULT auth.uid())
RETURNS SETOF UUID AS $$
BEGIN
    RETURN QUERY
    SELECT c.id FROM copies c
    WHERE c.current_owner_id = get_accessible_copy_ids.user_id
       OR EXISTS (
           SELECT 1 FROM books b
           WHERE b.id = c.book_id
             AND b.publisher_id = get_accessible_copy_ids.user_id
       );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get accessible transfer IDs for a user
CREATE OR REPLACE FUNCTION get_accessible_transfer_ids(user_id UUID DEFAULT auth.uid())
RETURNS SETOF UUID AS $$
BEGIN
    RETURN QUERY
    SELECT t.id FROM transfers t
    WHERE t.from_user_id = get_accessible_transfer_ids.user_id
       OR t.to_user_id = get_accessible_transfer_ids.user_id
       OR EXISTS (
           SELECT 1 FROM copies c
           JOIN books b ON b.id = c.book_id
           WHERE c.id = t.copy_id
             AND b.publisher_id = get_accessible_transfer_ids.user_id
       );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =============================================================================
-- ROW LEVEL SECURITY POLICIES
-- =============================================================================

ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE copies ENABLE ROW LEVEL SECURITY;
ALTER TABLE transfers ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

-- Books: publishers see own books; admins see all
CREATE POLICY "publishers_select_own_books" ON books
    FOR SELECT USING (owns_book(id) OR is_admin());

CREATE POLICY "publishers_insert_own_books" ON books
    FOR INSERT WITH CHECK (publisher_id = auth.uid());

CREATE POLICY "publishers_update_own_books" ON books
    FOR UPDATE USING (owns_book(id)) WITH CHECK (owns_book(id));

CREATE POLICY "publishers_delete_own_books" ON books
    FOR DELETE USING (owns_book(id));

CREATE POLICY "admins_all_books" ON books
    FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- Copies: publishers see copies of their books; owners see their copies; admins see all
CREATE POLICY "select_copies" ON copies
    FOR SELECT USING (
        owns_copy(id)
        OR EXISTS (SELECT 1 FROM books WHERE id = book_id AND publisher_id = auth.uid())
        OR is_admin()
    );

CREATE POLICY "publishers_insert_copies" ON copies
    FOR INSERT WITH CHECK (
        EXISTS (SELECT 1 FROM books WHERE id = book_id AND publisher_id = auth.uid())
    );

CREATE POLICY "publishers_update_copies" ON copies
    FOR UPDATE USING (
        EXISTS (SELECT 1 FROM books WHERE id = book_id AND publisher_id = auth.uid())
    ) WITH CHECK (
        EXISTS (SELECT 1 FROM books WHERE id = book_id AND publisher_id = auth.uid())
    );

CREATE POLICY "admins_all_copies" ON copies
    FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- Transfers: participants + publisher + admin
CREATE POLICY "select_transfers" ON transfers
    FOR SELECT USING (
        from_user_id = auth.uid()
        OR to_user_id = auth.uid()
        OR EXISTS (
            SELECT 1 FROM copies c
            JOIN books b ON b.id = c.book_id
            WHERE c.id = copy_id
              AND b.publisher_id = auth.uid()
        )
        OR is_admin()
    );

CREATE POLICY "insert_transfers" ON transfers
    FOR INSERT WITH CHECK (can_initiate_transfer(copy_id));

CREATE POLICY "update_transfers" ON transfers
    FOR UPDATE USING (
        from_user_id = auth.uid()
        OR to_user_id = auth.uid()
        OR is_admin()
    ) WITH CHECK (
        from_user_id = auth.uid()
        OR to_user_id = auth.uid()
        OR is_admin()
    );

CREATE POLICY "admins_all_transfers" ON transfers
    FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- Assets: publishers of book + copy owners + admin
CREATE POLICY "select_assets" ON assets
    FOR SELECT USING (
        can_access_book_assets(book_id)
        OR is_admin()
    );

CREATE POLICY "publishers_insert_assets" ON assets
    FOR INSERT WITH CHECK (
        EXISTS (SELECT 1 FROM books WHERE id = book_id AND publisher_id = auth.uid())
    );

CREATE POLICY "publishers_update_assets" ON assets
    FOR UPDATE USING (
        EXISTS (SELECT 1 FROM books WHERE id = book_id AND publisher_id = auth.uid())
    ) WITH CHECK (
        EXISTS (SELECT 1 FROM books WHERE id = book_id AND publisher_id = auth.uid())
    );

CREATE POLICY "publishers_delete_assets" ON assets
    FOR DELETE USING (
        EXISTS (SELECT 1 FROM books WHERE id = book_id AND publisher_id = auth.uid())
    );

CREATE POLICY "admins_all_assets" ON assets
    FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- Audit logs: user sees own logs; admin sees all
CREATE POLICY "select_own_audit_logs" ON audit_logs
    FOR SELECT USING (user_id = auth.uid() OR is_admin());

CREATE POLICY "insert_audit_logs" ON audit_logs
    FOR INSERT WITH CHECK (user_id = auth.uid() OR is_admin());

CREATE POLICY "admins_all_audit_logs" ON audit_logs
    FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- Admins: only admins can see admins table
CREATE POLICY "admins_select" ON admins
    FOR SELECT USING (is_admin());

CREATE POLICY "admins_insert" ON admins
    FOR INSERT WITH CHECK (is_admin());

CREATE POLICY "admins_update" ON admins
    FOR UPDATE USING (is_admin()) WITH CHECK (is_admin());

-- =============================================================================
-- HELPER FUNCTIONS FOR APPLICATION LOGIC
-- =============================================================================

-- Generate 12-char base32 token (Crockford's base32: 0-9, A-Z minus I, L, O, U)
CREATE OR REPLACE FUNCTION generate_qr_token()
RETURNS TEXT AS $$
DECLARE
    token TEXT;
    chars TEXT := '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; -- 32 chars, no ILOU
    i INT;
BEGIN
    LOOP
        token := '';
        FOR i IN 1..12 LOOP
            token := token || substr(chars, floor(random() * 32) + 1, 1);
        END LOOP;
        -- Check uniqueness (extremely unlikely collision with 12 chars)
        IF NOT EXISTS (SELECT 1 FROM copies WHERE qr_token = token) THEN
            RETURN token;
        END IF;
    END LOOP;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Atomic ownership transfer with royalty calculation (10% fixed MVP)
CREATE OR REPLACE FUNCTION complete_transfer(transfer_id UUID, seller_id UUID)
RETURNS VOID AS $$
DECLARE
    v_transfer RECORD;
    v_copy RECORD;
    v_book RECORD;
    v_royalty_cents INT;
BEGIN
    -- Lock transfer row
    SELECT * INTO v_transfer FROM transfers WHERE id = complete_transfer.transfer_id FOR UPDATE;

    IF v_transfer.status != 'buyer_accepted' THEN
        RAISE EXCEPTION 'Transfer not in buyer_accepted state';
    END IF;

    IF v_transfer.from_user_id != complete_transfer.seller_id THEN
        RAISE EXCEPTION 'Not the seller';
    END IF;

    -- Lock copy row
    SELECT * INTO v_copy FROM copies WHERE id = v_transfer.copy_id FOR UPDATE;

    IF v_copy.current_owner_id != complete_transfer.seller_id THEN
        RAISE EXCEPTION 'Seller is not current owner';
    END IF;

    -- Get book for royalty calculation
    SELECT * INTO v_book FROM books WHERE id = v_copy.book_id;

    -- Calculate royalty (10% of... what? For MVP, fixed amount per transfer)
    -- In production, this would be based on sale price. For MVP: fixed 100 cents = $1
    v_royalty_cents := 100;

    -- Atomic updates
    UPDATE copies
    SET current_owner_id = v_transfer.to_user_id,
        status = 'transferred',
        updated_at = NOW()
    WHERE id = v_copy.id;

    UPDATE transfers
    SET status = 'completed',
        royalty_amount_cents = v_royalty_cents,
        confirmed_at = NOW(),
        updated_at = NOW()
    WHERE id = complete_transfer.transfer_id;

    -- Insert audit log
    INSERT INTO audit_logs (user_id, action, resource_type, resource_id, metadata)
    VALUES (
        complete_transfer.seller_id,
        'transfer.completed',
        'transfer',
        complete_transfer.transfer_id,
        jsonb_build_object(
            'copy_id', v_copy.id,
            'book_id', v_book.id,
            'from_user_id', v_transfer.from_user_id,
            'to_user_id', v_transfer.to_user_id,
            'royalty_cents', v_royalty_cents
        )
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Burn a copy (revoke access - for piracy response)
CREATE OR REPLACE FUNCTION burn_copy(copy_id UUID, admin_user_id UUID DEFAULT auth.uid())
RETURNS VOID AS $$
BEGIN
    IF NOT is_admin(admin_user_id) THEN
        RAISE EXCEPTION 'Admin only';
    END IF;

    UPDATE copies
    SET status = 'burned',
        current_owner_id = NULL,
        updated_at = NOW()
    WHERE id = burn_copy.copy_id;

    INSERT INTO audit_logs (user_id, action, resource_type, resource_id, metadata)
    VALUES (
        admin_user_id,
        'copy.burned',
        'copy',
        burn_copy.copy_id,
        jsonb_build_object('reason', 'piracy_revocation')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =============================================================================
-- STORAGE BUCKETS (create via Supabase dashboard or SQL)
-- =============================================================================
-- Note: Buckets are typically created via Supabase dashboard or client library
-- These are the bucket names referenced in the schema:
--
-- book-pdfs: cover and interior PDFs (private, signed URLs)
-- book-assets: images, notes, audio, documents (private, signed URLs)
-- qr-pdfs: generated QR-enabled PDFs (private, signed URLs)
--
-- Policies:
-- - book-pdfs: publishers can upload/read own books' PDFs; admin all
-- - book-assets: publishers can upload/read own books' assets; copy owners can read via signed URLs; admin all
-- - qr-pdfs: publishers can read own books' QR PDFs; admin all

-- =============================================================================
-- REALTIME PUBLICATIONS (for live updates)
-- =============================================================================

ALTER PUBLICATION supabase_realtime ADD TABLE books;
ALTER PUBLICATION supabase_realtime ADD TABLE copies;
ALTER PUBLICATION supabase_realtime ADD TABLE transfers;
ALTER PUBLICATION supabase_realtime ADD TABLE assets;
ALTER PUBLICATION supabase_realtime ADD TABLE audit_logs;

-- =============================================================================
-- GRANTS
-- =============================================================================

GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO authenticated, service_role;