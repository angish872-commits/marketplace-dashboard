'use client';

import { useState } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { User, Calendar, Loader2, AlertCircle, Store, ShoppingBag } from 'lucide-react';
import styles from './login.module.css';

export default function LoginPage() {
    const [fullName, setFullName] = useState('');
    const [dob, setDob] = useState('');
    const [selectedRole, setSelectedRole] = useState<'business' | 'customer'>('business');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { signInWithNameDOB } = useAuth();
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (!fullName || !dob) {
            setError('Please enter both your name and date of birth');
            setLoading(false);
            return;
        }

        const { error } = await signInWithNameDOB(fullName, dob, selectedRole);

        if (error) {
            setError(error);
            setLoading(false);
        } else {
            // Route based on user role
            const stored = localStorage.getItem('marketplace_user');
            if (stored) {
                const userData = JSON.parse(stored);
                switch (userData.role) {
                    case 'admin':
                        router.push('/admin/dashboard');
                        break;
                    case 'customer':
                        router.push('/customer/dashboard');
                        break;
                    case 'business':
                    default:
                        router.push('/business/dashboard');
                        break;
                }
            } else {
                router.push('/business/dashboard');
            }
            router.refresh();
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.iconWrapper}>
                        <User className={styles.icon} />
                    </div>
                    <h1 className={styles.title}>Welcome</h1>
                    <p className={styles.subtitle}>Enter your details to access your dashboard</p>
                </div>

                {error && (
                    <div className={styles.error}>
                        <AlertCircle size={18} />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleLogin} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Full Name</label>
                        <div className={styles.inputWrapper}>
                            <input
                                type="text"
                                required
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className={styles.input}
                                placeholder="John Doe"
                            />
                            <User className={styles.inputIcon} />
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Date of Birth</label>
                        <div className={styles.inputWrapper}>
                            <input
                                type="date"
                                required
                                value={dob}
                                onChange={(e) => setDob(e.target.value)}
                                className={styles.input}
                            />
                            <Calendar className={styles.inputIcon} />
                        </div>
                    </div>

                    {/* Role Selector - only affects new signups */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>I am a... <span style={{ color: '#64748b', fontSize: '0.75rem' }}>(for new accounts)</span></label>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '0.75rem',
                        }}>
                            <button
                                type="button"
                                onClick={() => setSelectedRole('business')}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    background: selectedRole === 'business'
                                        ? 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))'
                                        : 'rgba(255,255,255,0.03)',
                                    border: selectedRole === 'business'
                                        ? '2px solid rgba(99,102,241,0.5)'
                                        : '2px solid rgba(255,255,255,0.08)',
                                    color: selectedRole === 'business' ? '#a5b4fc' : '#64748b',
                                }}
                            >
                                <Store size={24} />
                                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Business Owner</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setSelectedRole('customer')}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    background: selectedRole === 'customer'
                                        ? 'linear-gradient(135deg, rgba(34,197,94,0.2), rgba(16,185,129,0.2))'
                                        : 'rgba(255,255,255,0.03)',
                                    border: selectedRole === 'customer'
                                        ? '2px solid rgba(34,197,94,0.5)'
                                        : '2px solid rgba(255,255,255,0.08)',
                                    color: selectedRole === 'customer' ? '#86efac' : '#64748b',
                                }}
                            >
                                <ShoppingBag size={24} />
                                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Customer</span>
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={styles.button}
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Continue'}
                    </button>
                </form>
            </div>
        </div>
    );
}
