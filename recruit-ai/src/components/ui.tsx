'use client';

import { type ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    icon?: React.ReactNode;
    fullWidth?: boolean;
}

const STYLES: Record<Variant, string> = {
    primary: 'background: linear-gradient(135deg, hsl(221 83% 53%), hsl(221 83% 48%)); color: white; border: 1px solid transparent;',
    secondary: 'background: hsl(var(--secondary)); color: hsl(var(--foreground)); border: 1px solid hsl(var(--border));',
    ghost: 'background: transparent; color: hsl(var(--muted-foreground)); border: 1px solid transparent;',
    danger: 'background: hsl(var(--danger-light)); color: hsl(var(--danger-text)); border: 1px solid hsl(var(--danger) / 0.3);',
    success: 'background: hsl(var(--success-light)); color: hsl(var(--success-text)); border: 1px solid hsl(var(--success) / 0.3);',
};

const SIZE_STYLES: Record<Size, string> = {
    sm: 'height: 30px; padding: 0 0.75rem; font-size: 0.8rem; gap: 0.375rem;',
    md: 'height: 36px; padding: 0 1rem; font-size: 0.875rem; gap: 0.5rem;',
    lg: 'height: 44px; padding: 0 1.25rem; font-size: 0.9375rem; gap: 0.625rem;',
};

export function Button({ variant = 'primary', size = 'md', loading, icon, fullWidth, children, disabled, style, ...props }: ButtonProps) {
    return (
        <button
            {...props}
            disabled={disabled || loading}
            style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 'var(--radius)', fontWeight: 500, cursor: disabled || loading ? 'not-allowed' : 'pointer',
                opacity: disabled || loading ? 0.6 : 1,
                transition: 'opacity 0.15s ease, transform 0.1s ease, box-shadow 0.15s ease',
                whiteSpace: 'nowrap', textDecoration: 'none', width: fullWidth ? '100%' : 'auto',
                ...(Object.fromEntries(
                    (STYLES[variant] + SIZE_STYLES[size]).split(';').filter(Boolean).map(r => {
                        const [k, ...v] = r.trim().split(':');
                        return [k.trim().replace(/-./g, c => c[1].toUpperCase()), v.join(':').trim()];
                    })
                )),
                ...style,
            }}
            onMouseEnter={e => { if (!disabled && !loading) (e.currentTarget as HTMLButtonElement).style.opacity = '0.85'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
        >
            {loading ? <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> : icon}
            {children}
        </button>
    );
}

// ─── Badge ──────────────────────────────────────────────────────────────────

