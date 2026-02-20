'use client';

import React from 'react';
import Link from 'next/link';
import { DollarSign, TrendingUp, Calendar, ArrowLeft } from 'lucide-react';
import styles from './finances.module.css';

export default function FinancesPage() {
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

            <div className={styles.header}>
                <h1 className={styles.title}>Finances</h1>
                <p className={styles.subtitle}>Track your revenue and payouts</p>
            </div>

            {/* Stats Grid */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <div className={`${styles.iconWrapper} ${styles.emeraldIcon}`}>
                            <DollarSign size={24} />
                        </div>
                        <span className={`${styles.trend} ${styles.trendEmerald}`}>+12.5%</span>
                    </div>
                    <div className={styles.statLabel}>Total Revenue</div>
                    <div className={styles.statValue}>$12,450</div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <div className={`${styles.iconWrapper} ${styles.blueIcon}`}>
                            <TrendingUp size={24} />
                        </div>
                        <span className={`${styles.trend} ${styles.trendBlue}`}>+8.2%</span>
                    </div>
                    <div className={styles.statLabel}>This Month</div>
                    <div className={styles.statValue}>$3,280</div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <div className={`${styles.iconWrapper} ${styles.purpleIcon}`}>
                            <Calendar size={24} />
                        </div>
                        <span className={`${styles.trend} ${styles.trendPurple}`}>Today</span>
                    </div>
                    <div className={styles.statLabel}>Today's Earnings</div>
                    <div className={styles.statValue}>$420</div>
                </div>
            </div>

            {/* Placeholder */}
            <div className={styles.placeholder}>
                <DollarSign className={styles.placeholderIcon} />
                <h3 className={styles.placeholderTitle}>Financial Dashboard Coming Soon</h3>
                <p className={styles.placeholderText}>Detailed revenue analytics and payout management will be available here.</p>
            </div>
        </div>
    );
}
