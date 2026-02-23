'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
    LayoutDashboard, Briefcase, Users, MessageSquare, CalendarCheck,
    BarChart3, Settings, ChevronLeft, Bell, Search, X, User, LogOut
} from 'lucide-react';
import { MOCK_USER, MOCK_NOTIFICATIONS } from '@/lib/mock-data';

const NAV_ITEMS = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Jobs', href: '/jobs', icon: Briefcase },
    { label: 'Candidates', href: '/candidates', icon: Users },
    { label: 'Pre-Screens', href: '/pre-screens', icon: MessageSquare },
    { label: 'Interviews', href: '/interview-kits', icon: CalendarCheck },
    { label: 'Analytics', href: '/analytics', icon: BarChart3 },
    { label: 'Settings', href: '/settings', icon: Settings },
];

function Avatar({ name, size = 32 }: { name: string; size?: number }) {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    return (
        <div
            style={{ width: size, height: size, borderRadius: '50%', fontSize: size * 0.35 }}
            className="flex items-center justify-center font-semibold text-white flex-shrink-0"
            style={{ width: size, height: size, background: 'linear-gradient(135deg, hsl(221 83% 53%), hsl(262 83% 58%))', borderRadius: '50%', fontSize: size * 0.35, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, color: 'white', flexShrink: 0 }}
        >
            {initials}
        </div>
    );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [search, setSearch] = useState('');
    const unread = MOCK_NOTIFICATIONS.filter(n => !n.read).length;

    return (
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            {/* Sidebar */}
            <aside
                className="sidebar"
                style={{ width: collapsed ? 64 : 220, transition: 'width 0.25s ease', display: 'flex', flexDirection: 'column', flexShrink: 0, overflow: 'hidden' }}
            >
                {/* Logo */}
                <div style={{ padding: '1.25rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid hsl(var(--border))' }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, hsl(221 83% 53%), hsl(262 83% 58%))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <span style={{ color: 'white', fontWeight: 800, fontSize: 14 }}>R</span>
                    </div>
                    {!collapsed && <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'hsl(var(--foreground))' }}>Recruit<span className="gradient-text">AI</span></span>}
                </div>

                {/* Nav */}
                <nav style={{ flex: 1, padding: '0.75rem 0.5rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
                        const active = pathname === href || pathname.startsWith(href + '/');
                        return (
                            <Link key={href} href={href} className={`nav-item ${active ? 'active' : ''}`} title={collapsed ? label : undefined} style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}>
                                <Icon size={18} />
                                {!collapsed && <span>{label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* User */}
                <div style={{ padding: '0.75rem', borderTop: '1px solid hsl(var(--border))' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.5rem', borderRadius: 'var(--radius)' }}>
                        <Avatar name={MOCK_USER.name} size={32} />
                        {!collapsed && (
                            <div style={{ minWidth: 0 }}>
                                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'hsl(var(--foreground))', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{MOCK_USER.name}</p>
                                <p style={{ fontSize: '0.7rem', color: 'hsl(var(--muted-foreground))', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Head of TA</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Collapse toggle */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    style={{ position: 'absolute', top: '50%', right: -12, transform: 'translateY(-50%)', width: 24, height: 24, borderRadius: '50%', background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'hsl(var(--muted-foreground))', zIndex: 10 }}
                    style={{ position: 'absolute', top: '50%', right: -12, transform: 'translateY(-50%)', width: 24, height: 24, borderRadius: '50%', background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.15s ease', zIndex: 10 }}
                >
                    <ChevronLeft size={12} style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease', color: 'hsl(var(--muted-foreground))' }} />
                </button>
            </aside>

            {/* Main */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                {/* Topbar */}
                <header className="topbar" style={{ height: 56, display: 'flex', alignItems: 'center', padding: '0 1.5rem', gap: '1rem', flexShrink: 0, position: 'sticky', top: 0, zIndex: 20 }}>
                    {/* Search */}
                    <div style={{ flex: 1, maxWidth: 420, position: 'relative' }}>
                        <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--muted-foreground))' }} />
                        <input
                            className="input-base"
                            placeholder="Search candidates, jobs, pre-screens..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            style={{ paddingLeft: 32, height: 36 }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto' }}>
                        {/* Notifications */}
                        <div style={{ position: 'relative' }}>
                            <button
                                onClick={() => setNotifOpen(!notifOpen)}
                                style={{ width: 36, height: 36, borderRadius: 'var(--radius)', background: 'transparent', border: '1px solid hsl(var(--border))', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'hsl(var(--muted-foreground))', position: 'relative' }}
                            >
                                <Bell size={16} />
                                {unread > 0 && (
                                    <span style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, borderRadius: '50%', background: 'hsl(var(--primary))', border: '2px solid hsl(var(--topbar-bg))' }} />
                                )}
                            </button>
                            {notifOpen && (
                                <div className="card" style={{ position: 'absolute', right: 0, top: 44, width: 320, zIndex: 100, overflow: 'hidden' }}>
                                    <div style={{ padding: '0.875rem 1rem', borderBottom: '1px solid hsl(var(--border))', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>Notifications</span>
                                        <button onClick={() => setNotifOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'hsl(var(--muted-foreground))' }}><X size={14} /></button>
                                    </div>
                                    {MOCK_NOTIFICATIONS.map(n => (
                                        <Link key={n.id} href={n.link || '#'} onClick={() => setNotifOpen(false)} style={{ display: 'block', padding: '0.75rem 1rem', borderBottom: '1px solid hsl(var(--border) / 0.5)', textDecoration: 'none', background: n.read ? 'transparent' : 'hsl(var(--primary) / 0.05)' }}>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'hsl(var(--foreground))' }}>{n.title}</p>
                                            <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', marginTop: 2 }}>{n.body}</p>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Avatar */}
                        <Avatar name={MOCK_USER.name} size={32} />
                    </div>
                </header>

                {/* Page content */}
                <main style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
                    {children}
                </main>
            </div>
        </div>
    );
}
