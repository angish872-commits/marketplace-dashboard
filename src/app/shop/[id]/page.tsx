'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/components/auth/AuthProvider';
import styles from './shoppage.module.css';
import { MapPin, Clock, Star, Calendar, ArrowLeft, Check, X } from 'lucide-react';
import Link from 'next/link';

interface Business {
    business_id: number; // Changed to number based on schema
    business_name: string;
    category: string;
    business_hours: any;
    // In a real app, we'd have image_url, description, etc.
    // We'll mock some display fields for now if columns don't exist
}

interface Service {
    service_id: number;
    name: string;
    duration_minutes: number;
    price: number;
    description?: string;
}

export default function ShopPage() {
    const params = useParams();
    const router = useRouter();
    const { user } = useAuth();

    const [business, setBusiness] = useState<Business | null>(null);
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Booking Modal State
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [bookingDate, setBookingDate] = useState('');
    const [bookingTime, setBookingTime] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [bookingSuccess, setBookingSuccess] = useState(false);

    useEffect(() => {
        if (params.id) {
            fetchBusinessData(params.id as string);
        }
    }, [params.id]);

    const fetchBusinessData = async (id: string) => {
        try {
            setLoading(true);

            // Fetch Business
            const { data: busData, error: busError } = await supabase
                .from('businesses')
                .select('*')
                .eq('business_id', id)
                .single();

            if (busError) throw busError;
            setBusiness(busData);

            // Fetch Services
            const { data: servData, error: servError } = await supabase
                .from('services')
                .select('*')
                .eq('business_id', id);

            if (servError) throw servError;
            setServices(servData || []);

        } catch (err: any) {
            console.error('Error fetching shop data:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleBookClick = (service: Service) => {
        if (!user) {
            // Redirect to login if not authenticated
            // We could add a returnUrl param here
            router.push('/auth/login');
            return;
        }
        setSelectedService(service);
        setBookingSuccess(false);
        setBookingDate('');
        setBookingTime('');
    };

    const handleConfirmBooking = async () => {
        if (!selectedService || !user || !business) return;
        if (!bookingDate || !bookingTime) {
            alert('Please select a date and time');
            return;
        }

        try {
            setIsSubmitting(true);

            // Combine date and time into a timestamp
            // Format: YYYY-MM-DDTHH:MM:SS
            const scheduledAt = `${bookingDate}T${bookingTime}:00`;

            const { data, error } = await supabase
                .from('bookings')
                .insert([
                    {
                        customer_id: user.user_id,
                        business_id: business.business_id,
                        service_id: selectedService.service_id,
                        status: 'pending',
                        scheduled_at: scheduledAt
                    }
                ])
                .select();

            if (error) throw error;

            setBookingSuccess(true);

            // Close modal after 2 seconds
            setTimeout(() => {
                setSelectedService(null);
                router.push('/customer/bookings');
            }, 2000);

        } catch (err: any) {
            console.error('Booking error:', err);
            alert('Failed to book: ' + err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className={styles.container} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
            </div>
        );
    }

    if (error || !business) {
        return (
            <div className={styles.container} style={{ textAlign: 'center', paddingTop: '4rem' }}>
                <h1 className="text-2xl font-bold text-red-500">Shop Not Found</h1>
                <p className="text-gray-400 mt-2">{error || "The business you're looking for doesn't exist."}</p>
                <Link href="/customer/dashboard" className="mt-4 inline-block text-indigo-400 hover:text-indigo-300">
                    ← Back to Dashboard
                </Link>
            </div>
        );
    }

    // Placeholder images based on category since we don't store them yet
    const getHeroImage = (cat: string) => {
        const c = cat.toLowerCase();
        if (c.includes('hair') || c.includes('barber')) return 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=2074';
        if (c.includes('spa') || c.includes('massage')) return 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2070';
        if (c.includes('nail')) return 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=1974';
        return 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2070'; // Default
    };

    return (
        <div className={styles.container}>
            {/* Hero Section */}
            <div
                className={styles.hero}
                style={{ backgroundImage: `url(${getHeroImage(business.category)})` }}
            >
                <div className={styles.heroOverlay}></div>
            </div>

            <div className={styles.contentWrapper}>
                <Link href="/customer/dashboard" className="inline-flex items-center gap-2 text-indigo-300 mb-4 hover:text-indigo-200 transition-colors">
                    <ArrowLeft size={16} /> Back to Explore
                </Link>

                {/* Business Header Card */}
                <div className={styles.headerCard}>
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className={styles.businessName}>{business.business_name}</h1>
                            <div className={styles.metaRow}>
                                <div className={styles.metaItem}>
                                    <MapPin size={16} />
                                    <span>Kathmandu, Nepal</span> {/* Hardcoded for now */}
                                </div>
                                <div className={styles.metaItem}>
                                    <Star size={16} className="text-yellow-500" />
                                    <span>4.8 (120 reviews)</span> {/* Hardcoded for now */}
                                </div>
                                <div className={styles.metaItem}>
                                    <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded text-xs font-semibold border border-green-500/30">
                                        OPEN NOW
                                    </span>
                                </div>
                            </div>
                            <p className="text-slate-400 max-w-2xl">
                                Experience premium service at {business.business_name}. We specialize in {business.category} needs
                                and provide a relaxing atmosphere for all our clients.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Services Section */}
                <div className={styles.servicesSection}>
                    <h2 className={styles.sectionTitle}>
                        Current Services ({services.length})
                    </h2>

                    {services.length === 0 ? (
                        <div className="text-center py-10 bg-slate-900/50 rounded-xl border border-dashed border-slate-700">
                            <p className="text-slate-500">No services listed yet.</p>
                        </div>
                    ) : (
                        <div className={styles.servicesGrid}>
                            {services.map((service) => (
                                <div key={service.service_id} className={styles.serviceCard}>
                                    <div>
                                        <h3 className={styles.serviceName}>{service.name}</h3>
                                        <div className={styles.serviceDuration}>
                                            <Clock size={14} />
                                            <span>{service.duration_minutes} mins</span>
                                        </div>
                                    </div>
                                    <div className={styles.cardFooter}>
                                        <span className={styles.price}>${service.price}</span>
                                        <button
                                            className={styles.bookBtn}
                                            onClick={() => handleBookClick(service)}
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Booking Modal */}
            {selectedService && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modalContent}>
                        <button
                            className={styles.closeBtn}
                            onClick={() => setSelectedService(null)}
                        >
                            <X size={24} />
                        </button>

                        {bookingSuccess ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Check size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h3>
                                <p className="text-slate-400">Redirecting to your bookings...</p>
                            </div>
                        ) : (
                            <>
                                <h3 className={styles.modalTitle}>Book Appointment</h3>
                                <p className={styles.modalSubtitle}>
                                    {selectedService.name} with {business.business_name}
                                </p>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Select Date</label>
                                    <input
                                        type="date"
                                        className={styles.input}
                                        value={bookingDate}
                                        onChange={(e) => setBookingDate(e.target.value)}
                                        min={new Date().toISOString().split('T')[0]} // Min today
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Select Time</label>
                                    <input
                                        type="time"
                                        className={styles.input}
                                        value={bookingTime}
                                        onChange={(e) => setBookingTime(e.target.value)}
                                    />
                                </div>

                                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 mb-6">
                                    <div className="flex justify-between text-sm text-slate-400 mb-2">
                                        <span>Service Price</span>
                                        <span>${selectedService.price}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-slate-400 mb-2">
                                        <span>Booking Fee</span>
                                        <span>$0.00</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-white pt-2 border-t border-slate-700 mt-2">
                                        <span>Total</span>
                                        <span>${selectedService.price}</span>
                                    </div>
                                </div>

                                <button
                                    className={styles.confirmBtn}
                                    onClick={handleConfirmBooking}
                                    disabled={isSubmitting || !bookingDate || !bookingTime}
                                >
                                    {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                                </button>
                                <button
                                    className={styles.cancelBtn}
                                    onClick={() => setSelectedService(null)}
                                >
                                    Cancel
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
