'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BusinessServices } from '@/components/business/BusinessServices';
import styles from './services.module.css';

export default function ServicesPage() {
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

            <BusinessServices />
        </div>
    );
}
