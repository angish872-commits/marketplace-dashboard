export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      availability_slots: {
        Row: {
          end_time: string
          held_by_user_id: number | null
          hold_expires_at: string | null
          resource_id: number | null
          slot_id: number
          start_time: string
          status: string | null
        }
        Insert: {
          end_time: string
          held_by_user_id?: number | null
          hold_expires_at?: string | null
          resource_id?: number | null
          slot_id?: number
          start_time: string
          status?: string | null
        }
        Update: {
          end_time?: string
          held_by_user_id?: number | null
          hold_expires_at?: string | null
          resource_id?: number | null
          slot_id?: number
          start_time?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "availability_slots_held_by_user_id_fkey"
            columns: ["held_by_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "availability_slots_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["resource_id"]
          },
        ]
      }
      booking_contracts: {
        Row: {
          booking_id: number | null
          contract_id: number
          customer_payment_details_encrypted: string | null
          exchange_rate_source_id: number | null
          frozen_exchange_rate: number | null
          frozen_policy_json: Json | null
          signed_at: string | null
        }
        Insert: {
          booking_id?: number | null
          contract_id?: number
          customer_payment_details_encrypted?: string | null
          exchange_rate_source_id?: number | null
          frozen_exchange_rate?: number | null
          frozen_policy_json?: Json | null
          signed_at?: string | null
        }
        Update: {
          booking_id?: number | null
          contract_id?: number
          customer_payment_details_encrypted?: string | null
          exchange_rate_source_id?: number | null
          frozen_exchange_rate?: number | null
          frozen_policy_json?: Json | null
          signed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_contracts_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["booking_id"]
          },
          {
            foreignKeyName: "booking_contracts_exchange_rate_source_id_fkey"
            columns: ["exchange_rate_source_id"]
            isOneToOne: false
            referencedRelation: "exchange_rates"
            referencedColumns: ["rate_id"]
          },
        ]
      }
      booking_status_history: {
        Row: {
          booking_id: number | null
          changed_at: string | null
          from_status: string | null
          history_id: number
          to_status: string | null
        }
        Insert: {
          booking_id?: number | null
          changed_at?: string | null
          from_status?: string | null
          history_id?: number
          to_status?: string | null
        }
        Update: {
          booking_id?: number | null
          changed_at?: string | null
          from_status?: string | null
          history_id?: number
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_status_history_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["booking_id"]
          },
        ]
      }
      bookings: {
        Row: {
          booking_id: number
          business_id: number | null
          created_at: string | null
          customer_id: number | null
          scheduled_at: string | null
          service_id: number | null
          status: Database["public"]["Enums"]["booking_status"] | null
        }
        Insert: {
          booking_id?: number
          business_id?: number | null
          created_at?: string | null
          customer_id?: number | null
          scheduled_at?: string | null
          service_id?: number | null
          status?: Database["public"]["Enums"]["booking_status"] | null
        }
        Update: {
          booking_id?: number
          business_id?: number | null
          created_at?: string | null
          customer_id?: number | null
          scheduled_at?: string | null
          service_id?: number | null
          status?: Database["public"]["Enums"]["booking_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_dashboard_today"
            referencedColumns: ["business_id"]
          },
          {
            foreignKeyName: "bookings_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["business_id"]
          },
          {
            foreignKeyName: "bookings_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "bookings_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["service_id"]
          },
        ]
      }
      businesses: {
        Row: {
          business_id: number
          business_name: string
          category: string | null
          created_at: string | null
          latitude: number | null
          longitude: number | null
          owner_id: number | null
          theme_settings: Json | null
        }
        Insert: {
          business_id?: number
          business_name: string
          category?: string | null
          created_at?: string | null
          latitude?: number | null
          longitude?: number | null
          owner_id?: number | null
          theme_settings?: Json | null
        }
        Update: {
          business_id?: number
          business_name?: string
          category?: string | null
          created_at?: string | null
          latitude?: number | null
          longitude?: number | null
          owner_id?: number | null
          theme_settings?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "businesses_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      disputes: {
        Row: {
          booking_id: number | null
          created_at: string | null
          dispute_id: number
          raised_by_id: number | null
          reason: string | null
          status: string | null
        }
        Insert: {
          booking_id?: number | null
          created_at?: string | null
          dispute_id?: number
          raised_by_id?: number | null
          reason?: string | null
          status?: string | null
        }
        Update: {
          booking_id?: number | null
          created_at?: string | null
          dispute_id?: number
          raised_by_id?: number | null
          reason?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "disputes_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["booking_id"]
          },
          {
            foreignKeyName: "disputes_raised_by_id_fkey"
            columns: ["raised_by_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      exchange_rates: {
        Row: {
          effective_from: string | null
          effective_until: string | null
          from_currency: string
          rate: number
          rate_id: number
          to_currency: string
        }
        Insert: {
          effective_from?: string | null
          effective_until?: string | null
          from_currency: string
          rate: number
          rate_id?: number
          to_currency: string
        }
        Update: {
          effective_from?: string | null
          effective_until?: string | null
          from_currency?: string
          rate?: number
          rate_id?: number
          to_currency?: string
        }
        Relationships: []
      }
      ledger_entries: {
        Row: {
          amount: number
          booking_id: number | null
          created_at: string | null
          entry_id: number
          idempotency_key: string | null
          transaction_type: string
          wallet_id: number | null
        }
        Insert: {
          amount: number
          booking_id?: number | null
          created_at?: string | null
          entry_id?: number
          idempotency_key?: string | null
          transaction_type: string
          wallet_id?: number | null
        }
        Update: {
          amount?: number
          booking_id?: number | null
          created_at?: string | null
          entry_id?: number
          idempotency_key?: string | null
          transaction_type?: string
          wallet_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ledger_entries_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["booking_id"]
          },
          {
            foreignKeyName: "ledger_entries_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["wallet_id"]
          },
        ]
      }
      payout_batches: {
        Row: {
          batch_id: number
          business_id: number | null
          created_at: string | null
          scheduled_for: string | null
          status: string | null
          total_amount: number | null
        }
        Insert: {
          batch_id?: number
          business_id?: number | null
          created_at?: string | null
          scheduled_for?: string | null
          status?: string | null
          total_amount?: number | null
        }
        Update: {
          batch_id?: number
          business_id?: number | null
          created_at?: string | null
          scheduled_for?: string | null
          status?: string | null
          total_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "payout_batches_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_dashboard_today"
            referencedColumns: ["business_id"]
          },
          {
            foreignKeyName: "payout_batches_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["business_id"]
          },
        ]
      }
      policies: {
        Row: {
          business_id: number | null
          name: string
          policy_id: number
          rules_json: Json
          version: number | null
        }
        Insert: {
          business_id?: number | null
          name: string
          policy_id?: number
          rules_json: Json
          version?: number | null
        }
        Update: {
          business_id?: number | null
          name?: string
          policy_id?: number
          rules_json?: Json
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "policies_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_dashboard_today"
            referencedColumns: ["business_id"]
          },
          {
            foreignKeyName: "policies_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["business_id"]
          },
        ]
      }
      policy_decisions: {
        Row: {
          booking_id: number | null
          decision_id: number
          evaluated_at: string | null
          input_data: Json | null
          outcome_json: Json | null
        }
        Insert: {
          booking_id?: number | null
          decision_id?: number
          evaluated_at?: string | null
          input_data?: Json | null
          outcome_json?: Json | null
        }
        Update: {
          booking_id?: number | null
          decision_id?: number
          evaluated_at?: string | null
          input_data?: Json | null
          outcome_json?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "policy_decisions_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["booking_id"]
          },
        ]
      }
      rate_limits: {
        Row: {
          action: string | null
          identifier: string
          limiter_id: number
          request_count: number | null
          window_start: string | null
        }
        Insert: {
          action?: string | null
          identifier: string
          limiter_id?: number
          request_count?: number | null
          window_start?: string | null
        }
        Update: {
          action?: string | null
          identifier?: string
          limiter_id?: number
          request_count?: number | null
          window_start?: string | null
        }
        Relationships: []
      }
      resources: {
        Row: {
          business_id: number | null
          capacity: number | null
          name: string
          resource_id: number
          type: string | null
          version_lock: number | null
        }
        Insert: {
          business_id?: number | null
          capacity?: number | null
          name: string
          resource_id?: number
          type?: string | null
          version_lock?: number | null
        }
        Update: {
          business_id?: number | null
          capacity?: number | null
          name?: string
          resource_id?: number
          type?: string | null
          version_lock?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "resources_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_dashboard_today"
            referencedColumns: ["business_id"]
          },
          {
            foreignKeyName: "resources_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["business_id"]
          },
        ]
      }
      reviews: {
        Row: {
          booking_id: number | null
          business_id: number | null
          comment: string | null
          created_at: string | null
          customer_id: number | null
          rating: number | null
          review_id: number
        }
        Insert: {
          booking_id?: number | null
          business_id?: number | null
          comment?: string | null
          created_at?: string | null
          customer_id?: number | null
          rating?: number | null
          review_id?: number
        }
        Update: {
          booking_id?: number | null
          business_id?: number | null
          comment?: string | null
          created_at?: string | null
          customer_id?: number | null
          rating?: number | null
          review_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "reviews_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["booking_id"]
          },
          {
            foreignKeyName: "reviews_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_dashboard_today"
            referencedColumns: ["business_id"]
          },
          {
            foreignKeyName: "reviews_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["business_id"]
          },
          {
            foreignKeyName: "reviews_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      services: {
        Row: {
          buffer_time_minutes: number | null
          business_id: number | null
          created_at: string | null
          demo_url: string | null
          duration_minutes: number
          image_urls: string[] | null
          name: string
          price: number
          service_id: number
        }
        Insert: {
          buffer_time_minutes?: number | null
          business_id?: number | null
          created_at?: string | null
          demo_url?: string | null
          duration_minutes: number
          image_urls?: string[] | null
          name: string
          price: number
          service_id?: number
        }
        Update: {
          buffer_time_minutes?: number | null
          business_id?: number | null
          created_at?: string | null
          demo_url?: string | null
          duration_minutes?: number
          image_urls?: string[] | null
          name?: string
          price?: number
          service_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "services_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_dashboard_today"
            referencedColumns: ["business_id"]
          },
          {
            foreignKeyName: "services_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["business_id"]
          },
        ]
      }
      slow_queries: {
        Row: {
          executed_at: string | null
          execution_time_ms: number | null
          query_id: number
          query_text: string | null
        }
        Insert: {
          executed_at?: string | null
          execution_time_ms?: number | null
          query_id?: number
          query_text?: string | null
        }
        Update: {
          executed_at?: string | null
          execution_time_ms?: number | null
          query_id?: number
          query_text?: string | null
        }
        Relationships: []
      }
      staff_members: {
        Row: {
          business_id: number | null
          created_at: string | null
          name: string
          specialty: string | null
          staff_id: number
        }
        Insert: {
          business_id?: number | null
          created_at?: string | null
          name: string
          specialty?: string | null
          staff_id?: number
        }
        Update: {
          business_id?: number | null
          created_at?: string | null
          name?: string
          specialty?: string | null
          staff_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "staff_members_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business_dashboard_today"
            referencedColumns: ["business_id"]
          },
          {
            foreignKeyName: "staff_members_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["business_id"]
          },
        ]
      }
      system_events: {
        Row: {
          created_at: string | null
          event_id: number
          event_type: string
          payload: Json | null
          severity: string | null
        }
        Insert: {
          created_at?: string | null
          event_id?: number
          event_type: string
          payload?: Json | null
          severity?: string | null
        }
        Update: {
          created_at?: string | null
          event_id?: number
          event_type?: string
          payload?: Json | null
          severity?: string | null
        }
        Relationships: []
      }
      users: {
        Row: {
          created_at: string | null
          date_of_birth: string | null
          email: string | null
          full_name: string | null
          gender: string | null
          membership_tier: Database["public"]["Enums"]["membership_tier"] | null
          password_hash: string | null
          role: Database["public"]["Enums"]["user_role"] | null
          user_id: number
        }
        Insert: {
          created_at?: string | null
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          gender?: string | null
          membership_tier?:
            | Database["public"]["Enums"]["membership_tier"]
            | null
          password_hash?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          user_id?: number
        }
        Update: {
          created_at?: string | null
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          gender?: string | null
          membership_tier?:
            | Database["public"]["Enums"]["membership_tier"]
            | null
          password_hash?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          user_id?: number
        }
        Relationships: []
      }
      wallets: {
        Row: {
          created_at: string | null
          currency_code: string | null
          is_frozen: boolean | null
          last_reconciled_at: string | null
          last_reconciled_balance: number | null
          owner_user_id: number | null
          version: number | null
          wallet_id: number
        }
        Insert: {
          created_at?: string | null
          currency_code?: string | null
          is_frozen?: boolean | null
          last_reconciled_at?: string | null
          last_reconciled_balance?: number | null
          owner_user_id?: number | null
          version?: number | null
          wallet_id?: number
        }
        Update: {
          created_at?: string | null
          currency_code?: string | null
          is_frozen?: boolean | null
          last_reconciled_at?: string | null
          last_reconciled_balance?: number | null
          owner_user_id?: number | null
          version?: number | null
          wallet_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "wallets_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
    }
    Views: {
      business_dashboard_today: {
        Row: {
          business_id: number | null
          revenue: number | null
          total_bookings: number | null
        }
        Relationships: []
      }
      suspicious_activity: {
        Row: {
          attempts: number | null
          customer_id: number | null
          wallets_used: number | null
        }
        Relationships: [
          {
            foreignKeyName: "wallets_owner_user_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      booking_status:
        | "pending"
        | "confirmed"
        | "completed"
        | "cancelled"
        | "disputed"
      membership_tier: "standard" | "premium" | "vip"
      user_role: "customer" | "business" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      booking_status: [
        "pending",
        "confirmed",
        "completed",
        "cancelled",
        "disputed",
      ],
      membership_tier: ["standard", "premium", "vip"],
      user_role: ["customer", "business", "admin"],
    },
  },
} as const
