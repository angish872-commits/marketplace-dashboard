
import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import styles from './BusinessCalendar.module.css';
import { Button } from '@/components/common/Button';
import clsx from 'clsx';

export const BusinessCalendar = () => {
    const [view, setView] = useState<'month' | 'week' | 'day'>('week');
    const [lang, setLang] = useState<'en' | 'np'>('en');

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Calendar</h1>
                    <p className={styles.subtitle}>Manage your schedule and appointments</p>
                </div>
                <div className={styles.controls}>
                    <div className={styles.languageSwitch}>
                        <button
                            className={clsx(styles.langBtn, lang === 'en' && styles.langBtnActive)}
                            onClick={() => setLang('en')}
                        >
                            English (AD)
                        </button>
                        <button
                            className={clsx(styles.langBtn, lang === 'np' && styles.langBtnActive)}
                            onClick={() => setLang('np')}
                        >
                            Nepali (BS)
                        </button>
                    </div>
                    <Button variant="primary" leftIcon={<Plus size={16} />}>
                        New Appointment
                    </Button>
                </div>
            </div>

            <div className={styles.calendarContainer}>
                {/* Calendar Header */}
                <div className={styles.calendarHeader}>
                    <div className={styles.dateNav}>
                        <h2 className={styles.currentDate}>February 2024</h2>
                        <div className={styles.navControls}>
                            <button className={styles.navBtn}><ChevronLeft size={20} /></button>
                            <button className={styles.navBtn}><ChevronRight size={20} /></button>
                        </div>
                        <button className={styles.todayBtn}>Today</button>
                    </div>
                    <div className={styles.viewSwitch}>
                        <button
                            className={clsx(styles.viewBtn, view === 'month' && styles.viewBtnActive)}
                            onClick={() => setView('month')}
                        >
                            Month
                        </button>
                        <button
                            className={clsx(styles.viewBtn, view === 'week' && styles.viewBtnActive)}
                            onClick={() => setView('week')}
                        >
                            Week
                        </button>
                        <button
                            className={clsx(styles.viewBtn, view === 'day' && styles.viewBtnActive)}
                            onClick={() => setView('day')}
                        >
                            Day
                        </button>
                    </div>
                </div>

                {/* Calendar Grid Placeholder */}
                <div className={styles.calendarPlaceholder}>
                    <div className={styles.emptyState}>
                        <Calendar size={48} className={styles.emptyIcon} />
                        <h3 className={styles.emptyTitle}>Calendar Component Integration</h3>
                        <p className={styles.emptyText}>Full interactive calendar will be implemented here using a library like FullCalendar or React-Big-Calendar.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
