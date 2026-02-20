'use client';

import React from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { User, Shield, Calendar } from 'lucide-react';
import styles from './profile.module.css';

export default function ProfilePage() {
    const { user } = useAuth();

    const nameParts = user?.full_name?.split(' ') || ['', ''];
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';
    const initials = user?.full_name
        ? user.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : '??';

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.header}>
                    <h1 className={styles.title}>My Profile</h1>
                    <p className={styles.subtitle}>Manage your personal information</p>
                </div>

                <div className={styles.grid}>
                    {/* Profile Sidebar */}
                    <div className={styles.sidebar}>
                        <div className={styles.profileCard}>
                            <div className={styles.avatar}>
                                {initials}
                            </div>
                            <h3 className={styles.userName}>{user?.full_name || 'Unknown'}</h3>
                            <p className={styles.userEmail}>
                                <Calendar size={14} style={{ display: 'inline', marginRight: '4px' }} />
                                DOB: {user?.date_of_birth || 'N/A'}
                            </p>
                            <button className={styles.changePhotoBtn}>
                                Change Photo
                            </button>
                        </div>

                        <div className={styles.menu}>
                            <button className={`${styles.menuItem} ${styles.menuItemActive}`}>
                                <User size={18} />
                                Personal Info
                            </button>
                            <button className={`${styles.menuItem} ${styles.menuItemInactive}`}>
                                <Shield size={18} />
                                Security
                            </button>
                        </div>
                    </div>

                    {/* Profile Content */}
                    <div className={styles.mainContent}>
                        <h2 className={styles.sectionTitle}>Personal Information</h2>

                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>First Name</label>
                                <input type="text" className={styles.input} defaultValue={firstName} />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Last Name</label>
                                <input type="text" className={styles.input} defaultValue={lastName} />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Date of Birth</label>
                                <input type="date" className={styles.input} defaultValue={user?.date_of_birth || ''} />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Role</label>
                                <input type="text" className={styles.input} defaultValue={user?.role || ''} readOnly />
                            </div>
                            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>User ID</label>
                                <input type="text" className={styles.input} defaultValue={`#${user?.user_id || ''}`} readOnly />
                            </div>
                        </div>

                        <div className={styles.actions}>
                            <button className={styles.cancelBtn}>Cancel</button>
                            <button className={styles.saveBtn}>Save Changes</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
