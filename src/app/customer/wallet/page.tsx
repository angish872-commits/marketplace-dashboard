'use client';

import React from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { Wallet as WalletIcon, Plus, TrendingUp, CreditCard, DollarSign } from 'lucide-react';
import styles from './wallet.module.css';

export default function WalletPage() {
    const { user } = useAuth();

    return (
        <div>
            <div className={styles.content}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>My Wallet</h1>
                        <p className={styles.subtitle}>Manage your balance and transactions</p>
                    </div>
                    <button className={styles.addFundsBtn}>
                        <Plus size={16} />
                        Add Funds
                    </button>
                </div>

                {/* Balance Card */}
                <div className={styles.balanceCard}>
                    <div className={styles.balanceLabel}>
                        <WalletIcon size={24} />
                        <span className={styles.balanceText}>Available Balance</span>
                    </div>
                    <div className={styles.balanceAmount}>$250.00</div>
                    <div className={styles.balanceActions}>
                        <button className={styles.withdrawBtn}>
                            Withdraw
                        </button>
                        <button className={styles.addMoneyBtn}>
                            Add Money
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <div className={styles.statHeader}>
                            <div className={`${styles.iconWrapper} ${styles.iconGreen}`}>
                                <TrendingUp size={24} />
                            </div>
                        </div>
                        <h3 className={styles.statLabel}>Total Spent</h3>
                        <p className={styles.statValue}>$1,245</p>
                    </div>

                    <div className={styles.statCard}>
                        <div className={styles.statHeader}>
                            <div className={`${styles.iconWrapper} ${styles.iconBlue}`}>
                                <CreditCard size={24} />
                            </div>
                        </div>
                        <h3 className={styles.statLabel}>This Month</h3>
                        <p className={styles.statValue}>$320</p>
                    </div>

                    <div className={styles.statCard}>
                        <div className={styles.statHeader}>
                            <div className={`${styles.iconWrapper} ${styles.iconPurple}`}>
                                <DollarSign size={24} />
                            </div>
                        </div>
                        <h3 className={styles.statLabel}>Rewards</h3>
                        <p className={styles.statValue}>$45</p>
                    </div>
                </div>

                {/* Placeholder */}
                <div className={styles.historyPlaceholder}>
                    <WalletIcon className={styles.historyIcon} />
                    <h3 className={styles.historyTitle}>Transaction History Coming Soon</h3>
                    <p className={styles.historyText}>View all your past transactions and payment history here.</p>
                </div>
            </div>
        </div>
    );
}
