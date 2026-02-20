'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

// Custom user type — no email, no Supabase Auth
export interface AppUser {
    user_id: number;
    full_name: string;
    date_of_birth: string;
    role: 'customer' | 'business' | 'admin';
}

interface AuthContextType {
    user: AppUser | null;
    isLoading: boolean;
    signInWithNameDOB: (fullName: string, dob: string, role?: 'business' | 'customer') => Promise<{ error: string | null }>;
    signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Session persistence key
const SESSION_KEY = 'marketplace_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AppUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // On mount, restore session from localStorage
    useEffect(() => {
        const stored = localStorage.getItem(SESSION_KEY);
        if (stored) {
            try {
                setUser(JSON.parse(stored));
            } catch {
                localStorage.removeItem(SESSION_KEY);
            }
        }
        setIsLoading(false);
    }, []);

    const signInWithNameDOB = async (fullName: string, dob: string, role: 'business' | 'customer' = 'business') => {
        try {
            // Look up user by name + DOB directly in the users table
            const { data: existingUser, error: lookupError } = await supabase
                .from('users')
                .select('*')
                .ilike('full_name', fullName.trim())
                .eq('date_of_birth', dob)
                .maybeSingle();

            if (lookupError) {
                return { error: lookupError.message };
            }

            if (existingUser) {
                // User found — log them in
                const appUser: AppUser = {
                    user_id: existingUser.user_id,
                    full_name: existingUser.full_name,
                    date_of_birth: existingUser.date_of_birth,
                    role: existingUser.role,
                };
                setUser(appUser);
                localStorage.setItem(SESSION_KEY, JSON.stringify(appUser));
                return { error: null };
            }

            // User not found — create a new account
            const { data: newUser, error: insertError } = await supabase
                .from('users')
                .insert([{
                    full_name: fullName.trim(),
                    date_of_birth: dob,
                    role: role, // Role selected during signup
                }])
                .select()
                .single();

            if (insertError) {
                return { error: insertError.message };
            }

            const appUser: AppUser = {
                user_id: newUser.user_id,
                full_name: newUser.full_name,
                date_of_birth: newUser.date_of_birth,
                role: newUser.role,
            };
            setUser(appUser);
            localStorage.setItem(SESSION_KEY, JSON.stringify(appUser));
            return { error: null };

        } catch (err: any) {
            return { error: err.message || 'Something went wrong' };
        }
    };

    const signOut = () => {
        setUser(null);
        localStorage.removeItem(SESSION_KEY);
        router.push('/auth/login');
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, signInWithNameDOB, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
