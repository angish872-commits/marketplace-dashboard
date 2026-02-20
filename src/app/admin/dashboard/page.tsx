'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { supabase } from '@/lib/supabase/client';
import {
    Store, Users, CalendarCheck, DollarSign,
    Loader2, TrendingUp, Activity
} from 'lucide-react';

export default function AdminDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        businesses: 0,
        users: 0,
        bookings: 0,
        services: 0,
    });
    const [recentUsers, setRecentUsers] = useState<any[]>([]);
    const [recentBusinesses, setRecentBusinesses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchDashboardData() {
            try {
                // Fetch counts
                const [usersRes, businessesRes, bookingsRes, servicesRes] = await Promise.all([
                    supabase.from('users').select('user_id', { count: 'exact', head: true }),
                    supabase.from('businesses').select('business_id', { count: 'exact', head: true }),
                    supabase.from('bookings').select('booking_id', { count: 'exact', head: true }),
                    supabase.from('services').select('service_id', { count: 'exact', head: true }),
                ]);

                setStats({
                    users: usersRes.count || 0,
                    businesses: businessesRes.count || 0,
                    bookings: bookingsRes.count || 0,
                    services: servicesRes.count || 0,
                });

                // Fetch recent users
                const { data: users } = await supabase
                    .from('users')
                    .select('*')
                    .order('created_at', { ascending: false })
                    .limit(5);
                setRecentUsers(users || []);

                // Fetch recent businesses
                const { data: businesses } = await supabase
                    .from('businesses')
                    .select('*')
                    .order('created_at', { ascending: false })
                    .limit(5);
                setRecentBusinesses(businesses || []);

            } catch (err) {
                console.error('Admin dashboard error:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '400px',
            }}>
                <Loader2 size={32} style={{ color: '#ef4444', animation: 'spin 1s linear infinite' }} />
            </div>
        );
    }

    const statCards = [
        { label: 'Total Users', value: stats.users, icon: Users, color: '#6366f1', bg: 'rgba(99,102,241,0.15)' },
        { label: 'Total Businesses', value: stats.businesses, icon: Store, color: '#22c55e', bg: 'rgba(34,197,94,0.15)' },
        { label: 'Total Bookings', value: stats.bookings, icon: CalendarCheck, color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
        { label: 'Total Services', value: stats.services, icon: Activity, color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' },
    ];

    return (
        <div>
            {/* Page Title */}
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    marginBottom: '0.25rem',
                }}>
                    Admin Dashboard
                </h1>
                <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
                    Welcome back, {user?.full_name}. Here&apos;s your platform overview.
                </p>
            </div>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1rem',
                marginBottom: '2rem',
            }}>
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} style={{
                            background: 'rgba(15,23,42,0.6)',
                            border: '1px solid rgba(255,255,255,0.06)',
                            borderRadius: '16px',
                            padding: '1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                        }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: stat.bg,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: stat.color,
                            }}>
                                <Icon size={24} />
                            </div>
                            <div>
                                <div style={{ color: '#64748b', fontSize: '0.8rem', fontWeight: 500 }}>
                                    {stat.label}
                                </div>
                                <div style={{
                                    color: '#f1f5f9',
                                    fontSize: '1.75rem',
                                    fontWeight: 700,
                                }}>
                                    {stat.value}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Tables */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '1.5rem',
            }}>
                {/* Recent Users */}
                <div style={{
                    background: 'rgba(15,23,42,0.6)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                }}>
                    <h3 style={{
                        color: '#f1f5f9',
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        marginBottom: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                    }}>
                        <Users size={18} style={{ color: '#6366f1' }} />
                        Recent Users
                    </h3>

                    {recentUsers.length === 0 ? (
                        <div style={{ color: '#475569', textAlign: 'center', padding: '2rem' }}>
                            No users yet
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {recentUsers.map((u) => (
                                <div key={u.user_id} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem',
                                    borderRadius: '10px',
                                    background: 'rgba(255,255,255,0.02)',
                                    border: '1px solid rgba(255,255,255,0.04)',
                                }}>
                                    <div style={{
                                        width: '36px', height: '36px', borderRadius: '8px',
                                        background: u.role === 'business'
                                            ? 'rgba(99,102,241,0.15)'
                                            : u.role === 'admin'
                                                ? 'rgba(239,68,68,0.15)'
                                                : 'rgba(34,197,94,0.15)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: u.role === 'business' ? '#818cf8' : u.role === 'admin' ? '#f87171' : '#4ade80',
                                        fontWeight: 700, fontSize: '0.75rem',
                                    }}>
                                        {u.full_name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: 500 }}>
                                            {u.full_name}
                                        </div>
                                        <div style={{ color: '#475569', fontSize: '0.75rem' }}>
                                            DOB: {u.date_of_birth} • ID: #{u.user_id}
                                        </div>
                                    </div>
                                    <span style={{
                                        fontSize: '0.65rem',
                                        fontWeight: 600,
                                        padding: '0.2rem 0.5rem',
                                        borderRadius: '999px',
                                        textTransform: 'uppercase',
                                        background: u.role === 'business'
                                            ? 'rgba(99,102,241,0.15)'
                                            : u.role === 'admin'
                                                ? 'rgba(239,68,68,0.15)'
                                                : 'rgba(34,197,94,0.15)',
                                        color: u.role === 'business' ? '#818cf8' : u.role === 'admin' ? '#f87171' : '#4ade80',
                                        border: `1px solid ${u.role === 'business' ? 'rgba(99,102,241,0.3)' : u.role === 'admin' ? 'rgba(239,68,68,0.3)' : 'rgba(34,197,94,0.3)'}`,
                                    }}>
                                        {u.role}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Recent Businesses */}
                <div style={{
                    background: 'rgba(15,23,42,0.6)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                }}>
                    <h3 style={{
                        color: '#f1f5f9',
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        marginBottom: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                    }}>
                        <Store size={18} style={{ color: '#22c55e' }} />
                        Recent Businesses
                    </h3>

                    {recentBusinesses.length === 0 ? (
                        <div style={{ color: '#475569', textAlign: 'center', padding: '2rem' }}>
                            No businesses yet
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {recentBusinesses.map((b) => (
                                <div key={b.business_id} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem',
                                    borderRadius: '10px',
                                    background: 'rgba(255,255,255,0.02)',
                                    border: '1px solid rgba(255,255,255,0.04)',
                                }}>
                                    <div style={{
                                        width: '36px', height: '36px', borderRadius: '8px',
                                        background: 'rgba(34,197,94,0.15)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#4ade80',
                                    }}>
                                        <Store size={18} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: 500 }}>
                                            {b.business_name}
                                        </div>
                                        <div style={{ color: '#475569', fontSize: '0.75rem' }}>
                                            {b.category || 'No category'} • ID: #{b.business_id}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
