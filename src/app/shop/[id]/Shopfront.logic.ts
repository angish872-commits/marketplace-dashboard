import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface Business {
    business_id: number;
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
    services?: Service[];
    reviews?: Review[];
}

export interface Service {
    service_id: number;
    name: string;
    price: number;
    duration_minutes: number;
    category: string;
    image_urls?: string[];
}

export interface Review {
    review_id: number;
    rating: number;
    comment: string;
    user_name: string;
}

export const useShopfront = (businessId: string | number) => {
    const [business, setBusiness] = useState<Business | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (businessId) {
            fetchShopConfig();
        }
    }, [businessId]);

    const fetchShopConfig = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const { data, error } = await supabase
                .from('businesses')
                .select(`
                    *,
                    services (*),
                    reviews (*)
                `)
                .eq('business_id', businessId)
                .single();

            if (error) throw error;

            setBusiness(data);
        } catch (err: any) {
            console.error('Error fetching shop:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return { business, isLoading, error };
};
