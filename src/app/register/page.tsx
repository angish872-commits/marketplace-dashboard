'use client';

import React from 'react';
import { useRegister } from './Register.logic';
import { User, Calendar, Users, Briefcase, Shield, ArrowRight } from 'lucide-react';
import styles from './register.module.css';
import clsx from 'clsx';

export default function RegisterPage() {
    const { formData, updateFormData, handleSubmit, isLoading, error } = useRegister();

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.iconWrapper}>
                        <User className={styles.icon} />
                    </div>
                    <h1 className={styles.title}>Welcome!</h1>
                    <p className={styles.subtitle}>Let's get you started</p>
                </div>

                {error && (
                    <div className={styles.error}>
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className={styles.form}>
                    {/* Full Name */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Full Name</label>
                        <div className={styles.inputWrapper}>
                            <User className={styles.inputIcon} />
                            <input
                                type="text"
                                required
                                value={formData.fullName}
                                onChange={(e) => updateFormData('fullName', e.target.value)}
                                className={styles.input}
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    {/* Birth Date */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Birth Date</label>
                        <div className={styles.inputWrapper}>
                            <Calendar className={styles.inputIcon} />
                            <input
                                type="date"
                                required
                                value={formData.birthDate}
                                onChange={(e) => updateFormData('birthDate', e.target.value)}
                                className={styles.input}
                                max={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                    </div>

                    {/* Gender */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Gender</label>
                        <div className={styles.inputWrapper}>
                            <Users className={styles.inputIcon} />
                            <select
                                value={formData.gender}
                                onChange={(e) => updateFormData('gender', e.target.value)}
                                className={styles.input}
                            >
                                <option value="prefer_not_to_say">Prefer not to say</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>

                    {/* Role Selection */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>I am a...</label>
                        <div className={styles.roleGrid}>
                            <button
                                type="button"
                                onClick={() => updateFormData('role', 'customer')}
                                className={clsx(
                                    styles.roleButton,
                                    formData.role === 'customer' ? styles.roleButtonActive : styles.roleButtonInactive
                                )}
                            >
                                <User className={styles.roleIcon} />
                                <span className={styles.roleText}>Customer</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => updateFormData('role', 'business')}
                                className={clsx(
                                    styles.roleButton,
                                    formData.role === 'business' ? styles.roleButtonActive : styles.roleButtonInactive
                                )}
                            >
                                <Briefcase className={styles.roleIcon} />
                                <span className={styles.roleText}>Business</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => updateFormData('role', 'admin')}
                                className={clsx(
                                    styles.roleButton,
                                    formData.role === 'admin' ? styles.roleButtonActive : styles.roleButtonInactive
                                )}
                            >
                                <Shield className={styles.roleIcon} />
                                <span className={styles.roleText}>Admin</span>
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className={styles.submitButton}
                    >
                        {isLoading ? (
                            <span>Creating...</span>
                        ) : (
                            <>
                                Get Started
                                <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
