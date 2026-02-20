import Link from 'next/link';
import { ArrowRight, LayoutDashboard, Store, User } from 'lucide-react';
import styles from './home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>
          v2.0.0 Premium Edition ✨
        </div>
        <h1 className={styles.title}>
          Marketplace OS
        </h1>
        <p className={styles.subtitle}>
          Experience the premium dashboards with complete feature sets and stunning UI.
        </p>
        <Link href="/register" className={styles.ctaButton}>
          Get Started
          <ArrowRight size={20} />
        </Link>
      </header>

      <div className={styles.grid}>
        {/* Admin Card */}
        <Link href="/admin/dashboard" className={styles.card}>
          <div className={styles.iconWrapper}>
            🏛️
          </div>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>Admin Portal</h2>
            <p className={styles.cardDescription}>
              Platform management, user oversight, and system health monitoring.
            </p>
            <div className={`${styles.btn} ${styles.btnPrimary}`}>
              Enter Dashboard <ArrowRight size={16} />
            </div>
          </div>
        </Link>

        {/* Business Card */}
        <Link href="/business/dashboard" className={styles.card}>
          <div className={styles.iconWrapper}>
            🏢
          </div>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>Business Center</h2>
            <p className={styles.cardDescription}>
              Manage services, staff schedules, bookings, and financials.
            </p>
            <div className={`${styles.btn} ${styles.btnOutline}`}>
              Manage Business <ArrowRight size={16} />
            </div>
          </div>
        </Link>

        {/* Customer Card */}
        <Link href="/customer/dashboard" className={styles.card}>
          <div className={styles.iconWrapper}>
            👤
          </div>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>Customer App</h2>
            <p className={styles.cardDescription}>
              Browse marketplace, book appointments, and manage wallet.
            </p>
            <div className={`${styles.btn} ${styles.btnOutline}`}>
              Explore Services <ArrowRight size={16} />
            </div>
          </div>
        </Link>
      </div>

      <footer className={styles.footer}>
        Built with Next.js & Supabase &bull; Marketplace Schema v1
      </footer>
    </div>
  );
}
