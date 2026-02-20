import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export interface NavItem {
    id: string;
    label: string;
    path: string;
    icon: string;
}

export const useSidebar = () => {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [activeRoute, setActiveRoute] = useState('');

    const navItems: NavItem[] = [
        { id: 'dashboard', label: 'Dashboard', path: '/business/dashboard', icon: 'LayoutDashboard' },
        { id: 'bookings', label: 'Bookings', path: '/business/bookings', icon: 'CalendarCheck' },
        { id: 'services', label: 'Services', path: '/business/services', icon: 'Briefcase' },
        { id: 'staff', label: 'Staff', path: '/business/staff', icon: 'Users' },
        { id: 'finances', label: 'Finances', path: '/business/finances', icon: 'DollarSign' },
        { id: 'settings', label: 'Settings', path: '/business/settings', icon: 'Settings' },
    ];

    useEffect(() => {
        // Detect active route based on current pathname
        const active = navItems.find(item => pathname?.startsWith(item.path));
        setActiveRoute(active?.id || '');
    }, [pathname]);

    const toggleSidebar = () => {
        setIsCollapsed(prev => !prev);
    };

    const isActive = (itemId: string) => {
        return activeRoute === itemId;
    };

    return {
        navItems,
        isCollapsed,
        activeRoute,
        toggleSidebar,
        isActive,
    };
};
