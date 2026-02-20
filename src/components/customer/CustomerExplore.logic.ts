import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface Business {
    id: number;
    name: string;
    category: string;
    rating: number;
    reviews: number;
    distance: string;
    status: 'open' | 'closed';
    image: string;
    price: string;
}

const CATEGORY_IMAGES: Record<string, string> = {
    'Beauty Salon': 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
    'Spa': 'https://images.unsplash.com/photo-1600334019640-510079c9fc70?auto=format&fit=crop&w=800&q=80',
    'Barbershop': 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80',
    'Massage': 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    'Nails': 'https://images.unsplash.com/photo-1632345031435-8727f68979a6?auto=format&fit=crop&w=800&q=80',
    'Makeup': 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
};

const FALLBACK_IMAGES = [
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
];

const getBusinessImage = (business: any) => {
    if (business.cover_url) return business.cover_url;
    if (business.logo_url && !business.logo_url.includes('placeholder')) return business.logo_url;

    // Check exact category match
    if (business.category && CATEGORY_IMAGES[business.category]) {
        return CATEGORY_IMAGES[business.category];
    }

    // Check partial category match (case-insensitive)
    const categoryKey = Object.keys(CATEGORY_IMAGES).find(key =>
        business.category?.toLowerCase().includes(key.toLowerCase())
    );
    if (categoryKey) return CATEGORY_IMAGES[categoryKey];

    // Deterministic random fallback based on ID
    const index = (business.business_id || 0) % FALLBACK_IMAGES.length;
    return FALLBACK_IMAGES[index];
};

export const useCustomerExplore = () => {
    const [businesses, setBusinesses] = useState<Business[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

    // Get user location
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                },
                (err) => {
                    console.error('Error getting location:', err);
                }
            );
        }
    }, []);

    useEffect(() => {
        fetchBusinesses();
    }, [userLocation]);

    const fetchBusinesses = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const { data, error } = await supabase
                .from('businesses')
                .select(`
                    business_id,
                    business_name,
                    category,
                    logo_url,
                    cover_url,
                    latitude,
                    longitude,
                    reviews (rating),
                    services (price)
                `);

            if (error) throw error;

            const formattedBusinesses: Business[] = data.map((b: any) => {
                // Calculate average rating
                const ratings = b.reviews?.map((r: any) => r.rating) || [];
                const avgRating = ratings.length
                    ? ratings.reduce((a: number, c: number) => a + c, 0) / ratings.length
                    : 0;

                // Calculate price level
                const prices = b.services?.map((s: any) => Number(s.price)) || [];
                const avgPrice = prices.length
                    ? prices.reduce((a: number, c: number) => a + c, 0) / prices.length
                    : 0;
                let priceLevel = '$';
                if (avgPrice > 50) priceLevel = '$$';
                if (avgPrice > 100) priceLevel = '$$$';

                // Calculate distance
                let distance = 'N/A';
                if (b.latitude && b.longitude) {
                    if (userLocation) {
                        const d = calculateDistance(
                            userLocation.lat,
                            userLocation.lng,
                            b.latitude,
                            b.longitude
                        );
                        distance = `${d.toFixed(1)} km`;
                    }
                }

                return {
                    id: b.business_id,
                    name: b.business_name,
                    category: b.category || 'Uncategorized',
                    rating: Number(avgRating.toFixed(1)),
                    reviews: b.reviews?.length || 0,
                    distance,
                    status: 'open',
                    image: getBusinessImage(b),
                    price: priceLevel,
                };
            });

            setBusinesses(formattedBusinesses);
        } catch (err: any) {
            console.error('Error fetching businesses:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
        const R = 6371; // Radius of the earth in km
        const dLat = deg2rad(lat2 - lat1);
        const dLon = deg2rad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    };

    const deg2rad = (deg: number) => {
        return deg * (Math.PI / 180);
    };

    return { businesses, isLoading, error };
};
