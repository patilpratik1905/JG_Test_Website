import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../products.module.css';
import subsidiariesData from '@/lib/data/subsidiaries.json';

export const metadata: Metadata = {
    title: 'Browse Products by Subsidiary | Jigisha Group',
    description: 'Browse products from each of Jigisha Group\'s 19 specialised subsidiaries.',
};

function sectorVariant(sector: string) {
    const s = sector.toLowerCase();
    if (s.includes('railway') || s.includes('metro')) return 'railway' as const;
    if (s.includes('defence')) return 'defence' as const;
    if (s.includes('energy') || s.includes('green')) return 'energy' as const;
    if (s.includes('tech') || s.includes('it')) return 'technology' as const;
    if (s.includes('agro')) return 'agro' as const;
    if (s.includes('pharma') || s.includes('health')) return 'healthcare' as const;
    if (s.includes('engineering') || s.includes('industrial')) return 'engineering' as const;
    return 'default' as const;
}

export default function ProductsBySubsidiaryPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Browse by Company"
                heading="Products by Jigisha Subsidiary"
                subtitle="Each of our 19 subsidiaries specialises in a distinct industrial domain. Browse products by company."
                breadcrumbs={[{ label: 'Products', href: '/products' }, { label: 'By Company' }]}
            />
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.browseGrid}>
                        {subsidiariesData.map(sub => (
                            <Link
                                key={sub.slug}
                                href={`/products/subsidiary/${sub.slug}`}
                                className={styles.browseCard}
                            >
                                <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: 'var(--color-primary-050)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18, color: 'var(--color-primary-800)', flexShrink: 0 }}>
                                    {sub.name.split(' ')[1]?.[0] ?? 'J'}
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <h3 className={styles.browseLabel} style={{ fontSize: 'var(--text-body-md)' }}>{sub.name}</h3>
                                    <Badge variant={sectorVariant(sub.sector)} size="sm">{sub.sector}</Badge>
                                </div>
                                <ArrowRight size={14} weight="bold" className={styles.browseArrow} aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <CTAStrip variant="navy" heading="Need products from multiple subsidiaries?" body="Submit a single RFQ and we'll coordinate across all relevant companies." primaryHref="/products/rfq" primaryLabel="Submit RFQ" />
        </div>
    );
}
