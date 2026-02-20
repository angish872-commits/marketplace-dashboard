// Consolidated Type Definitions

export type UserRole = 'customer' | 'business' | 'admin' | 'business_owner'; // 'business_owner' added for compatibility
export type MembershipTier = 'standard' | 'premium' | 'vip';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'disputed';
export type TransactionType = 'deposit' | 'withdrawal' | 'payment' | 'refund';

export interface User {
    user_id: number; // Keeping as number to match SERIAL in schema.sql. If migrating to UUID, this needs change throughout.
    email: string;
    full_name: string;
    role: UserRole;
    membership_tier: MembershipTier;
    created_at: string;
}

export interface Business {
    business_id: number;
    owner_id: number;
    business_name: string;
    category: string;
    latitude: number;
    longitude: number;
    theme_settings: any;
    created_at: string;
}

export interface Service {
    service_id: number;
    business_id: number;
    name: string;
    duration_minutes: number;
    buffer_time_minutes: number;
    price: number;
    description?: string; // Added from schema.ts
    created_at: string;
}

export interface Booking {
    booking_id: number;
    customer_id: number;
    business_id: number;
    service_id: number;
    status: BookingStatus;
    scheduled_at?: string; // Added from schema.ts
    created_at: string;
    // Joins
    businesses?: Business;
    services?: Service;
    // Allow for alternative join alias if needed (though we should standardize)
    business?: Business;
    service?: Service;
    customer?: User;
    users?: User;
}

export interface Wallet {
    wallet_id: number;
    owner_user_id: number;
    currency_code: string;
    is_frozen: boolean;
    last_reconciled_balance: number;
    version: number;
    // Fields from schema.ts compatibility
    balance?: number;
}

export interface Transaction { // Added from schema.ts
    entry_id: number;
    wallet_id: number;
    amount: number;
    transaction_type: TransactionType;
    description?: string;
    created_at: string;
}

export interface Message {
    id: number;
    sender_id: number;
    receiver_id: number;
    content: string;
    created_at: string;
    is_read: boolean;
}
