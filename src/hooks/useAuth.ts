import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export interface User {
    user_id: string;
    full_name: string;
    birth_date: string;
    gender: string;
    role: 'customer' | 'business' | 'admin';
    created_at: string;
}

export const useAuth = () => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        checkUser();
    }, []);

    const checkUser = async () => {
        try {
            const userId = localStorage.getItem('user_id');

            if (!userId) {
                setIsLoading(false);
                return;
            }

            // Fetch user data from Supabase
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('user_id', userId)
                .single();

            if (error) throw error;

            if (data) {
                setUser(data);
                // Update localStorage with latest data
                localStorage.setItem('user_name', data.full_name);
                localStorage.setItem('user_role', data.role);
            }
        } catch (err) {
            console.error('Error fetching user:', err);
            // Clear invalid user data
            logout();
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('user_id');
        localStorage.removeItem('user_name');
        localStorage.removeItem('user_role');
        setUser(null);
        router.push('/register');
    };

    const requireAuth = (allowedRoles?: string[]) => {
        if (!user) {
            router.push('/register');
            return false;
        }

        if (allowedRoles && !allowedRoles.includes(user.role)) {
            // Redirect to their appropriate dashboard
            switch (user.role) {
                case 'customer':
                    router.push('/customer/dashboard');
                    break;
                case 'business':
                    router.push('/business/dashboard');
                    break;
                case 'admin':
                    router.push('/admin/dashboard');
                    break;
            }
            return false;
        }

        return true;
    };

    return {
        user,
        isLoading,
        logout,
        requireAuth,
        refetch: checkUser,
    };
};
