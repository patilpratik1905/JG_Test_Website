import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../services/services.module.css';
import internationalData from '@/lib/data/international.json';

export const metadata: Metadata = {
    title: 'International Business | Jigisha Group',
    description: 'Jigisha International — import, export, JV, contract manufacturing, and overseas logistics across 15 target countries.',
};

export default function InternationalPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Global Operations"
                heading="International Business"
                subtitle="Jigisha International connects India's industrial capabilities to the world — through import, export, joint ventures, contract manufacturing, and overseas logistics across 15 target countries."
                breadcrumbs={[{ label: 'International' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Our International Services</span>
                    <h2 className={styles.sectionHeading}>10 Global Business Capabilities</h2>
                    <div className={styles.featureGrid}>
                        {internationalData.map(item => (
                            <Link
                                key={item.slug}
                                href={`/international/${item.slug}`}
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

            <CTAStrip
                variant="navy"
                eyebrow="Jigisha International"
                heading="Ready to trade with India's Industrial Universe?"
                body="Contact our international business desk for import, export, JV, or contract manufacturing enquiries."
                primaryHref="/contact"
                primaryLabel="Contact International Desk"
                secondaryHref="/group/subsidiaries/jigisha-international"
                secondaryLabel="About Jigisha International"
            />
        </div>
    );
}
