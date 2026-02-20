'use client';

import React from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { CustomerExplore } from '@/components/customer/CustomerExplore';

export default function CustomerDashboardPage() {
    const { user } = useAuth();

    return (
        <div>
            {/* Welcome Header */}
            <div style={{
                marginBottom: '2rem',
            }}>
                <h1 style={{
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    marginBottom: '0.25rem',
                }}>
                    Welcome back, {user?.full_name?.split(' ')[0] || 'there'}! 👋
                </h1>
                <p style={{
                    color: '#64748b',
                    fontSize: '0.95rem',
                }}>
                    Discover and book services near you
                </p>
            </div>

            {/* Customer Explore Component */}
            <CustomerExplore />
        </div>
    );
}
