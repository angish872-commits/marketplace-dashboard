'use client';

import React from 'react';
import { BusinessProfile } from '@/components/business/BusinessProfile';

export default function BusinessSettingsPage() {
    return (
        <div style={{ background: '#0f172a', minHeight: '100vh', color: 'white' }}>
            <BusinessProfile />
        </div>
    );
}
