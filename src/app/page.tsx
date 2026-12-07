import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          {/* Brand Mark & Wordmark */}
          <div className="mb-8">
            <span className="inline-block text-6xl mb-4" aria-hidden="true">📖</span>
            <h1 className="font-serif text-display-xl text-ink mb-4">
              Digital Content Vault
            </h1>
            <p className="text-body text-muted-ink max-w-2xl mx-auto mb-10">
              Transform physical publications into discoverable digital experiences.
              QR-enabled. Ownership-verified. Publisher-owned.
            </p>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/auth/signup/"
              className="btn-primary btn-lg w-full sm:w-auto"
            >
              Start Publishing Free
            </Link>
            <Link
              href="/demo/"
              className="btn-secondary btn-lg w-full sm:w-auto"
            >
              See How It Works
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-muted-ink text-body-small">
            <span className="flex items-center gap-1.5">
              <span className="text-success" aria-hidden="true">✓</span>
              $0/mo free tier
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-success" aria-hidden="true">✓</span>
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-success" aria-hidden="true">✓</span>
              Deploy in minutes
            </span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-16">
            <h2 className="font-serif text-display-lg text-ink mb-4">
              Built for Publishers & Readers
            </h2>
            <p className="text-body text-muted-ink max-w-2xl mx-auto">
              A complete workflow from PDF upload to reader access — all on free tiers.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1: Publisher Workflow */}
            <article className="card-warm p-6">
              <div className="w-12 h-12 bg-action/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-action" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="font-serif text-display-md text-ink mb-2">Upload & Configure</h3>
              <p className="text-body text-muted-ink mb-4">
                Upload cover & interior PDFs. Configure QR positions visually. Validate files instantly.
              </p>
              <ul className="space-y-2 text-body-small text-muted-ink">
                <li className="flex items-center gap-2"><span className="text-success" aria-hidden="true">✓</span>Presigned upload URLs</li>
                <li className="flex items-center gap-2"><span className="text-success" aria-hidden="true">✓</span>PDF validation & metadata</li>
                <li className="flex items-center gap-2"><span className="text-success" aria-hidden="true">✓</span>Visual QR placement preview</li>
              </ul>
            </article>

            {/* Feature 2: QR Generation */}
            <article className="card-warm p-6">
              <div className="w-12 h-12 bg-action/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-action" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2M15 7a2 2 0 012 2m0 10a2 2 0 01-2 2h-2m-2-2h4" />
                </svg>
              </div>
              <h3 className="font-serif text-display-md text-ink mb-2">Generate Unique QRs</h3>
              <p className="text-body text-muted-ink mb-4">
                Generate 12-char base32 tokens. Level H error correction. Print-ready PDFs with injected QRs.
              </p>
              <ul className="space-y-2 text-body-small text-muted-ink">
                <li className="flex items-center gap-2"><span className="text-success" aria-hidden="true">✓</span>12-char base32 tokens</li>
                <li className="flex items-center gap-2"><span className="text-success" aria-hidden="true">✓</span>Level H error correction</li>
                <li className="flex items-center gap-2"><span className="text-success" aria-hidden="true">✓</span>Bulk ZIP generation</li>
              </ul>
            </article>

            {/* Feature 3: Reader Vault */}
            <article className="card-warm p-6">
              <div className="w-12 h-12 bg-action/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-action" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-serif text-display-md text-ink mb-2">Reader Vault</h3>
              <p className="text-body text-muted-ink mb-4">
                Scan QR → magic link auth → ownership verified → digital vault unlocks instantly.
              </p>
              <ul className="space-y-2 text-body-small text-muted-ink">
                <li className="flex items-center gap-2"><span className="text-success" aria-hidden="true">✓</span>Magic link authentication</li>
                <li className="flex items-center gap-2"><span className="text-success" aria-hidden="true">✓</span>Ownership verification (RLS)</li>
                <li className="flex items-center gap-2"><span className="text-success" aria-hidden="true">✓</span>7-day signed URLs + SW refresh</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Tech Stack / Free Tier */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-16">
            <h2 className="font-serif text-display-lg text-ink mb-4">
              $0/mo — All Free Tiers
            </h2>
            <p className="text-body text-muted-ink max-w-2xl mx-auto">
              No credit card. No trial. Deploy on free tiers and scale when you grow.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card-warm p-6 text-center">
              <div className="text-4xl font-bold text-action mb-1">Vercel</div>
              <div className="text-body text-muted-ink">Hobby: 100 GB bandwidth, 100 GB-hrs serverless</div>
            </div>
            <div className="card-warm p-6 text-center">
              <div className="text-4xl font-bold text-action mb-1">Supabase</div>
              <div className="text-body text-muted-ink">Free: 500 MB DB, 1 GB storage, 50k MAU</div>
            </div>
            <div className="card-warm p-6 text-center">
              <div className="text-4xl font-bold text-action mb-1">Railway</div>
              <div className="text-body text-muted-ink">Hobby: $5 credit/mo (~500 hrs) + Redis</div>
            </div>
            <div className="card-warm p-6 text-center">
              <div className="text-4xl font-bold text-action mb-1">Cloudflare R2</div>
              <div className="text-body text-muted-ink">Free: 10 GB storage, 1M Class A ops</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-ink">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-display-lg text-white mb-4">
            Ready to connect your publications?
          </h2>
          <p className="text-body text-muted-ink mb-8 max-w-xl mx-auto">
            Join the waitlist for early access. First 50 publishers get dedicated onboarding.
          </p>
          <Link href="/auth/signup" className="btn-primary btn-lg inline-flex">
            Get Early Access
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <span className="font-serif text-wordmark text-ink">Digital Content Vault</span>
              <p className="mt-2 text-body-small text-muted-ink">
                QR-enabled digital publishing platform.
              </p>
            </div>
            <nav>
              <h4 className="font-medium text-ink mb-4">Product</h4>
              <ul className="space-y-2 text-body-small text-muted-ink">
                <li><Link href="/features" className="hover:text-action transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-action transition-colors">Pricing</Link></li>
                <li><Link href="/docs" className="hover:text-action transition-colors">Documentation</Link></li>
                <li><Link href="/changelog" className="hover:text-action transition-colors">Changelog</Link></li>
              </ul>
            </nav>
            <nav>
              <h4 className="font-medium text-ink mb-4">Company</h4>
              <ul className="space-y-2 text-body-small text-muted-ink">
                <li><Link href="/about" className="hover:text-action transition-colors">About</Link></li>
                <li><Link href="/blog" className="hover:text-action transition-colors">Blog</Link></li>
                <li><Link href="/careers" className="hover:text-action transition-colors">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-action transition-colors">Contact</Link></li>
              </ul>
            </nav>
            <nav>
              <h4 className="font-medium text-ink mb-4">Legal</h4>
              <ul className="space-y-2 text-body-small text-muted-ink">
                <li><Link href="/privacy" className="hover:text-action transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-action transition-colors">Terms</Link></li>
                <li><Link href="/security" className="hover:text-action transition-colors">Security</Link></li>
                <li><Link href="/cookies" className="hover:text-action transition-colors">Cookies</Link></li>
              </ul>
            </nav>
          </div>
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-body-small text-muted-ink">
            <p>&copy; {new Date().getFullYear()} Digital Content Vault. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-action transition-colors" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /></svg>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-action transition-colors" aria-label="GitHub">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.142 3.296-1.23 3.296-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-action transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}