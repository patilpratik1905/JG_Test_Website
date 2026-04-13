import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../services/services.module.css';
import financeData from '@/lib/data/finance.json';

export const metadata: Metadata = {
    title: 'Finance Services | Jigisha Group',
    description: 'Trade finance, project finance, working capital, insurance, and risk advisory services from Jigisha Infin.',
};

export default function FinancePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Financial Services"
                heading="Finance & Risk Advisory"
                subtitle="Jigisha Infin provides trade finance, project finance, working capital, insurance, and risk advisory services — ensuring our clients and partners have the financial infrastructure to grow."
                breadcrumbs={[{ label: 'Finance' }]}
            />
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.featureGrid}>
                        {financeData.map(item => (
                            <Link
                                key={item.slug}
                                href={`/finance/${item.slug}`}
                                className={styles.featureCard}
                                style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
                            >
                                <div style={{ fontSize: '36px', marginBottom: 'var(--space-4)' }} aria-hidden="true">{item.icon}</div>
                                <h3 className={styles.featureTitle}>{item.title}</h3>
                                <p className={styles.featureDesc} style={{ flex: 1 }}>{item.description.slice(0, 120)}…</p>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', marginTop: 'var(--space-4)', fontSize: 'var(--text-label-md)', fontWeight: 700, color: 'var(--color-accent-500)' }}>
                                    Learn More <ArrowRight size={14} weight="bold" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <CTAStrip variant="navy" heading="Need financial advisory?" body="Contact Jigisha Infin for trade finance, project finance, or risk advisory." primaryHref="/contact" primaryLabel="Contact Jigisha Infin" secondaryHref="/group/subsidiaries/jigisha-infin" secondaryLabel="About Jigisha Infin" />
        </div>
    );
}
