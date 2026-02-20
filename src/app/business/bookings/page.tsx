'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BusinessBookings } from '@/components/business/BusinessBookings';
import styles from './bookings.module.css';

export default function BookingsPage() {
    return (
        <div className={styles.container}>
            {/* Back Button */}
            <Link
                href="/business/dashboard"
                className={styles.backLink}
            >
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </Link>

            <BusinessBookings />
        </div>
    );
}
