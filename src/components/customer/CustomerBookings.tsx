import React from 'react';
import { Clock, MapPin, DollarSign } from 'lucide-react';
import styles from './CustomerBookings.module.css';
import clsx from 'clsx';

export const CustomerBookings = () => {
    const bookings = [
        { id: 1, business: 'Luxe Hair Studio', service: 'Haircut & Styling', date: '2024-02-15', time: '10:00 AM', status: 'confirmed', price: 45, address: 'Kathmandu' },
        { id: 2, business: 'Serenity Spa', service: 'Deep Tissue Massage', date: '2024-02-18', time: '02:00 PM', status: 'pending', price: 120, address: 'Lalitpur' },
    ];

    const getStatusBadge = (status: string) => {
        if (status === 'confirmed') return <span className={clsx(styles.statusBadge, styles.statusConfirmed)}>Confirmed</span>;
        if (status === 'pending') return <span className={clsx(styles.statusBadge, styles.statusPending)}>Pending</span>;
        return <span className={clsx(styles.statusBadge, styles.statusDefault)}>{status}</span>;
    };

    return (
        <div className={styles.container}>
            <div>
                <h1 className={styles.title}>My Bookings</h1>
                <p className={styles.subtitle}>View and manage your appointments</p>
            </div>

            <div className={styles.bookingsList}>
                {bookings.map((booking) => (
                    <div key={booking.id} className={styles.bookingCard}>
                        <div className={styles.cardContent}>
                            {/* Date Box */}
                            <div className={styles.dateBox}>
                                <div className={styles.month}>{new Date(booking.date).toLocaleDateString('en-US', { month: 'short' })}</div>
                                <div className={styles.day}>{new Date(booking.date).getDate()}</div>
                                <div className={styles.time}>{booking.time}</div>
                            </div>

                            {/* Info */}
                            <div className={styles.info}>
                                <div className={styles.infoHeader}>
                                    <div>
                                        <h3 className={styles.serviceName}>{booking.service}</h3>
                                        <p className={styles.businessName}>{booking.business}</p>
                                    </div>
                                    {getStatusBadge(booking.status)}
                                </div>

                                <div className={styles.detailsGrid}>
                                    <div className={styles.detailItem}>
                                        <Clock size={16} />
                                        <span>{booking.time}</span>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <MapPin size={16} />
                                        <span>{booking.address}</span>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <DollarSign size={16} />
                                        <span className={styles.price}>${booking.price}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className={styles.actions}>
                                <button className={styles.viewBtn}>
                                    View Details
                                </button>
                                <button className={styles.cancelBtn}>
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
