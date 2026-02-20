import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface BusinessProfile {
    business_id: number;
    business_name: string;
    category: string;
    latitude: number | null;
    longitude: number | null;
    theme_settings: any;
    created_at: string;
}

export const useBusinessSettings = (businessId?: number) => {
    const [profile, setProfile] = useState<BusinessProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security' | 'billing'>('profile');

    useEffect(() => {
        if (!businessId) {
            setIsLoading(false);
            return;
        }

        fetchProfile();
    }, [businessId]);

    const fetchProfile = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const { data, error: fetchError } = await supabase
                .from('businesses')
                .select('*')
                .eq('business_id', businessId)
                .single();

            if (fetchError) throw fetchError;

            setProfile(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch business profile');
            console.error('Profile fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const updateProfile = async (updates: Partial<BusinessProfile>) => {
        try {
            setIsSaving(true);
            setError(null);

            const { data, error: updateError } = await supabase
                .from('businesses')
                .update(updates)
                .eq('business_id', businessId)
                .select()
                .single();

            if (updateError) throw updateError;

            setProfile(data);
            return { success: true, data };
        } catch (err: any) {
            setError(err.message || 'Failed to update profile');
            console.error('Update profile error:', err);
            return { success: false, error: err.message };
        } finally {
            setIsSaving(false);
        }
    };

    const uploadLogo = async (file: File) => {
        try {
            setError(null);

            // TODO: Implement file upload to Supabase Storage
            // const { data, error } = await supabase.storage
            //     .from('business-logos')
            //     .upload(`${businessId}/${file.name}`, file);

            return { success: true, url: '' };
        } catch (err: any) {
            setError(err.message || 'Failed to upload logo');
            return { success: false, error: err.message };
        }
    };

    return {
        profile,
        isLoading,
        isSaving,
        error,
        activeTab,
        setActiveTab,
        updateProfile,
        uploadLogo,
        refetch: fetchProfile,
    };
};
