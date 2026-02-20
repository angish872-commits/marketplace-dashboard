import React, { ReactNode } from 'react';
import { Card } from '../common/Card';
import styles from './StatsCard.module.css';
import clsx from 'clsx';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon?: ReactNode;
    trend?: {
        value: string;
        direction?: 'up' | 'down' | 'neutral';
        label?: string;
    };
    className?: string;
    iconClassName?: string;
}

export const StatsCard = ({
    title,
    value,
    icon,
    trend,
    className,
    iconClassName,
}: StatsCardProps) => {
    return (
        <Card title={title} className={className}>
            <div className={styles.cardContent}>
                {icon && (
                    <div className={clsx(styles.iconWrapper, iconClassName)}>
                        {icon}
                    </div>
                )}
                <div className={styles.valueWrapper}>
                    <div className={styles.value}>{value}</div>
                    {trend && (
                        <div
                            className={clsx(
                                styles.trend,
                                trend.direction === 'up' && styles.trendUp,
                                trend.direction === 'down' && styles.trendDown,
                                trend.direction === 'neutral' && styles.trendNeutral
                            )}
                        >
                            {trend.direction === 'up' && '↑'}
                            {trend.direction === 'down' && '↓'} {trend.value} {trend.label}
                        </div>
                    )}
                </div>
            </div>
        </Card>
    );
};
