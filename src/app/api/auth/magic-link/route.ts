import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { email, redirectTo } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return [];
          },
          setAll() {
            // No-op for API route
          },
        },
      }
    );

    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
      },
    });

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    // Send email via Resend as backup/alternative
    try {
      await resend.emails.send({
        from: process.env.EMAIL_FROM || 'noreply@digitalcontentvault.com',
        to: email,
        subject: 'Sign in to Digital Content Vault',
        html: `
          <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #1A1A1A;">Sign in to Digital Content Vault</h1>
            <p>Click the button below to sign in:</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/auth/callback"
               style="display: inline-block; background: #F06B54; color: white; padding: 12px 24px; border-radius: 9999px; text-decoration: none; font-weight: 500;">
              Sign In
            </a>
            <p style="color: #6B6B6B; font-size: 14px; margin-top: 20px;">
              This link expires in 1 hour. If you didn't request this, you can ignore this email.
            </p>
          </div>
        `,
      });
    } catch (emailError) {
      console.error('Failed to send email via Resend:', emailError);
      // Don't fail the request if email fails - Supabase handles the auth
    }

    return NextResponse.json({ message: 'Magic link sent' });
  } catch (error) {
    console.error('Magic link error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}