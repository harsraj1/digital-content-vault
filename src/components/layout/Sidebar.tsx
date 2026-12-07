'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  BookOpen,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  user?: {
    email: string;
    role: string;
  } | null;
  onSignOut?: () => void;
}

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Publications', href: '/dashboard/publications', icon: BookOpen },
];

export function Sidebar({ user, onSignOut }: SidebarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = user?.role === 'admin'
    ? [...navigation, { name: 'Admin', href: '/admin', icon: Settings }]
    : navigation;

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-canvas border border-border rounded-input shadow-panel"
        onClick={() => setMobileMenuOpen(true)}
        aria-label="Open menu"
        aria-expanded={mobileMenuOpen}
      >
        <Menu className="w-6 h-6 text-ink" />
      </button>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-canvas border-r border-border',
          'transform transition-transform duration-200 ease-in-out',
          'md:translate-x-0',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Main navigation"
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 p-6 border-b border-border">
            <span className="text-3xl" aria-hidden="true">📖</span>
            <span className="font-serif text-wordmark text-ink">Digital Content Vault</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-input text-body-small font-medium transition-colors',
                    isActive
                      ? 'bg-action text-white'
                      : 'text-muted-ink hover:bg-surface-warm hover:text-ink'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-border">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-action/10 flex items-center justify-center">
                    <span className="text-action font-medium text-body">
                      {user.email.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-body-small font-medium text-ink truncate">
                      {user.email}
                    </p>
                    <p className="text-label text-muted-ink capitalize">
                      {user.role}
                    </p>
                  </div>
                </div>
                <Link
                  href="/settings"
                  className="btn-tertiary w-full justify-center text-body-small"
                >
                  <Settings className="w-4 h-4 mr-2" aria-hidden="true" />
                  Settings
                </Link>
                <button
                  onClick={onSignOut}
                  className="btn-destructive w-full justify-center text-body-small"
                >
                  <LogOut className="w-4 h-4 mr-2" aria-hidden="true" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link href="/auth/signin" className="btn-secondary w-full justify-center">
                  Sign In
                </Link>
                <Link href="/auth/signup" className="btn-primary w-full justify-center">
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile close button */}
        <button
          className="md:hidden absolute top-4 right-4 p-2 text-muted-ink hover:text-ink"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close menu"
        >
          <X className="w-6 h-6" />
        </button>
      </aside>
    </>
  );
}

export default Sidebar;