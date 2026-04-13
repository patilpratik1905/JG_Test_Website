import React from 'react';
import styles from './Badge.module.css';

type BadgeVariant =
    | 'default'
    | 'gold'
    | 'success'
    | 'error'
    | 'warning'
    | 'info'
    | 'neutral'
    | 'dark'
    | 'railway'
    | 'defence'
    | 'energy'
    | 'technology'
    | 'agro'
    | 'healthcare'
    | 'engineering'
    | 'logistics';

type BadgeSize = 'sm' | 'md';

interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    size?: BadgeSize;
    dot?: boolean;
    className?: string;
}

export default function Badge({
    children,
    variant = 'default',
    size = 'md',
    dot = false,
    className = '',
}: BadgeProps) {
    return (
        <span
            className={[
                styles.badge,
                styles[`badge-${variant}`],
                styles[`badge-${size}`],
                className,
            ]
                .filter(Boolean)
                .join(' ')}
        >
            {dot && <span className={styles.dot} aria-hidden="true" />}
            {children}
        </span>
    );
}

export type { BadgeVariant, BadgeSize, BadgeProps };
