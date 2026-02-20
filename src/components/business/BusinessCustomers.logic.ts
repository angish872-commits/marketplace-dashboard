import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface Customer {
    user_id: number;
    full_name: string;
    email: string;
    created_at: string;
    totalBookings?: number;
    totalSpent?: number;
    lastVisit?: string;
}

export const useBusinessCustomers = (businessId?: number) => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<'name' | 'bookings' | 'spent' | 'recent'>('recent');

    useEffect(() => {
        if (!businessId) {
            setIsLoading(false);
            return;
        }

        fetchCustomers();
    }, [businessId, sortBy]);

    const fetchCustomers = async () => {
        try {
            setIsLoading(true);
            setError(null);

            // Fetch all bookings for this business with customer info
            const { data: bookings, error: bookingsError } = await supabase
                .from('bookings')
                .select(`
                    customer_id,
                    created_at,
                    scheduled_at,
                    customer:users!customer_id (
                        user_id,
                        full_name,
                        email,
                        created_at
                    ),
                    service:services!service_id (
                        price
                    )
                `)
                .eq('business_id', businessId);

            if (bookingsError) throw bookingsError;

            // Group by customer and calculate stats
            const customerMap = new Map<number, Customer>();

            bookings?.forEach((booking) => {
                const customerId = booking.customer_id;
                const customer = booking.customer as any;
                const service = booking.service as any;

                if (!customer) return;

                if (!customerMap.has(customerId)) {
                    customerMap.set(customerId, {
                        user_id: customer.user_id,
                        full_name: customer.full_name || 'Unknown',
                        email: customer.email,
                        created_at: customer.created_at,
                        totalBookings: 0,
                        totalSpent: 0,
                        lastVisit: booking.scheduled_at,
                    });
                }

                const customerData = customerMap.get(customerId)!;
                customerData.totalBookings = (customerData.totalBookings || 0) + 1;
                customerData.totalSpent = (customerData.totalSpent || 0) + (Number(service?.price) || 0);

                // Update last visit if this booking is more recent
                if (new Date(booking.scheduled_at) > new Date(customerData.lastVisit || 0)) {
                    customerData.lastVisit = booking.scheduled_at;
                }
            });

            let customersArray = Array.from(customerMap.values());

            // Sort customers
            customersArray = sortCustomers(customersArray, sortBy);

            setCustomers(customersArray);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch customers');
            console.error('Customers fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const sortCustomers = (customers: Customer[], sortBy: string) => {
        switch (sortBy) {
            case 'name':
                return customers.sort((a, b) => a.full_name.localeCompare(b.full_name));
            case 'bookings':
                return customers.sort((a, b) => (b.totalBookings || 0) - (a.totalBookings || 0));
            case 'spent':
                return customers.sort((a, b) => (b.totalSpent || 0) - (a.totalSpent || 0));
            case 'recent':
                return customers.sort((a, b) => {
                    const dateA = new Date(a.lastVisit || 0);
                    const dateB = new Date(b.lastVisit || 0);
                    return dateB.getTime() - dateA.getTime();
                });
            default:
                return customers;
        }
    };

    const filteredCustomers = customers.filter((customer) => {
        if (!searchQuery) return true;

        const query = searchQuery.toLowerCase();
        return (
            customer.full_name.toLowerCase().includes(query) ||
            customer.email.toLowerCase().includes(query)
        );
    });

    return {
        customers: filteredCustomers,
        isLoading,
        error,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        refetch: fetchCustomers,
    };
};
