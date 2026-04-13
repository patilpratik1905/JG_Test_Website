import React from 'react';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from './Card.module.css';

type CardVariant = 'standard' | 'dark' | 'horizontal' | 'feature' | 'mini';

interface CardProps {
    variant?: CardVariant;
    href?: string;
    eyebrow?: string;
    heading: string;
    body?: string;
    icon?: React.ReactNode;
    cta?: string;
    ctaHref?: string;
    footer?: React.ReactNode;
    badge?: React.ReactNode;
    className?: string;
    /** Accent color for the top border (industry tiles etc.) */
    accentColor?: string;
}

export default function Card({
    variant = 'standard',
    href,
    eyebrow,
    heading,
    body,
    icon,
    cta,
    ctaHref,
    footer,
    badge,
    className = '',
    accentColor,
}: CardProps) {
    const classes = [
        styles.card,
        styles[`card-${variant}`],
        href ? styles.cardLink : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const accentStyle = accentColor
        ? ({ '--card-accent': accentColor } as React.CSSProperties)
        : undefined;

    const inner = (
        <>
            {/* Icon zone */}
            {icon && (
                <div className={styles.iconZone} aria-hidden="true">
                    {icon}
                </div>
            )}

            {/* Badge (top-right) */}
            {badge && <div className={styles.badgeSlot}>{badge}</div>}

            {/* Eyebrow */}
            {eyebrow && (
                <p className={styles.eyebrow}>{eyebrow}</p>
            )}

            {/* Heading */}
            <h3 className={styles.heading}>{heading}</h3>

            {/* Body */}
            {body && <p className={styles.body}>{body}</p>}

            {/* Footer slot */}
            {footer && <div className={styles.footer}>{footer}</div>}

            {/* CTA link */}
            {cta && (
                <div className={styles.ctaRow}>
                    {ctaHref && !href ? (
                        <Link href={ctaHref} className={styles.ctaLink}>
                            {cta} <ArrowRight size={14} weight="bold" aria-hidden="true" />
                        </Link>
                    ) : (
                        <span className={styles.ctaLink}>
                            {cta} <ArrowRight size={14} weight="bold" aria-hidden="true" />
                        </span>
                    )}
                </div>
            )}
        </>
    );

    if (href) {
        return (
            <Link href={href} className={classes} style={accentStyle}>
                {inner}
            </Link>
        );
    }

    return (
        <div className={classes} style={accentStyle}>
            {inner}
        </div>
    );
}

export type { CardProps, CardVariant };
