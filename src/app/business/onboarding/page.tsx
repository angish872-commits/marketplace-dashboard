'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';
import { useBusinessProfile } from '@/components/business/BusinessProfile.logic';
import { supabase } from '@/lib/supabase/client';
import { Store, Loader2, AlertCircle } from 'lucide-react';
import styles from './onboarding.module.css';

export default function OnboardingPage() {
    const { user } = useAuth();
    const router = useRouter();
    const { refetch } = useBusinessProfile();

    const [businessName, setBusinessName] = useState('');
    const [category, setCategory] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const categories = [
        'Hair Salon',
        'Barbershop',
        'Nail Salon',
        'Spa & Wellness',
        'Makeup Artist',
        'Tattoo Studio',
        'Personal Trainer',
        'Other'
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (!user) {
            setError('You must be logged in to create a business');
            setLoading(false);
            return;
        }

        try {
            const { error: insertError } = await supabase
                .from('businesses')
                .insert([
                    {
                        owner_id: user.user_id,
                        business_name: businessName,
                        category: category,
                        description: `Welcome to ${businessName}!`,
                        business_hours: {
                            monday: { open: '09:00', close: '17:00' },
                            tuesday: { open: '09:00', close: '17:00' },
                            wednesday: { open: '09:00', close: '17:00' },
                            thursday: { open: '09:00', close: '17:00' },
                            friday: { open: '09:00', close: '17:00' },
                            saturday: { open: '10:00', close: '15:00' },
                            sunday: null
                        }
                    }
                ]);

            if (insertError) throw insertError;

            // Force refetch of business profile so layout knows we have one now
            await refetch();

            // Force a full page reload so the Layout (which wraps this page) 
            // re-runs its initial data fetch and detecting the new business.
            window.location.href = '/business/dashboard';

        } catch (err: any) {
            console.error('Onboarding Error:', err);
            setError(err.message || 'Failed to create business profile');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.iconWrapper}>
                        <Store className={styles.icon} />
                    </div>
                    <h1 className={styles.title}>Setup Your Business</h1>
                    <p className={styles.subtitle}>
                        Tell us a bit about your business to get started
                    </p>
                </div>

                {error && (
                    <div className={styles.error}>
                        <AlertCircle size={18} />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Business Name</label>
                        <input
                            type="text"
                            required
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            className={styles.input}
                            placeholder="e.g. Luxe Hair Studio"
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Category</label>
                        <select
                            required
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className={styles.select}
                        >
                            <option value="" disabled>Select a category</option>
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={styles.button}
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Business Profile'}
                    </button>
                </form>
            </div>
        </div>
    );
}
