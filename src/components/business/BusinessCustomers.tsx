
import React, { useState } from 'react';
import { Search, Download, MoreVertical, Mail, Phone, MapPin } from 'lucide-react';
import styles from './BusinessCustomers.module.css';
import { Button } from '@/components/common/Button';

export const BusinessCustomers = () => {
    const [searchTerm, setSearchTerm] = useState('');

    // Mock Data
    const customers = [
        { id: 1, name: 'Sarah Johnson', email: 'sarah.j@example.com', phone: '+977 9812345678', location: 'Kathmandu', totalBookings: 12, lastVisit: '2 days ago', avatar: 'SJ' },
        { id: 2, name: 'Mike Smith', email: 'mike.s@example.com', phone: '+977 9812345679', location: 'Lalitpur', totalBookings: 5, lastVisit: '1 week ago', avatar: 'MS' },
        { id: 3, name: 'Emma Wilson', email: 'emma.w@example.com', phone: '+977 9812345680', location: 'Bhaktapur', totalBookings: 8, lastVisit: '3 weeks ago', avatar: 'EW' },
        { id: 4, name: 'John Doe', email: 'john.d@example.com', phone: '+977 9812345681', location: 'Kathmandu', totalBookings: 2, lastVisit: '1 month ago', avatar: 'JD' },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Customers</h1>
                    <p className={styles.subtitle}>Manage your customer relationships</p>
                </div>
                <Button variant="primary" leftIcon={<Download size={16} />}>
                    Export CSV
                </Button>
            </div>

            {/* Search */}
            <div className={styles.searchSection}>
                <div className={styles.searchWrapper}>
                    <Search className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search customers by name, email or phone..."
                        className={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Customers Grid */}
            <div className={styles.customersGrid}>
                {customers.map((customer) => (
                    <div key={customer.id} className={styles.customerCard}>
                        <div className={styles.cardHeader}>
                            <div className={styles.avatar}>
                                {customer.avatar}
                            </div>
                            <button className={styles.moreBtn}>
                                <MoreVertical size={20} />
                            </button>
                        </div>

                        <div className={styles.customerName}>{customer.name}</div>
                        <div className={styles.contactDetails}>
                            <div className={styles.contactItem}>
                                <Mail size={14} /> {customer.email}
                            </div>
                            <div className={styles.contactItem}>
                                <Phone size={14} /> {customer.phone}
                            </div>
                            <div className={styles.contactItem}>
                                <MapPin size={14} /> {customer.location}
                            </div>
                        </div>

                        <div className={styles.cardFooter}>
                            <div>
                                <span className={styles.footerLabel}>Bookings:</span>
                                <span className={styles.footerValue}>{customer.totalBookings}</span>
                            </div>
                            <div>
                                <span className={styles.footerLabel}>Last Visit:</span>
                                <span className={styles.footerValue}>{customer.lastVisit}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
