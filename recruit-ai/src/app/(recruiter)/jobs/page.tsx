'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Search, Filter, ArrowRight } from 'lucide-react';
import { Button, Badge, Skeleton, EmptyState } from '@/components/ui';
import { MOCK_JOBS } from '@/lib/mock-data';
import type { Job, JobStatus } from '@/types';

const STATUS_COLORS: Record<JobStatus, any> = { live: 'success', draft: 'muted', paused: 'warning', filled: 'primary', archived: 'muted' };

function JobRow({ job }: { job: Job }) {
    const total = Object.values(job.stageBreakdown).reduce((a, b) => a + b, 0);
    const progress = Math.round(((job.stageBreakdown.interview + job.stageBreakdown.offer + job.stageBreakdown.hired) / Math.max(total, 1)) * 100);
    const daysAgo = Math.floor((Date.now() - new Date(job.postedAt).getTime()) / 86400000);

    return (
        <Link href={`/jobs/${job.id}/candidates`} style={{ textDecoration: 'none' }}>
            <div className="card hover-card" style={{ padding: '1.125rem 1.25rem', display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', cursor: 'pointer' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexWrap: 'wrap' }}>
                        <h3 style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'hsl(var(--foreground))' }}>{job.title}</h3>
                        <Badge label={job.status.charAt(0).toUpperCase() + job.status.slice(1)} variant={STATUS_COLORS[job.status]} dot />
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>
                        {job.department} · {job.location} · {job.remoteType} · Posted {daysAgo}d ago
                    </p>
                    {job.competencies && (
                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 2 }}>
                            {job.competencies.requiredSkills.slice(0, 4).map(s => (
                                <span key={s} style={{ fontSize: '0.7rem', padding: '1px 6px', borderRadius: 99, background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))', border: '1px solid hsl(var(--border))' }}>{s}</span>
                            ))}
                            {job.competencies.requiredSkills.length > 4 && <span style={{ fontSize: '0.7rem', color: 'hsl(var(--muted-foreground))' }}>+{job.competencies.requiredSkills.length - 4} more</span>}
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    {/* Stage counts */}
                    <div style={{ display: 'flex', gap: '1.25rem' }}>
                        {([['Applied', 'applied'], ['Screened', 'ai_screened'], ['Pre-Screen', 'pre_screen'], ['Interview', 'interview']] as const).map(([label, key]) => (
                            <div key={key} style={{ textAlign: 'center' }}>
                                <p style={{ fontWeight: 700, fontSize: '1.1rem', color: 'hsl(var(--foreground))' }}>{job.stageBreakdown[key]}</p>
                                <p style={{ fontSize: '0.65rem', color: 'hsl(var(--muted-foreground))' }}>{label}</p>
                            </div>
                        ))}
                    </div>
                    <ArrowRight size={16} style={{ color: 'hsl(var(--muted-foreground))' }} />
                </div>
            </div>
        </Link>
    );
}

export default function JobsPage() {
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<JobStatus | 'all'>('all');

    useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);

    const filtered = MOCK_JOBS.filter(j => {
        const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.department.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === 'all' || j.status === statusFilter;
        return matchSearch && matchStatus;
    });

    return (
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.375rem', fontWeight: 700 }}>Jobs</h1>
                    <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--muted-foreground))', marginTop: 2 }}>{MOCK_JOBS.filter(j => j.status === 'live').length} active roles</p>
                </div>
                <Link href="/jobs/new"><Button icon={<Plus size={15} />}>New Job</Button></Link>
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
                    <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--muted-foreground))' }} />
                    <input className="input-base" placeholder="Search jobs…" value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 32, height: 36 }} />
                </div>
                {(['all', 'live', 'draft', 'paused', 'filled'] as const).map(s => (
                    <button key={s} onClick={() => setStatusFilter(s)} style={{ height: 36, padding: '0 0.875rem', borderRadius: 'var(--radius)', fontSize: '0.8125rem', fontWeight: 500, cursor: 'pointer', border: '1px solid', borderColor: statusFilter === s ? 'hsl(var(--primary))' : 'hsl(var(--border))', background: statusFilter === s ? 'hsl(var(--primary) / 0.12)' : 'hsl(var(--secondary))', color: statusFilter === s ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }}>
                        {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
                    </button>
                ))}
            </div>

            {/* List */}
            {loading ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[...Array(4)].map((_, i) => <Skeleton key={i} height={108} />)}
                </div>
            ) : filtered.length === 0 ? (
                <div className="card">
                    <EmptyState icon={<Filter size={20} />} title="No jobs match this filter" description="Try a different search or filter." action={<Button variant="secondary" size="sm" onClick={() => { setSearch(''); setStatusFilter('all'); }}>Clear filters</Button>} />
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {filtered.map(j => <JobRow key={j.id} job={j} />)}
                </div>
            )}
        </div>
    );
}
