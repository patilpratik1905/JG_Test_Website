import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../media.module.css';

export const metadata: Metadata = {
    title: 'Magazine | Media | Jigisha Group',
    description: 'The Industrial Universe Magazine — Jigisha Group\'s industrial trade publication covering railways, defence, energy, and manufacturing.',
};

const issues = [
    {
        issue: 'Vol. 1, Issue 4',
        date: 'April 2026',
        title: 'KAWACH: India\'s Railway Safety Revolution',
        cover: '🚂',
        features: ['KAWACH ATP System Deep-Dive', 'OHE Electrification Trends', 'Interview: Railway Procurement Officers', 'Make in India: Defence Components'],
        available: true,
    },
    {
        issue: 'Vol. 1, Issue 3',
        date: 'March 2026',
        title: 'Green Energy & Industrial Sustainability',
        cover: '☀️',
        features: ['Solar for Railways: Case Studies', 'Bio-CNG: The Industrial Fuel of Tomorrow', 'ESG Reporting for MSMEs', 'FPO Solar Pump Programme'],
        available: true,
    },
    {
        issue: 'Vol. 1, Issue 2',
        date: 'February 2026',
        title: 'Industrial AI: JiSHAbot & Beyond',
        cover: '🤖',
        features: ['JiSHAbot: 10,000 RFQs Processed', 'IoT in Industrial Procurement', 'Digital Transformation for MSMEs', 'Industry 4.0 Adoption in India'],
        available: true,
    },
    {
        issue: 'Vol. 1, Issue 1',
        date: 'January 2026',
        title: 'The Industrial Universe — Launch Edition',
        cover: '🏭',
        features: ['Jigisha Group: The Full Story', '19 Subsidiaries Profiled', 'India\'s Industrial Supply Chain', 'GeM & IREPS: A Buyer\'s Guide'],
        available: true,
    },
];

export default function MagazinePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Industrial Publication"
                heading="The Industrial Universe Magazine"
                subtitle="Jigisha Group's quarterly industrial trade publication — covering railways, defence, energy, manufacturing, and the people driving India's industrial growth."
                breadcrumbs={[{ label: 'Media', href: '/media' }, { label: 'Magazine' }]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <span className={styles.eyebrow}>Latest Issues</span>
                    <h2 className={styles.sectionHeading}>2026 Publication Archive</h2>
                    <div className={styles.newsGrid}>
                        {issues.map(issue => (
                            <article key={issue.issue} className={styles.newsCard}>
                                <div style={{ height: 140, background: 'linear-gradient(135deg, var(--color-primary-800), var(--color-primary-700))', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, marginBottom: 'var(--space-4)' }} aria-hidden="true">
                                    {issue.cover}
                                </div>
                                <div className={styles.newsCardTop}>
                                    <Badge variant="default" size="sm">{issue.issue}</Badge>
                                    <span className={styles.newsDate}>{issue.date}</span>
                                </div>
                                <h3 className={styles.newsHeadline}>{issue.title}</h3>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                                    {issue.features.map(f => (
                                        <li key={f} style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)', display: 'flex', gap: 'var(--space-2)' }}>
                                            <span style={{ color: 'var(--color-accent-500)', fontWeight: 700 }}>·</span> {f}
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href="mailto:info@jigisha.media?subject=Magazine Request"
                                    className={styles.newsReadMore}
                                    style={{ marginTop: 'var(--space-4)' }}
                                >
                                    Request Issue →
                                </a>
                            </article>
                        ))}
                    </div>

                    <div style={{ marginTop: 'var(--space-10)', padding: 'var(--space-8)', background: 'var(--color-primary-050)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-primary-100)', textAlign: 'center' }}>
                        <h3 style={{ fontSize: 'var(--text-heading-md)', color: 'var(--color-primary-800)', marginBottom: 'var(--space-3)' }}>Subscribe to The Industrial Universe</h3>
                        <p style={{ color: 'var(--color-neutral-600)', marginBottom: 'var(--space-5)', maxWidth: 480, margin: '0 auto var(--space-5)' }}>
                            Receive our quarterly magazine and weekly In-News digest directly in your inbox.
                        </p>
                        <a href="mailto:subscribe@jigisha.media?subject=Magazine Subscription" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: '12px 28px', background: 'var(--color-primary-800)', color: '#ffffff', borderRadius: 'var(--radius-md)', fontWeight: 700, textDecoration: 'none', fontSize: 'var(--text-label-lg)' }}>
                            Subscribe Free
                        </a>
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Powered by Jigisha Media Vision" body="The Industrial Universe Magazine is published by Jigisha Media Vision Pvt Ltd — operators of In-News (innews.org)." primaryHref="https://www.innews.org" primaryLabel="Visit In-News" secondaryHref="/group/subsidiaries/jigisha-media-vision" secondaryLabel="About Media Vision" />
        </div>
    );
}
