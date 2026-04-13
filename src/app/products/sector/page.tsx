import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../products.module.css';
import industriesData from '@/lib/data/industries.json';

export const metadata: Metadata = {
    title: 'Browse Products by Sector | Jigisha Group',
    description: 'Find industrial products filtered by your industry sector — Railways, Defence, Energy, Healthcare, Agriculture, and more.',
};

export default function ProductsBySectorPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Browse by Sector"
                heading="Products by Industry Sector"
                subtitle="Select your industry to browse products relevant to your procurement needs."
                breadcrumbs={[{ label: 'Products', href: '/products' }, { label: 'By Sector' }]}
            />
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.browseGrid}>
                        {industriesData.map(ind => (
                            <Link
                                key={ind.slug}
                                href={`/products/sector/${ind.slug}`}
                                className={styles.browseCard}
                            >
                                <span className={styles.browseIcon} aria-hidden="true">{ind.icon}</span>
                                <div>
                                    <h3 className={styles.browseLabel}>{ind.name}</h3>
                                    <p className={styles.browseDesc}>{ind.key_offerings[0]}</p>
                                </div>
                                <ArrowRight size={16} weight="bold" className={styles.browseArrow} aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <CTAStrip variant="navy" heading="Can't find what you need?" body="Submit an RFQ and our sourcing team will find it from our 7,500+ vendor network." primaryHref="/products/rfq" primaryLabel="Submit RFQ" />
        </div>
    );
}
