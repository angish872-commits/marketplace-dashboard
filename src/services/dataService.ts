
import { supabase } from '../lib/supabase/client';
import type { Booking, Business, Service, User, UserRole } from '../types/models/types';

export class DataService {

    // --- USERS ---
    static async getPrototypeUser(role: UserRole = 'customer'): Promise<User | null> {
        // Map 'business_owner' to 'business' for DB if necessary, or usage
        const dbRole = role === 'business_owner' ? 'business' : role;
        const email = role === 'business' || role === 'business_owner' ? 'business@demo.com' : (role === 'admin' ? 'admin@demo.com' : 'customer@demo.com');

        const { data: existingUser } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();

        if (existingUser) return existingUser as any as User;

        const { data: newUser, error } = await supabase
            .from('users')
            .insert({
                email,
                full_name: role === 'business' || role === 'business_owner' ? 'Business Demo User' : (role === 'admin' ? 'Admin User' : 'Customer Demo'),
                role: dbRole,
                membership_tier: 'premium'
            })
            .select()
            .single();

        if (error) console.error("Error creating user:", error);
        return newUser as any as User;
    }

    static async getUserById(userId: number): Promise<User | null> {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('user_id', userId)
            .single();

        if (error) {
            console.error("Error fetching user by ID:", error);
            return null;
        }
        return data as any as User;
    }

    static async getAllUsers(): Promise<User[]> {
        const { data, error } = await supabase.from('users').select('*');
        if (error) console.error(error);
        return (data || []) as any as User[];
    }

    // --- BUSINESS ---
    static async getBusinessByOwner(userId: number): Promise<Business | null> {
        const { data, error } = await supabase
            .from('businesses')
            .select('*')
            .eq('owner_id', userId)
            .single();

        if (error && error.code !== 'PGRST116') console.error('Error fetching business:', error);
        return data as any as Business;
    }

    static async createBusiness(ownerId: number): Promise<Business | null> {
        const { data, error } = await supabase
            .from('businesses')
            .insert({
                owner_id: ownerId,
                business_name: 'My Demo Business',
                category: 'Salon',
                latitude: 0,
                longitude: 0,
                theme_settings: {}
            })
            .select()
            .single();

        if (error) console.error(error);
        return data as any as Business;
    }

    static async getAllBusinesses(): Promise<Business[]> {
        const { data, error } = await supabase.from('businesses').select('*');
        if (error) console.error(error);
        return (data || []) as any as Business[];
    }

    static async getBusinessStats(businessId: number): Promise<{ total_bookings: number; revenue: number }> {
        // Try to get from materialized view
        const { data } = await supabase
            .from('business_dashboard_today')
            .select('*')
            .eq('business_id', businessId)
            .single();

        if (data) return data as any as { total_bookings: number; revenue: number };

        // Fallback or empty if not found
        return { total_bookings: 0, revenue: 0 };
    }

    // --- SERVICES ---
    static async getServicesForBusiness(businessId: number): Promise<Service[]> {
        const { data, error } = await supabase
            .from('services')
            .select('*')
            .eq('business_id', businessId);

        if (error) console.error(error);
        return (data || []) as any as Service[];
    }

    static async createService(service: Omit<Service, 'service_id' | 'created_at'>): Promise<Service | null> {
        const { data, error } = await supabase
            .from('services')
            .insert(service)
            .select()
            .single();

        if (error) console.error(error);
        return data as any as Service;
    }

    // --- BOOKINGS ---
    static async getCustomerBookings(userId: number): Promise<Booking[]> {
        const { data, error } = await supabase
            .from('bookings')
            .select(`
        *,
        businesses ( business_name, category ),
        services ( name, price, duration_minutes )
      `)
            .eq('customer_id', userId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching bookings:', error);
            return [];
        }
        return data as any as Booking[];
    }

    static async getBusinessBookings(businessId: number): Promise<Booking[]> {
        const { data, error } = await supabase
            .from('bookings')
            .select(`
        *,
        users ( full_name, email ),
        services ( name, price )
      `)
            .eq('business_id', businessId)
            .order('created_at', { ascending: false });

        if (error) console.error(error);
        return (data || []) as any as Booking[];
    }


    static async createBooking(
        userId: number,
        businessId: number,
        serviceId: number
    ): Promise<Booking | null> {
        const { data, error } = await supabase
            .from('bookings')
            .insert({
                customer_id: userId,
                business_id: businessId,
                service_id: serviceId,
                status: 'confirmed'
            })
            .select()
            .single();

        if (error) {
            console.error('Error creating booking:', error);
            return null;
        }
        return data as any as Booking;
    }

    // --- EXPLORE ---
    static async getFeaturedBusinesses(): Promise<Business[]> {
        const { data, error } = await supabase
            .from('businesses')
            .select('*')
            .limit(10);

        if (error) console.error(error);
        return (data || []) as any as Business[];
    }
}
