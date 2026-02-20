import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export interface Service {
    service_id: number;
    business_id: number;
    name: string;
    duration_minutes: number;
    buffer_time_minutes: number;
    price: number;
    created_at: string;
    category?: string;
    bookings?: number;
    rating?: number;
    demo_url?: string;
    image_urls?: string[];
}

export const useBusinessServices = (businessId?: number) => {
    const [services, setServices] = useState<Service[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [previewService, setPreviewService] = useState<Service | null>(null);

    useEffect(() => {
        if (!businessId) {
            setIsLoading(false);
            return;
        }

        fetchServices();
    }, [businessId]);

    const fetchServices = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const { data, error: fetchError } = await supabase
                .from('services')
                .select('*')
                .eq('business_id', businessId)
                .order('created_at', { ascending: false });

            if (fetchError) throw fetchError;

            setServices(data || []);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch services');
            console.error('Services fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const addService = async (serviceData: Omit<Service, 'service_id' | 'created_at' | 'business_id'>) => {
        try {
            setError(null);

            const { data, error: insertError } = await supabase
                .from('services')
                .insert([{ ...serviceData, business_id: businessId }])
                .select()
                .single();

            if (insertError) throw insertError;

            setServices((prev) => [data, ...prev]);
            return { success: true, data };
        } catch (err: any) {
            setError(err.message || 'Failed to add service');
            console.error('Add service error:', err);
            return { success: false, error: err.message };
        }
    };

    const updateService = async (serviceId: number, updates: Partial<Service>) => {
        try {
            setError(null);

            const { data, error: updateError } = await supabase
                .from('services')
                .update(updates)
                .eq('service_id', serviceId)
                .select()
                .single();

            if (updateError) throw updateError;

            setServices((prev) =>
                prev.map((service) => (service.service_id === serviceId ? data : service))
            );
            return { success: true, data };
        } catch (err: any) {
            setError(err.message || 'Failed to update service');
            console.error('Update service error:', err);
            return { success: false, error: err.message };
        }
    };

    const deleteService = async (serviceId: number) => {
        try {
            setError(null);

            const { error: deleteError } = await supabase
                .from('services')
                .delete()
                .eq('service_id', serviceId);

            if (deleteError) throw deleteError;

            setServices((prev) => prev.filter((service) => service.service_id !== serviceId));
            return { success: true };
        } catch (err: any) {
            setError(err.message || 'Failed to delete service');
            console.error('Delete service error:', err);
            return { success: false, error: err.message };
        }
    };

    const uploadServiceImage = async (file: File) => {
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${businessId}/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('service-images')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('service-images')
                .getPublicUrl(filePath);

            return { success: true, url: publicUrl };
        } catch (err: any) {
            console.error('Error uploading image:', err);
            return { success: false, error: err.message };
        }
    };

    return {
        services,
        isLoading,
        error,
        previewService,
        setPreviewService, // Expose setter for preview mode
        addService,
        updateService,
        deleteService,
        uploadServiceImage,
        refetch: fetchServices,
    };
};
