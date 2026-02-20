'use client';

import React, { useState } from 'react';
import {
    Menu,
    X,
    Bell,
    Search,
} from 'lucide-react';
import styles from './dashboard.module.css';
import { BusinessOverview } from '@/components/business/BusinessOverview';
import { BusinessBookings } from '@/components/business/BusinessBookings';
import { BusinessCalendar } from '@/components/business/BusinessCalendar';
import { BusinessCustomers } from '@/components/business/BusinessCustomers';
import { BusinessServices } from '@/components/business/BusinessServices';
import { BusinessAnalytics } from '@/components/business/BusinessAnalytics';
import { BusinessSettings } from '@/components/business/BusinessSettings';

export default function BusinessDashboard() {
    const [activeSection, setActiveSection] = useState('overview');

    const renderSection = () => {
        switch (activeSection) {
            case 'overview':
                return <BusinessOverview />;
            case 'bookings':
                return <BusinessBookings />;
            case 'calendar':
                return <BusinessCalendar />;
            case 'customers':
                return <BusinessCustomers />;
            case 'services':
                return <BusinessServices />;
            case 'analytics':
                return <BusinessAnalytics />;
            case 'settings':
                return <BusinessSettings />;
            default:
                return <BusinessOverview />;
        }
    };

    return (
        <div className={styles.container}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <div className={styles.searchBar}>
                        <Search className={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search..."
                            className={styles.searchInput}
                        />
                    </div>

                    <div className={styles.headerActions}>
                        <button className={styles.notificationButton}>
                            <Bell size={20} className={styles.notificationIcon} />
                            <span className={styles.notificationDot}></span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Content Area */}
            <div className={styles.content}>
                {renderSection()}
            </div>
        </div>
    );
}
