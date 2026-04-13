import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../products.module.css';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Product Catalogue Download | Jigisha Group',
    description: 'Download Jigisha Group\'s industrial product catalogues — Railway Components, Electrical & Electronics, Mechanical, Green Energy, and more.',
};

const catalogues = [
    { title: 'Jigisha Group — Master Catalogue', desc: 'Complete product listing across all 19 subsidiaries and 500+ categories.', icon: '📚', size: 'PDF — 48 MB', available: false },
    { title: 'Railway Components Catalogue', desc: 'OHE components, signaling equipment, rolling stock parts, KAWACH systems.', icon: '🚂', size: 'PDF — 12 MB', available: false },
    { title: 'Electrical & Electronics Catalogue', desc: 'Panels, switchgear, cables, LED lighting, VFDs, sensors.', icon: '⚡', size: 'PDF — 8 MB', available: false },
    { title: 'Mechanical & Industrial Catalogue', desc: 'Bearings, fasteners, hydraulics, pneumatics, material handling.', icon: '⚙️', size: 'PDF — 10 MB', available: false },
    { title: 'Green Energy Catalogue', desc: 'Solar panels, Bio-CNG equipment, energy monitoring systems.', icon: '☀️', size: 'PDF — 6 MB', available: false },
    { title: 'Agro Inputs Catalogue', desc: 'Seeds, fertilisers, irrigation equipment, agro machinery.', icon: '🌾', size: 'PDF — 5 MB', available: false },
];

export default function CataloguePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Downloads"
                heading="Product Catalogue Downloads"
                subtitle="Download our product catalogues for offline reference. Full digital catalogue available on jigisha.store."
                breadcrumbs={[{ label: 'Products', href: '/products' }, { label: 'Catalogue' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.browseGrid}>
                        {catalogues.map(cat => (
                            <div key={cat.title} className={styles.browseCard} style={{ opacity: cat.available ? 1 : 0.7 }}>
                                <span className={styles.browseIcon} aria-hidden="true">{cat.icon}</span>
                                <div style={{ flex: 1 }}>
                                    <h3 className={styles.browseLabel}>{cat.title}</h3>
                                    <p className={styles.browseDesc}>{cat.desc}</p>
                                    <p style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-neutral-500)', marginTop: 'var(--space-1)' }}>
                                        {cat.available ? cat.size : 'Available on request'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: 'var(--space-10)', padding: 'var(--space-8)', background: 'var(--color-primary-050)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-primary-100)', textAlign: 'center' }}>
                        <h3 style={{ fontSize: 'var(--text-heading-md)', color: 'var(--color-primary-800)', marginBottom: 'var(--space-3)' }}>
                            Request a Catalogue
                        </h3>
                        <p style={{ color: 'var(--color-neutral-600)', marginBottom: 'var(--space-5)', maxWidth: '480px', margin: '0 auto var(--space-5)' }}>
                            Our catalogues are available on request. Contact our team with your specific category requirements.
                        </p>
                        <a
                            href="mailto:info@jigisha.co.in?subject=Catalogue Request"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: '12px 28px', background: 'var(--color-primary-800)', color: '#ffffff', borderRadius: 'var(--radius-md)', fontWeight: 700, textDecoration: 'none', fontSize: 'var(--text-label-lg)' }}
                        >
                            Request Catalogue <ArrowRight size={16} weight="bold" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Need the full 3M+ catalogue?" body="Access our complete digital catalogue on jigisha.store — searchable, filterable, and always up to date." primaryHref="https://www.jigisha.store" primaryLabel="Visit jigisha.store" secondaryHref="/products/rfq" secondaryLabel="Submit RFQ" />
        </div>
    );
}
