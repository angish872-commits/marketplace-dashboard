import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export interface RegistrationData {
    fullName: string;
    birthDate: string;
    gender: 'male' | 'female' | 'other' | 'prefer_not_to_say';
    role: 'customer' | 'business' | 'admin';
}

export const useRegister = () => {
    const [formData, setFormData] = useState<RegistrationData>({
        fullName: '',
        birthDate: '',
        gender: 'prefer_not_to_say',
        role: 'customer',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    // Check if user already exists in localStorage
    useEffect(() => {
        const existingUserId = localStorage.getItem('user_id');
        if (existingUserId) {
            // User already registered, redirect based on their role
            checkUserRoleAndRedirect(existingUserId);
        }
    }, []);

    const checkUserRoleAndRedirect = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('users')
                .select('role')
                .eq('user_id', userId)
                .single();

            if (error) throw error;

            if (data?.role) {
                redirectToDashboard(data.role);
            }
        } catch (err) {
            console.error('Error checking user role:', err);
            // If error, clear localStorage and let them re-register
            localStorage.removeItem('user_id');
        }
    };

    const updateFormData = (field: keyof RegistrationData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            // Validate form
            if (!formData.fullName.trim()) {
                throw new Error('Please enter your full name');
            }
            if (!formData.birthDate) {
                throw new Error('Please select your birth date');
            }

            // Insert into users table and get the generated user_id
            const { data: userData, error: userError } = await supabase
                .from('users')
                .insert([
                    {
                        full_name: formData.fullName.trim(),
                        date_of_birth: formData.birthDate,
                        gender: formData.gender,
                        role: formData.role,
                    },
                ])
                .select('user_id')
                .single();

            if (userError) throw userError;
            if (!userData) throw new Error('Failed to create user');

            const userId = userData.user_id;

            // If role is business, create business record
            if (formData.role === 'business') {
                const { error: businessError } = await supabase
                    .from('businesses')
                    .insert([
                        {
                            owner_id: userId,
                            business_name: `${formData.fullName}'s Business`,
                            category: 'general',
                        },
                    ]);

                if (businessError) throw businessError;
            }

            // Store user_id in localStorage
            localStorage.setItem('user_id', userId.toString());
            localStorage.setItem('user_name', formData.fullName.trim());
            localStorage.setItem('user_role', formData.role);

            // Redirect to appropriate dashboard
            redirectToDashboard(formData.role);
        } catch (err: any) {
            setError(err.message || 'Failed to register. Please try again.');
            console.error('Registration error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const redirectToDashboard = (role: string) => {
        switch (role) {
            case 'customer':
                router.push('/customer/dashboard');
                break;
            case 'business':
                router.push('/business/dashboard');
                break;
            case 'admin':
                router.push('/admin/dashboard');
                break;
            default:
                router.push('/customer/dashboard');
        }
    };

    return {
        formData,
        updateFormData,
        handleSubmit,
        isLoading,
        error,
    };
};
