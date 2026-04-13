import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import ProductBrowser from '@/components/features/ProductBrowser';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from './products.module.css';
import productsData from '@/lib/data/products.json';
import type { Product } from '@/components/features/ProductBrowser';

export const metadata: Metadata = {
    title: 'Industrial Supermarket — 3M+ Products | Jigisha Group',
    description: 'Browse India\'s largest industrial product catalogue. 3 million+ products across 500+ categories — RDSO-compliant, GeM-listed, and ready to ship.',
};

const browseLinks = [
    { href: '/products/sector', label: 'Browse by Sector', icon: '🏭', desc: 'Filter by industry vertical' },
    { href: '/products/subsidiary', label: 'Browse by Company', icon: '🏢', desc: 'Products by Jigisha subsidiary' },
    { href: '/products/gem-ireps', label: 'GeM / IREPS Products', icon: '🏛️', desc: 'Government procurement listed' },
    { href: '/products/catalogue', label: 'Download Catalogue', icon: '📄', desc: 'PDF & digital catalogues' },
];

export default function ProductsPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="The Industrial Supermarket"
                heading="3 Million+ Products. One Platform."
                subtitle="India's most comprehensive industrial procurement catalogue — RDSO-compliant, GeM-listed, and backed by 7,500+ approved vendors."
                breadcrumbs={[{ label: 'Products' }]}
            />

            {/* Browse mode shortcuts */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.browseGrid}>
                        {browseLinks.map(link => (
                            <Link key={link.href} href={link.href} className={styles.browseCard}>
                                <span className={styles.browseIcon} aria-hidden="true">{link.icon}</span>
                                <div>
                                    <h3 className={styles.browseLabel}>{link.label}</h3>
                                    <p className={styles.browseDesc}>{link.desc}</p>
                                </div>
                                <ArrowRight size={16} weight="bold" className={styles.browseArrow} aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product browser */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.browserHeader}>
                        <div>
                            <span className={styles.sectionEyebrow}>Sample Catalogue</span>
                            <h2 className={styles.sectionHeading}>Browse Products</h2>
                        </div>
                        <a
                            href="https://www.jigisha.store"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.storeLink}
                        >
                            Full 3M+ catalogue on jigisha.store
                            <ArrowRight size={14} weight="bold" aria-hidden="true" />
                        </a>
                    </div>
                    <ProductBrowser products={productsData as Product[]} />
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Have a specific Bill of Materials?"
                body="Submit your BOM or tender requirements and our procurement team will respond within 24 hours."
                primaryHref="/products/rfq"
                primaryLabel="Submit RFQ"
                secondaryHref="https://www.jigisha.store"
                secondaryLabel="Visit jigisha.store"
            />
        </div>
    );
}
