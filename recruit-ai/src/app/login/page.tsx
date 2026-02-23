'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye, EyeOff, Zap } from 'lucide-react';
import { Button } from '@/components/ui';

export default function LoginPage() {
    const [email, setEmail] = useState('priya@finflow.io');
    const [password, setPassword] = useState('password123');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        await new Promise(r => setTimeout(r, 1000));
        setLoading(false);
        window.location.href = '/dashboard';
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'hsl(var(--background))', padding: '1.5rem' }}>
            {/* Background glow */}
            <div style={{ position: 'fixed', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, background: 'radial-gradient(circle, hsl(221 83% 53% / 0.15) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

            <div style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, hsl(221 83% 53%), hsl(262 83% 58%))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', boxShadow: '0 0 24px hsl(221 83% 53% / 0.4)' }}>
                        <Zap size={24} color="white" />
                    </div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'hsl(var(--foreground))' }}>Welcome back</h1>
                    <p style={{ color: 'hsl(var(--muted-foreground))', marginTop: '0.375rem', fontSize: '0.9rem' }}>Log in to your Recruit-AI workspace</p>
                </div>

                <div className="card" style={{ padding: '2rem' }}>
                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, marginBottom: '0.375rem', color: 'hsl(var(--foreground))' }}>Email address</label>
                            <input className="input-base" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" required />
                        </div>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                                <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--foreground))' }}>Password</label>
                                <a href="#" style={{ fontSize: '0.75rem', color: 'hsl(var(--primary))' }}>Forgot password?</a>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <input className="input-base" type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required style={{ paddingRight: 40 }} />
                                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'hsl(var(--muted-foreground))' }}>
                                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        {error && <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--danger-text))', background: 'hsl(var(--danger-light))', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--danger) / 0.3)' }}>{error}</p>}

                        <Button type="submit" loading={loading} fullWidth size="lg" style={{ marginTop: '0.25rem' }}>
                            Log In <ArrowRight size={16} />
                        </Button>
                    </form>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1.25rem 0' }}>
                        <div style={{ flex: 1, height: 1, background: 'hsl(var(--border))' }} />
                        <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>OR</span>
                        <div style={{ flex: 1, height: 1, background: 'hsl(var(--border))' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                        <Button variant="secondary" fullWidth onClick={() => { }}>
                            <svg width="16" height="16" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                            Continue with Google
                        </Button>
                        <Button variant="secondary" fullWidth onClick={() => { }}>
                            Continue with SSO
                        </Button>
                    </div>
                </div>

                <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.8125rem', color: 'hsl(var(--muted-foreground))' }}>
                    Don&apos;t have an account?{' '}
                    <Link href="/onboarding" style={{ color: 'hsl(var(--primary))' }}>Start free trial</Link>
                </p>

                <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.72rem', color: 'hsl(var(--muted-foreground))' }}>
                    Privacy Policy · Terms of Service
                </p>
            </div>
        </div>
    );
}
