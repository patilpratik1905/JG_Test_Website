import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../media.module.css';

export const metadata: Metadata = {
    title: 'Catalogue | Media | Jigisha Group',
    description: 'Download Jigisha Group product and services catalogues — railway components, electrical, mechanical, green energy, and more.',
};

const catalogues = [
    { title: 'Jigisha Group — Master Catalogue 2026', icon: '📚', desc: 'Complete product and services listing across all 19 subsidiaries.', type: 'Group', available: false },
    { title: 'Railway Components Catalogue', icon: '🚂', desc: 'OHE components, signaling equipment, rolling stock parts, KAWACH systems.', type: 'Railway', available: false },
    { title: 'Electrical & Electronics Catalogue', icon: '⚡', desc: 'Panels, switchgear, cables, LED lighting, VFDs, sensors.', type: 'Electrical', available: false },
    { title: 'Mechanical & Industrial Catalogue', icon: '⚙️', desc: 'Bearings, fasteners, hydraulics, pneumatics, material handling.', type: 'Mechanical', available: false },
    { title: 'Green Energy Catalogue', icon: '☀️', desc: 'Solar panels, Bio-CNG equipment, energy monitoring systems.', type: 'Green Energy', available: false },
    { title: 'Agro Inputs Catalogue', icon: '🌾', desc: 'Seeds, fertilisers, irrigation equipment, agro machinery.', type: 'Agriculture', available: false },
    { title: 'Services Catalogue', icon: '🔧', desc: 'ICBMRO, AMC, SITC, EPC, and facility management services.', type: 'Services', available: false },
    { title: 'GeM / IREPS Product List', icon: '🏛️', desc: 'Government e-Marketplace and IREPS registered products.', type: 'Government', available: true },
];

export default function MediaCataloguePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Downloads"
                heading="Product & Services Catalogues"
                subtitle="Download Jigisha Group's product and services catalogues for offline reference. Full digital catalogue available on jigisha.store."
                breadcrumbs={[{ label: 'Media', href: '/media' }, { label: 'Catalogue' }]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.mediaGrid}>
                        {catalogues.map(cat => (
                            <div key={cat.title} className={styles.mediaCard} style={{ opacity: cat.available ? 1 : 0.75 }}>
                                <div className={styles.mediaCardTop} aria-hidden="true">{cat.icon}</div>
                                <div className={styles.mediaCardBody}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                                        <Badge variant="default" size="sm">{cat.type}</Badge>
                                        {cat.available
                                            ? <Badge variant="success" size="sm" dot>Available</Badge>
                                            : <Badge variant="neutral" size="sm">On Request</Badge>
                                        }
                                    </div>
                                    <h3 className={styles.mediaCardTitle}>{cat.title}</h3>
                                    <p className={styles.mediaCardDesc}>{cat.desc}</p>
                                    {cat.available
                                        ? <Link href="/products/gem-ireps" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', marginTop: 'var(--space-3)', fontSize: 'var(--text-label-sm)', fontWeight: 700, color: 'var(--color-primary-600)', textDecoration: 'none' }}>
                                            View Online <ArrowRight size={12} weight="bold" aria-hidden="true" />
                                        </Link>
                                        : <a href="mailto:info@jigisha.co.in?subject=Catalogue Request" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', marginTop: 'var(--space-3)', fontSize: 'var(--text-label-sm)', fontWeight: 700, color: 'var(--color-neutral-500)', textDecoration: 'none' }}>
                                            Request by Email →
                                        </a>
                                    }
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: 'var(--space-10)', padding: 'var(--space-8)', background: 'var(--color-primary-050)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-primary-100)', textAlign: 'center' }}>
                        <h3 style={{ fontSize: 'var(--text-heading-md)', color: 'var(--color-primary-800)', marginBottom: 'var(--space-3)' }}>Full 3M+ Digital Catalogue</h3>
                        <p style={{ color: 'var(--color-neutral-600)', marginBottom: 'var(--space-5)', maxWidth: 480, margin: '0 auto var(--space-5)' }}>
                            Our complete digital catalogue is available on jigisha.store — searchable, filterable, and always up to date.
                        </p>
                        <a href="https://www.jigisha.store" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: '12px 28px', background: 'var(--color-primary-800)', color: '#ffffff', borderRadius: 'var(--radius-md)', fontWeight: 700, textDecoration: 'none', fontSize: 'var(--text-label-lg)' }}>
                            Visit jigisha.store <ArrowRight size={16} weight="bold" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Need a custom product list?" body="Submit an RFQ with your requirements and we'll provide a tailored product list." primaryHref="/products/rfq" primaryLabel="Submit RFQ" />
        </div>
    );
}
