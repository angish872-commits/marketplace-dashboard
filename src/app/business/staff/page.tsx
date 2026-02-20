'use client';

import React from 'react';
import Link from 'next/link';
import { UserPlus, Users, ArrowLeft } from 'lucide-react';
import styles from './staff.module.css';

export default function StaffPage() {
    return (
        <div className={styles.container}>
            {/* Back Button */}
            <Link
                href="/business/dashboard"
                className={styles.backLink}
            >
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </Link>

            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Staff Management</h1>
                    <p className={styles.subtitle}>Manage your team members and their schedules</p>
                </div>
                <button className={styles.addButton}>
                    <UserPlus size={16} />
                    Add Staff Member
                </button>
            </div>

            {/* Placeholder */}
            <div className={styles.placeholder}>
                <Users className={styles.placeholderIcon} />
                <h3 className={styles.placeholderTitle}>Staff Management Coming Soon</h3>
                <p className={styles.placeholderText}>Add and manage your team members, assign roles, and track their performance.</p>
            </div>
        </div>
    );
}
