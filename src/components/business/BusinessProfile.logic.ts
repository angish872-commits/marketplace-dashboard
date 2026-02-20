import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface Business {
    business_id: number;
    owner_id: number;
    business_name: string;
    description: string;
    category: string;
    logo_url: string | null;
    cover_url: string | null;
    portfolio_urls: string[] | null;
    phone: string | null;
    email: string | null;
    website: string | null;
    address: string | null;
    business_hours: any;
    latitude: number | null;
    longitude: number | null;
}

import { useAuth } from '@/components/auth/AuthProvider';

export const useBusinessProfile = (businessId?: number) => {
    const { user } = useAuth();
    const [business, setBusiness] = useState<Business | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!businessId && !user) {
            setIsLoading(false);
            return;
        }

        fetchBusiness();
    }, [businessId, user]);

    const fetchBusiness = async () => {
        try {
            setIsLoading(true);
            setError(null);

            let query = supabase
                .from('businesses')
                .select('*');

            if (businessId) {
                query = query.eq('business_id', businessId);
            } else if (user) {
                query = query.eq('owner_id', user.user_id);
            } else {
                setIsLoading(false);
                return;
            }

            const { data, error: fetchError } = await query.maybeSingle();

            if (fetchError) {
                throw fetchError;
            }

            setBusiness(data || null);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch business profile');
            console.error('Business fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const updateBusiness = async (updates: Partial<Business>) => {
        try {
            setError(null);
            const id = businessId || business?.business_id;
            if (!id) throw new Error('No business ID available');

            const { data, error: updateError } = await supabase
                .from('businesses')
                .update(updates)
                .eq('business_id', id)
                .select()
                .single();

            if (updateError) throw updateError;

            setBusiness(data);
            return { success: true, data };
        } catch (err: any) {
            setError(err.message || 'Failed to update business profile');
            console.error('Update business error:', err);
            return { success: false, error: err.message };
        }
    };

    const uploadAsset = async (file: File, bucket: string, folder: string = '') => {
        try {
            const id = businessId || business?.business_id;
            if (!id) throw new Error('Business ID is required');

            const fileExt = file.name.split('.').pop();
            const fileName = `${folder ? folder + '/' : ''}${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
            const filePath = `${id}/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from(bucket)
                .upload(filePath, file, { upsert: true });

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from(bucket)
                .getPublicUrl(filePath);

            return { success: true, url: publicUrl };
        } catch (err: any) {
            console.error('Asset upload error:', err);
            return { success: false, error: err.message };
        }
    };

    const uploadLogo = async (file: File) => {
        const result = await uploadAsset(file, 'business-logos');
        if (result.success && result.url) {
            await updateBusiness({ logo_url: result.url });
        }
        return result;
    };

    const uploadCover = async (file: File) => {
        const result = await uploadAsset(file, 'business-logos', 'covers');
        if (result.success && result.url) {
            await updateBusiness({ cover_url: result.url });
        }
        return result;
    };

    const uploadPortfolioImage = async (file: File) => {
        const result = await uploadAsset(file, 'business-logos', 'portfolio');
        if (result.success && result.url) {
            const currentUrls = business?.portfolio_urls || [];
            await updateBusiness({ portfolio_urls: [...currentUrls, result.url] });
        }
        return result;
    };

    const removePortfolioImage = async (urlToRemove: string) => {
        const currentUrls = business?.portfolio_urls || [];
        const newUrls = currentUrls.filter(url => url !== urlToRemove);
        await updateBusiness({ portfolio_urls: newUrls });
    };

    return {
        business,
        isLoading,
        error,
        updateBusiness,
        uploadLogo,
        uploadCover,
        uploadPortfolioImage,
        removePortfolioImage,
        refetch: fetchBusiness
    };
};
