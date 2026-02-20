
import React, { useState } from 'react';
import { Search, Filter, Calendar, MoreVertical, CheckCircle, XCircle, Clock } from 'lucide-react';
import styles from './BusinessBookings.module.css';
import clsx from 'clsx';

export const BusinessBookings = () => {
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    // Mock Bookings Data
    const bookings = [
        {
            id: 'BK-001',
            customer: 'Sarah Johnson',
            service: 'Luxury Facial',
            date: '2024-02-15',
            time: '10:00 AM',
            status: 'confirmed',
            amount: 85,
            avatar: 'SJ'
        },
        {
            id: 'BK-002',
            customer: 'Mike Smith',
            service: 'Haircut & Beard Trim',
            date: '2024-02-15',
            time: '11:30 AM',
            status: 'pending',
            amount: 45,
            avatar: 'MS'
        },
        {
            id: 'BK-003',
            customer: 'Emma Wilson',
            service: 'Manicure',
            date: '2024-02-16',
            time: '02:00 PM',
            status: 'completed',
            amount: 35,
            avatar: 'EW'
        }
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'confirmed':
                return <span className={clsx(styles.badge, styles.confirmed)}><CheckCircle size={12} /> Confirmed</span>;
            case 'pending':
                return <span className={clsx(styles.badge, styles.pending)}><Clock size={12} /> Pending</span>;
            case 'completed':
                return <span className={clsx(styles.badge, styles.completed)}><CheckCircle size={12} /> Completed</span>;
            case 'cancelled':
                return <span className={clsx(styles.badge, styles.cancelled)}><XCircle size={12} /> Cancelled</span>;
            default:
                return <span className={clsx(styles.badge, styles.default)}>{status}</span>;
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>All Bookings</h1>
                    <p className={styles.subtitle}>View and manage all your reservations</p>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filters}>
                <div className={styles.searchWrapper}>
                    <Search className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search bookings or customers..."
                        className={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className={styles.filterControls}>
                    <select
                        className={styles.selectInput}
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                    <input
                        type="date"
                        className={styles.dateInput}
                    />
                </div>
            </div>

            {/* Bookings List */}
            <div className={styles.bookingList}>
                {bookings.map((booking) => (
                    <div key={booking.id} className={styles.bookingCard}>
                        <div className={styles.bookingContent}>
                            {/* Date Box */}
                            <div className={styles.dateBox}>
                                <div className={styles.dateMonth}>{new Date(booking.date).toLocaleDateString('en-US', { month: 'short' })}</div>
                                <div className={styles.dateDay}>{new Date(booking.date).getDate()}</div>
                            </div>

                            {/* Info */}
                            <div className={styles.infoSection}>
                                <div className={styles.serviceRow}>
                                    <h3 className={styles.serviceName}>{booking.service}</h3>
                                    {getStatusBadge(booking.status)}
                                </div>
                                <div className={styles.detailsRow}>
                                    <Clock size={14} />
                                    <span>{booking.time}</span>
                                    <span className={styles.dotSeparator}></span>
                                    <span>with <span className={styles.customerName}>{booking.customer}</span></span>
                                </div>
                                <div className={styles.bookingId}>{booking.id}</div>
                            </div>

                            {/* Amount & Actions */}
                            <div className={styles.actionSection}>
                                <div className={styles.amount}>${booking.amount}</div>
                                <button className={styles.moreButton}>
                                    <MoreVertical size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
