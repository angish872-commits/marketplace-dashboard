import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface AvailabilitySlot {
    slot_id: number;
    resource_id: number;
    start_time: string;
    end_time: string;
    status: 'available' | 'booked' | 'blocked';
    held_by_user_id: number | null;
    hold_expires_at: string | null;
}

export interface CalendarEvent {
    id: number;
    title: string;
    start: Date;
    end: Date;
    type: 'booking' | 'blocked';
    customer?: string;
}

export const useBusinessCalendar = (businessId?: number) => {
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');

    useEffect(() => {
        if (!businessId) {
            setIsLoading(false);
            return;
        }

        fetchCalendarData();
    }, [businessId, selectedDate, viewMode]);

    const fetchCalendarData = async () => {
        try {
            setIsLoading(true);
            setError(null);

            // Calculate date range based on view mode
            const { startDate, endDate } = getDateRange(selectedDate, viewMode);

            // Fetch bookings for the date range
            const { data: bookings, error: bookingsError } = await supabase
                .from('bookings')
                .select(`
                    booking_id,
                    scheduled_at,
                    status,
                    customer:users!customer_id (full_name),
                    service:services!service_id (name, duration_minutes)
                `)
                .eq('business_id', businessId)
                .gte('scheduled_at', startDate.toISOString())
                .lte('scheduled_at', endDate.toISOString())
                .order('scheduled_at', { ascending: true });

            if (bookingsError) throw bookingsError;

            // Transform bookings into calendar events
            const calendarEvents: CalendarEvent[] = bookings?.map(booking => {
                const start = new Date(booking.scheduled_at);
                const end = new Date(start);
                const service = booking.service as any;
                const customer = booking.customer as any;
                end.setMinutes(end.getMinutes() + (service?.duration_minutes || 60));

                return {
                    id: booking.booking_id,
                    title: `${customer?.full_name || 'Unknown'} - ${service?.name || 'Service'}`,
                    start,
                    end,
                    type: 'booking' as const,
                    customer: customer?.full_name,
                };
            }) || [];

            setEvents(calendarEvents);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch calendar data');
            console.error('Calendar fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const getDateRange = (date: Date, mode: 'day' | 'week' | 'month') => {
        const startDate = new Date(date);
        const endDate = new Date(date);

        switch (mode) {
            case 'day':
                startDate.setHours(0, 0, 0, 0);
                endDate.setHours(23, 59, 59, 999);
                break;
            case 'week':
                const dayOfWeek = startDate.getDay();
                startDate.setDate(startDate.getDate() - dayOfWeek);
                startDate.setHours(0, 0, 0, 0);
                endDate.setDate(startDate.getDate() + 6);
                endDate.setHours(23, 59, 59, 999);
                break;
            case 'month':
                startDate.setDate(1);
                startDate.setHours(0, 0, 0, 0);
                endDate.setMonth(endDate.getMonth() + 1, 0);
                endDate.setHours(23, 59, 59, 999);
                break;
        }

        return { startDate, endDate };
    };

    const navigateDate = (direction: 'prev' | 'next') => {
        const newDate = new Date(selectedDate);

        switch (viewMode) {
            case 'day':
                newDate.setDate(newDate.getDate() + (direction === 'next' ? 1 : -1));
                break;
            case 'week':
                newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
                break;
            case 'month':
                newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
                break;
        }

        setSelectedDate(newDate);
    };

    return {
        events,
        selectedDate,
        setSelectedDate,
        viewMode,
        setViewMode,
        isLoading,
        error,
        navigateDate,
        refetch: fetchCalendarData,
    };
};
