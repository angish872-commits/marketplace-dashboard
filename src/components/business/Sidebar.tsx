'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Calendar,
    Users,
    Briefcase,
    BarChart3,
    Settings,
    LogOut,
    User,
    Store,
    Image as ImageIcon,
    CalendarCheck,
    Clock,
    Circle,
    DollarSign,
    UserCog
} from 'lucide-react';
import styles from './Sidebar.module.css';
import { useBusinessProfile } from './BusinessProfile.logic';
import { useAuth } from '@/components/auth/AuthProvider';



export function Sidebar() {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const { business, isLoading } = useBusinessProfile(); // Auto-fetches for logged-in user
    const { user, signOut } = useAuth();

    // Default/Mock data fallback
    const businessName = business?.business_name || 'My Business';
    const businessEmail = business?.email || 'Complete your profile';
    const profileImage = business?.logo_url;

    // Navigation logic

    const navItems = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard, badge: null, href: '/business/dashboard' },
        { id: 'bookings', label: 'Bookings', icon: Calendar, badge: 5, href: '/business/bookings' },
        { id: 'customers', label: 'Customers', icon: Users, badge: null, href: '/business/dashboard' },
        { id: 'services', label: 'Services', icon: Briefcase, badge: null, href: '/business/services' },
        { id: 'analytics', label: 'Analytics', icon: BarChart3, badge: null, href: '/business/dashboard' },
        { id: 'settings', label: 'Settings', icon: Settings, badge: null, href: '/business/settings' },
    ];

    const additionalNavItems = [
        { id: 'finances', label: 'Finances', icon: DollarSign, href: '/business/finances' },
        { id: 'staff', label: 'Staff', icon: UserCog, href: '/business/staff' },
    ];

    return (
        <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : styles.sidebarClosed}`}>
            {/* Logo Header */}
            <div className={styles.logoHeader}>
                <h2 className={styles.logoTitle}>
                    <Store className={styles.logoIcon} size={24} />
                    Business Portal
                </h2>
            </div>

            {/* Business Info - Compact */}
            <div className={styles.profileCompact}>
                <Link href="/business/dashboard" className={styles.profileImageWrapper}>
                    {profileImage ? (
                        <img src={profileImage} alt="Profile" className={styles.profileAvatar} />
                    ) : (
                        <div className={styles.profilePlaceholder}>
                            <Store size={20} />
                        </div>
                    )}
                </Link>
                <div className={styles.profileTexts}>
                    <p className={styles.profileName}>{isLoading ? '...' : businessName}</p>
                    <Link href={business?.business_id ? `/shop/${business.business_id}` : '#'} className={styles.viewShopLink}>
                        View Shop
                    </Link>
                </div>
            </div>




            {/* Navigation */}
            <nav className={styles.nav}>
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    const itemClass = isActive ? `${styles.navItem} ${styles.navItemActive}` : styles.navItem;

                    return (
                        <Link
                            key={item.id}
                            href={item.href}
                            className={itemClass}
                        >
                            <Icon size={20} />
                            <span className="font-medium flex-1 text-left">{item.label}</span>
                            {item.badge && item.badge > 0 && (
                                <span className={styles.navBadge}>
                                    {item.badge}
                                </span>
                            )}
                        </Link>
                    );
                })}

                {/* Additional Navigation Items */}
                <div className={styles.sidebarFooter}>
                    {additionalNavItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        const itemClass = isActive ? `${styles.navItem} ${styles.navItemActive}` : styles.navItem;

                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                className={itemClass}
                            >
                                <Icon size={20} />
                                <span className="font-medium flex-1 text-left">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* User Profile (Bottom) */}
            <div className={styles.sidebarFooter}>
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                        <User size={20} />
                    </div>
                    <span className="text-sm font-medium flex-1 truncate">
                        {user?.full_name || 'Business Owner'}
                    </span>
                </div>
                <button
                    onClick={() => signOut()}
                    className={styles.navItem}
                    style={{ color: '#f87171' }}
                >
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside >
    );
}
