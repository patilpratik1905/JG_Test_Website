import React from 'react';
import Link from 'next/link';
import styles from './PageHero.module.css';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface PageHeroProps {
    eyebrow?: string;
    heading: string;
    subtitle?: string;
    breadcrumbs?: BreadcrumbItem[];
    compact?: boolean;
    cta?: React.ReactNode;
}

export default function PageHero({
    eyebrow,
    heading,
    subtitle,
    breadcrumbs,
    compact = false,
    cta,
}: PageHeroProps) {
    return (
        <section
            className={`${styles.hero} ${compact ? styles.heroCompact : ''}`}
            aria-label={`${heading} page hero`}
        >
            <div className={styles.inner}>
                {/* Breadcrumb */}
                {breadcrumbs && breadcrumbs.length > 0 && (
                    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                        <Link href="/">Home</Link>
                        {breadcrumbs.map((crumb, i) => (
                            <React.Fragment key={i}>
                                <span className={styles.breadcrumbSep} aria-hidden="true">›</span>
                                {crumb.href && i < breadcrumbs.length - 1 ? (
                                    <Link href={crumb.href}>{crumb.label}</Link>
                                ) : (
                                    <span className={styles.breadcrumbCurrent} aria-current="page">
                                        {crumb.label}
                                    </span>
                                )}
                            </React.Fragment>
                        ))}
                    </nav>
                )}

                {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
                <h1 className={styles.heading}>{heading}</h1>
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                {cta && <div className={styles.ctaRow}>{cta}</div>}
            </div>
        </section>
    );
}
