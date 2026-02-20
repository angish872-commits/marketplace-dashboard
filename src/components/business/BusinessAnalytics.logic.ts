import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface AnalyticsData {
    totalRevenue: number;
    totalBookings: number;
    averageRating: number;
    customerRetention: number;
    revenueByMonth: { month: string; revenue: number }[];
    topServices: { name: string; bookings: number; revenue: number }[];
}

export const useBusinessAnalytics = (businessId?: number) => {
    const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');

    useEffect(() => {
        if (!businessId) {
            setIsLoading(false);
            return;
        }

        fetchAnalytics();
    }, [businessId, dateRange]);

    const fetchAnalytics = async () => {
        try {
            setIsLoading(true);
            setError(null);

            // Calculate date range
            const endDate = new Date();
            const startDate = new Date();
            const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90;
            startDate.setDate(startDate.getDate() - days);

            // Fetch bookings for analytics
            const { data: bookings, error: bookingsError } = await supabase
                .from('bookings')
                .select(`
                    booking_id,
                    created_at,
                    service_id,
                    services!service_id (
                        name,
                        price
                    )
                `)
                .eq('business_id', businessId)
                .gte('created_at', startDate.toISOString())
                .lte('created_at', endDate.toISOString());

            if (bookingsError) throw bookingsError;

            // Fetch reviews for rating
            const { data: reviews, error: reviewsError } = await supabase
                .from('reviews')
                .select('rating')
                .eq('business_id', businessId);

            if (reviewsError) throw reviewsError;

            // Calculate analytics
            const totalRevenue = bookings?.reduce((sum, booking) => {
                const service = booking.services as any;
                return sum + (Number(service?.price) || 0);
            }, 0) || 0;

            const totalBookings = bookings?.length || 0;

            const averageRating = reviews && reviews.length > 0
                ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
                : 0;

            // Group revenue by month
            const revenueByMonth = groupRevenueByMonth(bookings || []);

            // Calculate top services
            const topServices = calculateTopServices(bookings || []);

            setAnalytics({
                totalRevenue,
                totalBookings,
                averageRating,
                customerRetention: 0, // TODO: Implement retention calculation
                revenueByMonth,
                topServices,
            });
        } catch (err: any) {
            setError(err.message || 'Failed to fetch analytics');
            console.error('Analytics fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const groupRevenueByMonth = (bookings: any[]) => {
        const monthlyRevenue: { [key: string]: number } = {};

        bookings.forEach((booking) => {
            const date = new Date(booking.created_at);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            const service = booking.services as any;
            const revenue = Number(service?.price) || 0;

            monthlyRevenue[monthKey] = (monthlyRevenue[monthKey] || 0) + revenue;
        });

        return Object.entries(monthlyRevenue)
            .map(([month, revenue]) => ({ month, revenue }))
            .sort((a, b) => a.month.localeCompare(b.month));
    };

    const calculateTopServices = (bookings: any[]) => {
        const serviceStats: { [key: string]: { bookings: number; revenue: number } } = {};

        bookings.forEach((booking) => {
            const service = booking.services as any;
            const serviceName = service?.name || 'Unknown';
            const price = Number(service?.price) || 0;

            if (!serviceStats[serviceName]) {
                serviceStats[serviceName] = { bookings: 0, revenue: 0 };
            }

            serviceStats[serviceName].bookings += 1;
            serviceStats[serviceName].revenue += price;
        });

        return Object.entries(serviceStats)
            .map(([name, stats]) => ({ name, ...stats }))
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 5);
    };

    return {
        analytics,
        isLoading,
        error,
        dateRange,
        setDateRange,
        refetch: fetchAnalytics,
    };
};
