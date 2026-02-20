'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';
import {
    Search, Calendar, CreditCard, User, LogOut, Loader2,
    Menu, X, Bell, Home
} from 'lucide-react';
import Link from 'next/link';

const navItems = [
    { id: 'dashboard', label: 'Explore', icon: Search, href: '/customer/dashboard' },
    { id: 'bookings', label: 'My Bookings', icon: Calendar, href: '/customer/bookings' },
    { id: 'wallet', label: 'Wallet', icon: CreditCard, href: '/customer/wallet' },
    { id: 'profile', label: 'Profile', icon: User, href: '/customer/profile' },
];

export default function CustomerLayout({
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

        // If a business user tries to access customer portal, redirect
        if (user.role === 'business') {
            router.push('/business/dashboard');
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
                    style={{ color: '#6366f1', animation: 'spin 1s linear infinite' }}
                />
            </div>
        );
    }

    const initials = user?.full_name
        ? user.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : '??';

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#020617' }}>
            {/* Sidebar */}
            <aside style={{
                width: sidebarOpen ? '260px' : '0px',
                minWidth: sidebarOpen ? '260px' : '0px',
                background: 'linear-gradient(180deg, #0f172a 0%, #1e1b4b 100%)',
                borderRight: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                overflow: 'hidden',
            }}>
                {/* User Profile */}
                <div style={{
                    padding: '1.5rem',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            flexShrink: 0,
                        }}>
                            {initials}
                        </div>
                        <div style={{ overflow: 'hidden' }}>
                            <div style={{
                                color: '#f1f5f9',
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                            }}>
                                {user?.full_name}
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
                                    background: '#4ade80', display: 'inline-block',
                                }}></span>
                                Customer
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav style={{ padding: '0.75rem', flex: 1 }}>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '10px',
                                    marginBottom: '0.25rem',
                                    color: isActive ? '#fff' : '#94a3b8',
                                    background: isActive
                                        ? 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))'
                                        : 'transparent',
                                    border: isActive
                                        ? '1px solid rgba(99,102,241,0.3)'
                                        : '1px solid transparent',
                                    textDecoration: 'none',
                                    fontSize: '0.9rem',
                                    fontWeight: isActive ? 600 : 400,
                                    transition: 'all 0.2s ease',
                                    cursor: 'pointer',
                                }}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                            </Link>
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

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button style={{
                            position: 'relative',
                            background: 'transparent',
                            border: 'none',
                            color: '#94a3b8',
                            cursor: 'pointer',
                        }}>
                            <Bell size={20} />
                            <span style={{
                                position: 'absolute', top: '-2px', right: '-2px',
                                width: '8px', height: '8px', borderRadius: '50%',
                                background: '#6366f1',
                            }}></span>
                        </button>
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
