import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface OverviewStats {
    todayBookings: number;
    todayRevenue: number;
    totalCustomers: number;
    completionRate: number;
}

export interface UpcomingBooking {
    booking_id: number;
    scheduled_at: string;
    customer_name: string;
    service_name: string;
    status: string;
}

export const useBusinessOverview = (businessId?: number) => {
    const [stats, setStats] = useState<OverviewStats>({
        todayBookings: 0,
        todayRevenue: 0,
        totalCustomers: 0,
        completionRate: 0,
    });
    const [upcomingBookings, setUpcomingBookings] = useState<UpcomingBooking[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!businessId) {
            setIsLoading(false);
            return;
        }

        fetchOverviewData();
    }, [businessId]);

    const fetchOverviewData = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);

            // Fetch today's bookings
            const { data: todayBookingsData, error: todayError } = await supabase
                .from('bookings')
                .select(`
                    booking_id,
                    status,
                    services (price)
                `)
                .eq('business_id', businessId)
                .gte('scheduled_at', today.toISOString())
                .lt('scheduled_at', tomorrow.toISOString());

            if (todayError) throw todayError;

            // Calculate today's stats
            const todayBookings = todayBookingsData?.length || 0;
            const todayRevenue = todayBookingsData?.reduce((sum, booking) => {
                const service = booking.services as any;
                return sum + (Number(service?.price) || 0);
            }, 0) || 0;

            // Fetch total customers
            const { count: customersCount, error: customersError } = await supabase
                .from('bookings')
                .select('customer_id', { count: 'exact', head: true })
                .eq('business_id', businessId);

            if (customersError) throw customersError;

            // Fetch completion rate (last 30 days)
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

            const { data: recentBookings, error: recentError } = await supabase
                .from('bookings')
                .select('status')
                .eq('business_id', businessId)
                .gte('created_at', thirtyDaysAgo.toISOString());

            if (recentError) throw recentError;

            const completedBookings = recentBookings?.filter(b => b.status === 'completed').length || 0;
            const totalRecentBookings = recentBookings?.length || 0;
            const completionRate = totalRecentBookings > 0
                ? (completedBookings / totalRecentBookings) * 100
                : 0;

            // Fetch upcoming bookings
            const { data: upcoming, error: upcomingError } = await supabase
                .from('bookings')
                .select(`
                    booking_id,
                    scheduled_at,
                    status,
                    customer:users!customer_id (full_name),
                    service:services!service_id (name)
                `)
                .eq('business_id', businessId)
                .gte('scheduled_at', new Date().toISOString())
                .order('scheduled_at', { ascending: true })
                .limit(5);

            if (upcomingError) throw upcomingError;

            setStats({
                todayBookings,
                todayRevenue,
                totalCustomers: customersCount || 0,
                completionRate: Math.round(completionRate),
            });

            setUpcomingBookings(
                upcoming?.map(b => {
                    const customer = b.customer as any;
                    const service = b.service as any;
                    return {
                        booking_id: b.booking_id,
                        scheduled_at: b.scheduled_at,
                        customer_name: customer?.full_name || 'Unknown',
                        service_name: service?.name || 'Unknown',
                        status: b.status,
                    };
                }) || []
            );
        } catch (err: any) {
            setError(err.message || 'Failed to fetch overview data');
            console.error('Overview fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        stats,
        upcomingBookings,
        isLoading,
        error,
        refetch: fetchOverviewData,
    };
};
