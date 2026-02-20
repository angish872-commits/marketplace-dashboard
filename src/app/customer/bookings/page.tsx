'use client';

import React from 'react';
import { CustomerBookings } from '@/components/customer/CustomerBookings';

export default function CustomerBookingsPage() {
    return (
        <div>
            <div style={{ marginBottom: '1.5rem' }}>
                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    marginBottom: '0.25rem',
                }}>
                    My Bookings
                </h1>
                <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                    View and manage your service bookings
                </p>
            </div>
            <CustomerBookings />
        </div>
    );
}
