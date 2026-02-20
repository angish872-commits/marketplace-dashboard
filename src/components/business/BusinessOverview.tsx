
import React from 'react';
import {
    CalendarCheck,
    DollarSign,
    Users,
    Star,
    ArrowUp,
    Plus,
    Download,
    Clock,
    CalendarDays,
    TrendingUp,
    PieChart
} from 'lucide-react';
import styles from './BusinessOverview.module.css';
import { Button } from '@/components/common/Button';
import clsx from 'clsx';

export const BusinessOverview = () => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Overview</h1>
                    <p className={styles.subtitle}>Welcome back! Here's what's happening today.</p>
                </div>
                <div className={styles.actions}>
                    <Button variant="secondary" leftIcon={<Download size={16} />}>
                        Export Report
                    </Button>
                    <Button variant="primary" leftIcon={<Plus size={16} />}>
                        New Appointment
                    </Button>
                </div>
            </div>

            {/* Enhanced Stats Grid */}
            <div className={styles.statsGrid}>
                {/* Bookings Card */}
                <div className={clsx(styles.statCard, styles.primary)}>
                    <div className={styles.statShape}></div>
                    <div className={styles.statContent}>
                        <div>
                            <p className={styles.statTitle}>Today's Bookings</p>
                            <h3 className={styles.statValue}>12</h3>
                            <div className={styles.statBadge}>
                                <ArrowUp size={12} />
                                <span>8% vs yesterday</span>
                            </div>
                        </div>
                        <div className={styles.statIconWrapper}>
                            <CalendarCheck size={24} />
                        </div>
                    </div>
                </div>

                {/* Revenue Card */}
                <div className={clsx(styles.statCard, styles.success)}>
                    <div className={styles.statShape}></div>
                    <div className={styles.statContent}>
                        <div>
                            <p className={styles.statTitle}>Today's Revenue</p>
                            <h3 className={styles.statValue}>रू 15,400</h3>
                            <div className={styles.statBadge}>
                                <ArrowUp size={12} />
                                <span>12% vs yesterday</span>
                            </div>
                        </div>
                        <div className={styles.statIconWrapper}>
                            <DollarSign size={24} />
                        </div>
                    </div>
                </div>

                {/* Customers Card */}
                <div className={clsx(styles.statCard, styles.info)}>
                    <div className={styles.statShape}></div>
                    <div className={styles.statContent}>
                        <div>
                            <p className={styles.statTitle}>Total Customers</p>
                            <h3 className={styles.statValue}>1,284</h3>
                            <div className={styles.statBadge}>
                                <Plus size={12} />
                                <span>24 new this week</span>
                            </div>
                        </div>
                        <div className={styles.statIconWrapper}>
                            <Users size={24} />
                        </div>
                    </div>
                </div>

                {/* Completion Rate Card */}
                <div className={clsx(styles.statCard, styles.warning)}>
                    <div className={styles.statShape}></div>
                    <div className={styles.statContent}>
                        <div>
                            <p className={styles.statTitle}>Completion Rate</p>
                            <h3 className={styles.statValue}>94%</h3>
                            <div className={styles.statBadge}>
                                <ArrowUp size={12} />
                                <span>2% this month</span>
                            </div>
                        </div>
                        <div className={styles.statIconWrapper}>
                            <Star size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className={styles.chartsGrid}>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>
                            <TrendingUp size={20} className={styles.trendIcon} />
                            Revenue Trend
                        </h3>
                        <select className={styles.chartSelect}>
                            <option value="7">Last 7 Days</option>
                            <option value="30">Last 30 Days</option>
                            <option value="90">Last 90 Days</option>
                        </select>
                    </div>
                    <div className={styles.chartPlaceholder}>
                        <p>Chart Component Placeholder</p>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>
                            <PieChart size={20} className={styles.distributionIcon} />
                            Service Distribution
                        </h3>
                    </div>
                    <div className={styles.chartPlaceholder}>
                        <p>Chart Component Placeholder</p>
                    </div>
                </div>
            </div>

            {/* Info Grid */}
            <div className={styles.infoGrid}>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>
                            <Clock size={20} className={styles.peakIcon} />
                            Peak Hours
                        </h3>
                    </div>
                    <div className={styles.peakHoursList}>
                        {[1, 2, 3].map(i => (
                            <div key={i} className={styles.peakHourItem}>
                                <div className={styles.peakHourContent}>
                                    <div className={styles.hourBadge}>
                                        {10 + i}
                                    </div>
                                    <div>
                                        <p className={styles.peakHourTime}>{10 + i}:00 AM - {11 + i}:00 AM</p>
                                        <p className={styles.peakHourTraffic}>High traffic</p>
                                    </div>
                                </div>
                                <div className={styles.peakHourCount}>
                                    <p>{15 - i} bookings</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>
                            <CalendarDays size={20} className={styles.upcomingIcon} />
                            Upcoming Bookings
                        </h3>
                        <Button variant="ghost" size="sm">View All →</Button>
                    </div>
                    <div className={styles.emptyState}>
                        <CalendarDays size={48} className={styles.emptyIcon} />
                        <p>No upcoming bookings</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
