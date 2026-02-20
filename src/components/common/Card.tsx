import React, { HTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Card.module.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    title?: string;
    subtitle?: string;
    headerAction?: React.ReactNode;
    footer?: React.ReactNode;
}

export const Card = ({
    children,
    className,
    title,
    subtitle,
    headerAction,
    footer,
    ...props
}: CardProps) => {
    return (
        <div className={clsx(styles.card, className)} {...props}>
            {(title || headerAction) && (
                <div className={styles.header}>
                    <div>
                        {title && <h3 className={styles.title}>{title}</h3>}
                        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                    </div>
                    {headerAction && <div className={styles.headerAction}>{headerAction}</div>}
                </div>
            )}
            <div className={styles.body}>{children}</div>
            {footer && (
                <div className={styles.footer}>
                    {footer}
                </div>
            )}
        </div>
    );
};
