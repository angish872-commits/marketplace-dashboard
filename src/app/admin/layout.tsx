'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';
import {
    LayoutDashboard, Store, Users, CalendarCheck, Settings,
    LogOut, Loader2, Search, User, Shield, BarChart3, Menu, X
} from 'lucide-react';
import Link from 'next/link';

const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, href: '/admin/dashboard' },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isLoading, signOut } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        if (isLoading) return;

        if (!user) {
            router.push('/auth/login');
            return;
        }

        // Only admins can access admin portal
        if (user.role !== 'admin') {
            if (user.role === 'business') {
                router.push('/business/dashboard');
            } else {
                router.push('/customer/dashboard');
            }
            return;
        }

        setIsChecking(false);
    }, [user, isLoading, router]);

    if (isLoading || isChecking) {
        return (
            <div style={{
                minHeight: '100vh',
                background: '#020617',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <Loader2
                    size={32}
                    style={{ color: '#ef4444', animation: 'spin 1s linear infinite' }}
                />
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#020617' }}>
            {/* Admin Sidebar */}
            <aside style={{
                width: sidebarOpen ? '260px' : '0px',
                minWidth: sidebarOpen ? '260px' : '0px',
                background: 'linear-gradient(180deg, #0f172a 0%, #1c0a2e 100%)',
                borderRight: '1px solid rgba(239,68,68,0.15)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                overflow: 'hidden',
            }}>
                {/* Admin Header */}
                <div style={{
                    padding: '1.5rem',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            flexShrink: 0,
                        }}>
                            <Shield size={22} />
                        </div>
                        <div style={{ overflow: 'hidden' }}>
                            <div style={{
                                color: '#f1f5f9',
                                fontWeight: 700,
                                fontSize: '0.95rem',
                            }}>
                                Admin Panel
                            </div>
                            <div style={{
                                color: '#64748b',
                                fontSize: '0.75rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.3rem',
                            }}>
                                <span style={{
                                    width: '6px', height: '6px', borderRadius: '50%',
                                    background: '#ef4444', display: 'inline-block',
                                }}></span>
                                {user?.full_name}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav style={{ padding: '0.75rem', flex: 1 }}>
                    <div style={{
                        fontSize: '0.65rem',
                        color: '#475569',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        fontWeight: 600,
                        padding: '0.5rem 1rem 0.5rem',
                    }}>
                        Main
                    </div>

                    {[
                        { label: 'Overview', icon: LayoutDashboard, section: 'overview' },
                        { label: 'Businesses', icon: Store, section: 'businesses' },
                        { label: 'Users', icon: Users, section: 'users' },
                        { label: 'All Bookings', icon: CalendarCheck, section: 'bookings' },
                    ].map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === '/admin/dashboard';

                        return (
                            <Link
                                key={item.section}
                                href={`/admin/dashboard`}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '10px',
                                    marginBottom: '0.25rem',
                                    color: '#94a3b8',
                                    background: 'transparent',
                                    border: '1px solid transparent',
                                    textDecoration: 'none',
                                    fontSize: '0.9rem',
                                    fontWeight: 400,
                                    transition: 'all 0.2s ease',
                                    cursor: 'pointer',
                                }}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}

                    <div style={{
                        fontSize: '0.65rem',
                        color: '#475569',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        fontWeight: 600,
                        padding: '1rem 1rem 0.5rem',
                    }}>
                        System
                    </div>

                    {[
                        { label: 'Analytics', icon: BarChart3 },
                        { label: 'Settings', icon: Settings },
                    ].map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.label}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '10px',
                                    marginBottom: '0.25rem',
                                    color: '#475569',
                                    fontSize: '0.9rem',
                                    cursor: 'not-allowed',
                                }}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                                <span style={{
                                    marginLeft: 'auto',
                                    fontSize: '0.6rem',
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '0.15rem 0.5rem',
                                    borderRadius: '999px',
                                    color: '#475569',
                                }}>SOON</span>
                            </div>
                        );
                    })}
                </nav>

                {/* Logout */}
                <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <button
                        onClick={signOut}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.75rem 1rem',
                            borderRadius: '10px',
                            color: '#f87171',
                            background: 'transparent',
                            border: 'none',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            width: '100%',
                            transition: 'all 0.2s ease',
                        }}
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                {/* Header */}
                <header style={{
                    height: '64px',
                    background: 'rgba(15,23,42,0.8)',
                    backdropFilter: 'blur(12px)',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 1.5rem',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '8px',
                                padding: '0.5rem',
                                color: '#94a3b8',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                            }}
                        >
                            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                        <div style={{
                            position: 'relative',
                        }}>
                            <Search size={16} style={{
                                position: 'absolute',
                                left: '12px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: '#475569',
                            }} />
                            <input
                                type="text"
                                placeholder="Search..."
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '8px',
                                    padding: '0.5rem 0.75rem 0.5rem 2.25rem',
                                    color: '#e2e8f0',
                                    fontSize: '0.85rem',
                                    outline: 'none',
                                    width: '250px',
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                        }}>
                            <User size={16} />
                        </div>
                        <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
                            {user?.full_name}
                        </span>
                    </div>
                </header>

                {/* Content Area */}
                <main style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '1.5rem',
                }}>
                    {children}
                </main>
            </div>
        </div>
    );
}
