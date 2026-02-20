
import React from 'react';
import { TrendingUp, BarChart3, PieChart, Activity } from 'lucide-react';
import styles from './BusinessAnalytics.module.css';
import clsx from 'clsx';

export const BusinessAnalytics = () => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Analytics</h1>
                    <p className={styles.subtitle}>Deep insights into your business performance</p>
                </div>
                <select className={styles.timeFilter}>
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                    <option value="quarter">This Quarter</option>
                    <option value="year">This Year</option>
                </select>
            </div>

            {/* Analytics Stats Grid */}
            <div className={styles.statsGrid}>
                <div className={styles.statsCard}>
                    <h4 className={styles.statsLabel}>Total Bookings</h4>
                    <div className={styles.statsValue}>342</div>
                    <div className={styles.miniChart}>
                        <p className={styles.miniChartText}>Mini Chart</p>
                    </div>
                </div>
                <div className={styles.statsCard}>
                    <h4 className={styles.statsLabel}>Revenue</h4>
                    <div className={styles.statsValue}>रू 45,200</div>
                    <div className={styles.miniChart}>
                        <p className={styles.miniChartText}>Mini Chart</p>
                    </div>
                </div>
                <div className={styles.statsCard}>
                    <h4 className={styles.statsLabel}>Avg. Booking Value</h4>
                    <div className={styles.statsValue}>रू 132</div>
                    <div className={styles.miniChart}>
                        <p className={styles.miniChartText}>Mini Chart</p>
                    </div>
                </div>
                <div className={styles.statsCard}>
                    <h4 className={styles.statsLabel}>Customer Retention</h4>
                    <div className={styles.statsValue}>87%</div>
                    <div className={styles.miniChart}>
                        <p className={styles.miniChartText}>Mini Chart</p>
                    </div>
                </div>
            </div>

            {/* Detailed Charts */}
            <div className={styles.chartsGrid}>
                <div className={clsx(styles.chartCard, styles.fullWidth)}>
                    <div className={styles.chartHeader}>
                        <Activity size={20} className={styles.chartIconActivity} />
                        <h3 className={styles.chartTitle}>Booking Trends Over Time</h3>
                    </div>
                    <div className={styles.chartPlaceholder}>
                        <p className={styles.placeholderText}>Chart Component Placeholder</p>
                    </div>
                </div>

                <div className={styles.chartCard}>
                    <div className={styles.chartHeader}>
                        <BarChart3 size={20} className={styles.chartIconBar} />
                        <h3 className={styles.chartTitle}>Top Services</h3>
                    </div>
                    <div className={styles.chartPlaceholder}>
                        <p className={styles.placeholderText}>Chart Component Placeholder</p>
                    </div>
                </div>

                <div className={styles.chartCard}>
                    <div className={styles.chartHeader}>
                        <PieChart size={20} className={styles.chartIconPie} />
                        <h3 className={styles.chartTitle}>Hourly Distribution</h3>
                    </div>
                    <div className={styles.chartPlaceholder}>
                        <p className={styles.placeholderText}>Chart Component Placeholder</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
