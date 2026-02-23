'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, TrendingUp, Clock, ArrowRight, CheckCircle2, AlertCircle, Users } from 'lucide-react';
import { StatCard, Skeleton, Button, Badge } from '@/components/ui';
import { MOCK_JOBS, MOCK_ACTION_ITEMS, MOCK_ANALYTICS, MOCK_USER } from '@/lib/mock-data';
import type { Job } from '@/types';

function FunnelChart({ stages }: { stages: { label: string; count: number; conversionRate?: number }[] }) {
    const max = stages[0]?.count || 1;
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {stages.map((s, i) => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', width: 80, flexShrink: 0, textAlign: 'right' }}>{s.label}</span>
                    <div style={{ flex: 1, height: 28, background: 'hsl(var(--secondary))', borderRadius: 'var(--radius)', overflow: 'hidden', position: 'relative' }}>
                        <div
                            style={{ height: '100%', background: `linear-gradient(90deg, hsl(221 83% ${53 - i * 5}%), hsl(262 83% ${58 - i * 5}%))`, width: `${(s.count / max) * 100}%`, borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', paddingLeft: 10, transition: 'width 0.8s ease' }}
                        >
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'white', whiteSpace: 'nowrap' }}>{s.count}</span>
                        </div>
                    </div>
                    {s.conversionRate && <span style={{ fontSize: '0.7rem', color: 'hsl(var(--muted-foreground))', width: 36, flexShrink: 0 }}>{s.conversionRate}%</span>}
                </div>
            ))}
        </div>
    );
}

function JobCard({ job }: { job: Job }) {
    const liveTotal = job.applicantCount;
    const pending = (job.stageBreakdown.ai_screened || 0);
    const statusColors: Record<string, string> = { live: 'success', draft: 'muted', paused: 'warning', filled: 'primary', archived: 'muted' };

    return (
        <Link href={`/jobs/${job.id}/candidates`} style={{ textDecoration: 'none' }}>
            <div className="card hover-card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexWrap: 'wrap' }}>
                        <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'hsl(var(--foreground))' }}>{job.title}</p>
                        <Badge label={job.status.charAt(0).toUpperCase() + job.status.slice(1)} variant={statusColors[job.status] as any} dot />
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))', marginTop: 2 }}>
                        {job.department} · {job.location} · {liveTotal} applicants · {pending} to review
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', flexShrink: 0 }}>
                    {(['applied', 'ai_screened', 'pre_screen', 'interview'] as const).map(stage => (
                        <div key={stage} style={{ textAlign: 'center' }}>
                            <p style={{ fontSize: '1rem', fontWeight: 700, color: 'hsl(var(--foreground))' }}>{job.stageBreakdown[stage]}</p>
                            <p style={{ fontSize: '0.65rem', color: 'hsl(var(--muted-foreground))', textTransform: 'capitalize' }}>{stage.replace('_', ' ')}</p>
                        </div>
                    ))}
                </div>
                <ArrowRight size={16} style={{ color: 'hsl(var(--muted-foreground))', flexShrink: 0 }} />
            </div>
        </Link>
    );
}

const ACTION_ICONS: Record<string, React.ReactNode> = {
    new_candidates: <Users size={14} />,
    pre_screen_complete: <CheckCircle2 size={14} />,
    feedback_missing: <AlertCircle size={14} />,
    offer_pending: <TrendingUp size={14} />,
};

export default function DashboardPage() {
    const [loading, setLoading] = useState(true);
    const now = new Date('2026-02-23T14:49:00+05:30');
    const hour = now.getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    useEffect(() => { const t = setTimeout(() => setLoading(false), 800); return () => clearTimeout(t); }, []);

    return (
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'hsl(var(--foreground))' }}>{greeting}, {MOCK_USER.name.split(' ')[0]} 👋</h1>
                    <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.875rem', marginTop: 2 }}>Mon, Feb 23, 2026 · {MOCK_USER.tenantName} workspace</p>
                </div>
                <Link href="/jobs/new"><Button icon={<Plus size={15} />}>New Job</Button></Link>
            </div>

            {/* Stats row */}
            {loading ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                    {[...Array(4)].map((_, i) => <Skeleton key={i} height={100} />)}
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                    <StatCard label="Open Roles" value={18} />
                    <StatCard label="Pending Reviews" value={47} />
                    <StatCard label="Pre-Screens In Flight" value={12} />
                    <StatCard label="Interviews This Week" value={9} />
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem' }}>
                {/* Active Jobs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ fontWeight: 600, fontSize: '1rem', color: 'hsl(var(--foreground))' }}>Active Jobs</h2>
                        <Link href="/jobs" style={{ fontSize: '0.8125rem', color: 'hsl(var(--primary))', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>View all <ArrowRight size={13} /></Link>
                    </div>
                    {loading ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {[...Array(3)].map((_, i) => <Skeleton key={i} height={72} />)}
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {MOCK_JOBS.map(j => <JobCard key={j.id} job={j} />)}
                        </div>
                    )}
                </div>

                {/* Right column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {/* Action Items */}
                    <div className="card" style={{ overflow: 'hidden' }}>
                        <div style={{ padding: '0.875rem 1rem', borderBottom: '1px solid hsl(var(--border))' }}>
                            <h3 style={{ fontWeight: 600, fontSize: '0.875rem', color: 'hsl(var(--foreground))' }}>Action Items</h3>
                        </div>
                        {loading ? (
                            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                                {[...Array(3)].map((_, i) => <Skeleton key={i} height={40} />)}
                            </div>
                        ) : (
                            <div>
                                {MOCK_ACTION_ITEMS.map(item => (
                                    <Link key={item.id} href={item.link} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.75rem 1rem', borderBottom: '1px solid hsl(var(--border) / 0.5)', textDecoration: 'none', transition: 'background 0.15s ease' }}
                                        onMouseEnter={e => (e.currentTarget.style.background = 'hsl(var(--secondary) / 0.5)')}
                                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                                    >
                                        <div style={{ marginTop: 2, color: 'hsl(var(--primary))', flexShrink: 0 }}>{ACTION_ICONS[item.type]}</div>
                                        <p style={{ fontSize: '0.8rem', color: 'hsl(var(--foreground))', lineHeight: 1.4 }}>{item.text}</p>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Pipeline Funnel */}
                    <div className="card" style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <TrendingUp size={15} style={{ color: 'hsl(var(--primary))' }} />
                            <h3 style={{ fontWeight: 600, fontSize: '0.875rem', color: 'hsl(var(--foreground))' }}>Pipeline Funnel</h3>
                        </div>
                        {loading ? <Skeleton height={160} /> : <FunnelChart stages={MOCK_ANALYTICS.funnel} />}
                    </div>
                </div>
            </div>
        </div>
    );
}
