import React from 'react';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from './CTAStrip.module.css';

interface CTAStripProps {
    variant?: 'gold' | 'navy' | 'dark' | 'white';
    eyebrow?: string;
    heading: string;
    body?: string;
    primaryHref: string;
    primaryLabel: string;
    secondaryHref?: string;
    secondaryLabel?: string;
}

export default function CTAStrip({
    variant = 'navy',
    eyebrow,
    heading,
    body,
    primaryHref,
    primaryLabel,
    secondaryHref,
    secondaryLabel,
}: CTAStripProps) {
    return (
        <section className={`${styles.ctaStrip} ${styles[variant]}`}>
            <div className={styles.inner}>
                <div className={styles.text}>
                    {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
                    <h2 className={styles.heading}>{heading}</h2>
                    {body && <p className={styles.body}>{body}</p>}
                </div>
                <div className={styles.actions}>
                    <Link href={primaryHref} className={styles.btnPrimary}>
                        {primaryLabel} <ArrowRight size={16} weight="bold" aria-hidden="true" />
                    </Link>
                    {secondaryHref && secondaryLabel && (
                        <Link href={secondaryHref} className={styles.btnSecondary}>
                            {secondaryLabel}
                        </Link>
                    )}
                </div>
            </div>
        </section>
    );
}
