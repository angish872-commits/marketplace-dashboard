import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface Booking {
    booking_id: number;
    customer_id: number;
    business_id: number;
    service_id: number;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'disputed';
    created_at: string;
    scheduled_at: string;
    customer?: {
        full_name: string;
        email: string;
    };
    service?: {
        name: string;
        price: number;
        duration_minutes: number;
    };
}

export const useBusinessBookings = (businessId?: number) => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (!businessId) {
            setIsLoading(false);
            return;
        }

        fetchBookings();
    }, [businessId, statusFilter]);

    const fetchBookings = async () => {
        try {
            setIsLoading(true);
            setError(null);

            let query = supabase
                .from('bookings')
                .select(`
                    *,
                    customer:users!customer_id (
                        full_name,
                        email
                    ),
                    service:services!service_id (
                        name,
                        price,
                        duration_minutes
                    )
                `)
                .eq('business_id', businessId)
                .order('scheduled_at', { ascending: false });

            if (statusFilter !== 'all') {
                query = query.eq('status', statusFilter);
            }

            const { data, error: fetchError } = await query;

            if (fetchError) throw fetchError;

            setBookings(data || []);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch bookings');
            console.error('Bookings fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const updateBookingStatus = async (
        bookingId: number,
        newStatus: Booking['status']
    ) => {
        try {
            setError(null);

            const { data, error: updateError } = await supabase
                .from('bookings')
                .update({ status: newStatus })
                .eq('booking_id', bookingId)
                .select()
                .single();

            if (updateError) throw updateError;

            setBookings((prev) =>
                prev.map((booking) =>
                    booking.booking_id === bookingId ? { ...booking, status: newStatus } : booking
                )
            );

            return { success: true, data };
        } catch (err: any) {
            setError(err.message || 'Failed to update booking status');
            console.error('Update booking error:', err);
            return { success: false, error: err.message };
        }
    };

    const filteredBookings = bookings.filter((booking) => {
        if (!searchQuery) return true;

        const query = searchQuery.toLowerCase();
        return (
            booking.customer?.full_name?.toLowerCase().includes(query) ||
            booking.customer?.email?.toLowerCase().includes(query) ||
            booking.service?.name?.toLowerCase().includes(query)
        );
    });

    return {
        bookings: filteredBookings,
        isLoading,
        error,
        statusFilter,
        setStatusFilter,
        searchQuery,
        setSearchQuery,
        updateBookingStatus,
        refetch: fetchBookings,
    };
};
