
import React from 'react';
import { Settings, User, Bell, Shield, Wallet, Monitor, HelpCircle, LogOut } from 'lucide-react';
import styles from './BusinessSettings.module.css';
import { Button } from '@/components/common/Button';
import clsx from 'clsx';

export const BusinessSettings = () => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Settings</h1>
                    <p className={styles.subtitle}>Manage your business preferences</p>
                </div>
            </div>

            <div className={styles.settingsLayout}>
                {/* Settings Navigation */}
                <div className={styles.sidebar}>
                    <button className={clsx(styles.navBtn, styles.navBtnActive)}>
                        <User size={20} />
                        Profile Settings
                    </button>
                    <button className={styles.navBtn}>
                        <Bell size={20} />
                        Notifications
                    </button>
                    <button className={styles.navBtn}>
                        <Shield size={20} />
                        Security
                    </button>
                    <button className={styles.navBtn}>
                        <Wallet size={20} />
                        Billing & Payouts
                    </button>
                    <button className={styles.navBtn}>
                        <Monitor size={20} />
                        Appearance
                    </button>
                    <button className={styles.navBtn}>
                        <HelpCircle size={20} />
                        Help & Support
                    </button>
                </div>

                {/* Settings Content */}
                <div className={styles.contentArea}>
                    <h2 className={styles.sectionTitle}>Profile Settings</h2>

                    <div className={styles.profileSection}>
                        <div className={styles.avatarHeader}>
                            <div className={styles.avatarWrapper}>
                                <span>SJ</span>
                                <div className={styles.avatarOverlay}>
                                    <span className={styles.overlayText}>Change</span>
                                </div>
                            </div>
                            <div>
                                <h3 className={styles.avatarInfoTitle}>Business Logo</h3>
                                <p className={styles.avatarInfoText}>Upload a new logo for your business profile.</p>
                                <div className={styles.uploadActions}>
                                    <button className={styles.uploadBtn}>Upload</button>
                                    <button className={styles.removeBtn}>Remove</button>
                                </div>
                            </div>
                        </div>

                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Business Name</label>
                                <input type="text" className={styles.input} defaultValue="Luxe Hair Studio" />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Business Category</label>
                                <select className={styles.select}>
                                    <option>Beauty Salon</option>
                                    <option>Spa</option>
                                    <option>Barbershop</option>
                                </select>
                            </div>
                            <div className={clsx(styles.formGroup, styles.fullWidth)}>
                                <label className={styles.label}>Description</label>
                                <textarea className={styles.textarea} defaultValue="A premium hair studio offering the best cuts and styles in town." />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Email</label>
                                <input type="email" className={styles.input} defaultValue="contact@luxestudio.com" />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Phone</label>
                                <input type="tel" className={styles.input} defaultValue="+977 1234567890" />
                            </div>
                        </div>

                        <div className={styles.formActions}>
                            <Button variant="ghost">Cancel</Button>
                            <Button variant="primary">Save Changes</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