type BadgeVariant = 'success' | 'warning' | 'danger' | 'primary' | 'muted';
export function Badge({ label, variant = 'muted', dot }: { label: string; variant?: BadgeVariant; dot?: boolean }) {
    return (
        <span className={`badge-${variant}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', borderRadius: 99, fontSize: '0.75rem', fontWeight: 500 }}>
            {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', flexShrink: 0 }} />}
            {label}
        </span>
    );
}

// ─── SkillTag ────────────────────────────────────────────────────────────────

export function SkillTag({ label, matched }: { label: string; matched?: boolean }) {
    return (
        <span style={{
            padding: '2px 8px', borderRadius: 99, fontSize: '0.72rem', fontWeight: 500,
            background: matched ? 'hsl(var(--primary) / 0.12)' : 'hsl(var(--secondary))',
            color: matched ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
            border: `1px solid ${matched ? 'hsl(var(--primary) / 0.3)' : 'hsl(var(--border))'}`,
        }}>
            {label}
        </span>
    );
}

// ─── Avatar ──────────────────────────────────────────────────────────────────

export function Avatar({ name, size = 32, src }: { name: string; size?: number; src?: string }) {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    if (src) return <img src={src} alt={name} style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />;
    return (
        <div style={{ width: size, height: size, borderRadius: '50%', background: 'linear-gradient(135deg, hsl(221 83% 53%), hsl(262 83% 58%))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, color: 'white', fontSize: size * 0.35, flexShrink: 0 }}>
            {initials}
        </div>
    );
}

// ─── ScoreDial ────────────────────────────────────────────────────────────────

export function ScoreDial({ score, size = 72 }: { score: number; size?: number }) {
    const R = (size - 8) / 2;
    const circ = 2 * Math.PI * R;
    const fill = (score / 100) * circ;
    const color = score >= 80 ? 'hsl(var(--success-text))' : score >= 60 ? 'hsl(var(--warning-text))' : 'hsl(var(--danger-text))';
    return (
        <div style={{ position: 'relative', width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                <circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="hsl(var(--border))" strokeWidth={5} />
                <circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={color} strokeWidth={5} strokeDasharray={circ} strokeDashoffset={circ - fill} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
            </svg>
            <div style={{ position: 'absolute', textAlign: 'center' }}>
                <span style={{ fontSize: size * 0.22, fontWeight: 700, color }}>{score}</span>
                <span style={{ fontSize: size * 0.12, color: 'hsl(var(--muted-foreground))', display: 'block', marginTop: -2 }}>%</span>
            </div>
        </div>
    );
}

// ─── Skeleton ────────────────────────────────────────────────────────────────

export function Skeleton({ width, height, style }: { width?: string | number; height?: string | number; style?: React.CSSProperties }) {
    return <div className="skeleton" style={{ width: width ?? '100%', height: height ?? 16, ...style }} />;
}

export function SkeletonCard() {
    return (
        <div className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Skeleton height={12} width="70%" />
            <Skeleton height={32} />
            <Skeleton height={10} width="40%" />
        </div>
    );
}

// ─── EmptyState ──────────────────────────────────────────────────────────────

export function EmptyState({ icon, title, description, action }: { icon: React.ReactNode; title: string; description?: string; action?: React.ReactNode }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'hsl(var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'hsl(var(--muted-foreground))' }}>
                {icon}
            </div>
            <p style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'hsl(var(--foreground))' }}>{title}</p>
            {description && <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--muted-foreground))', maxWidth: 320 }}>{description}</p>}
            {action && <div style={{ marginTop: 4 }}>{action}</div>}
        </div>
    );
}

// ─── ProgressBar ─────────────────────────────────────────────────────────────

export function ProgressBar({ value, max = 100, label }: { value: number; max?: number; label?: string }) {
    const pct = Math.min(100, Math.round((value / max) * 100));
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="progress-bar" style={{ flex: 1 }}>
                <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            {label && <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--foreground))', width: 32, flexShrink: 0 }}>{pct}%</span>}
        </div>
    );
}

// ─── StatCard ────────────────────────────────────────────────────────────────

export function StatCard({ label, value, delta, deltaLabel, positive }: { label: string; value: string | number; delta?: number | string; deltaLabel?: string; positive?: boolean }) {
    const isPositive = typeof positive !== 'undefined' ? positive : typeof delta === 'number' ? delta < 0 : true;
    return (
        <div className="card hover-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{label}</p>
            <p style={{ fontSize: '1.75rem', fontWeight: 700, color: 'hsl(var(--foreground))' }}>{value}</p>
            {(delta !== undefined || deltaLabel) && (
                <p style={{ fontSize: '0.75rem', color: isPositive ? 'hsl(var(--success-text))' : 'hsl(var(--danger-text))' }}>
                    {delta !== undefined && `${isPositive ? '↓' : '↑'} `}{typeof delta === 'number' ? Math.abs(delta) : delta}
                    {deltaLabel && <span style={{ color: 'hsl(var(--muted-foreground))' }}> {deltaLabel}</span>}
                </p>
            )}
        </div>
    );
}

// ─── Toast (simple) ──────────────────────────────────────────────────────────

export function Toast({ message, type = 'info', onClose }: { message: string; type?: 'success' | 'error' | 'info'; onClose?: () => void }) {
    const bg = type === 'success' ? 'hsl(var(--success-light))' : type === 'error' ? 'hsl(var(--danger-light))' : 'hsl(var(--secondary))';
    const color = type === 'success' ? 'hsl(var(--success-text))' : type === 'error' ? 'hsl(var(--danger-text))' : 'hsl(var(--foreground))';
    return (
        <div style={{ position: 'fixed', bottom: 24, right: 24, background: bg, color, border: `1px solid ${color}30`, borderRadius: 'var(--radius)', padding: '0.75rem 1rem', fontSize: '0.875rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.75rem', zIndex: 9999, boxShadow: '0 8px 24px rgba(0,0,0,0.3)', animation: 'fadeInUp 0.3s ease' }}>
            {message}
            {onClose && <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.7, paddingLeft: 8 }}><X size={14} /></button>}
        </div>
    );
}
