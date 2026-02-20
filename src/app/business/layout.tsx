'use client';

import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/business/Sidebar';
import { useBusinessProfile } from '@/components/business/BusinessProfile.logic';
import { useRouter, usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';

export default function BusinessLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isLoading: authLoading } = useAuth();
    const { business, isLoading: businessLoading } = useBusinessProfile();
    const router = useRouter();
    const pathname = usePathname();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        if (authLoading || businessLoading) return;

        // 1. If not logged in, redirect to login
        if (!user) {
            router.push('/auth/login');
            return;
        }

        // 2. If valid business, allow access (unless already on onboarding)
        if (business) {
            if (pathname === '/business/onboarding') {
                router.push('/business/dashboard');
            }
            setIsChecking(false);
            return;
        }

        // 3. If no business, redirect to onboarding (unless already there)
        if (!business && pathname !== '/business/onboarding') {
            router.push('/business/onboarding');
        }

        setIsChecking(false);
    }, [user, business, authLoading, businessLoading, pathname, router]);

    if (authLoading || businessLoading || isChecking) {
        return (
            <div style={{
                minHeight: '100vh',
                background: '#020617',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <Loader2
                    size={32}
                    style={{ color: '#6366f1', animation: 'spin 1s linear infinite' }}
                />
            </div>
        );
    }

    // Don't show sidebar on onboarding page
    if (pathname === '/business/onboarding') {
        return <>{children}</>;
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#0f172a' }}>
            <Sidebar />
            <div style={{ flex: 1, overflowY: 'auto' }}>
                {children}
            </div>
        </div>
    );
}
