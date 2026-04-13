import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import ProductBrowser from '@/components/features/ProductBrowser';
import Badge from '@/components/ui/Badge';
import styles from '../products.module.css';
import productsData from '@/lib/data/products.json';
import type { Product } from '@/components/features/ProductBrowser';

export const metadata: Metadata = {
    title: 'GeM & IREPS Listed Products | Jigisha Group',
    description: 'Browse Jigisha Group\'s Government e-Marketplace (GeM) and IREPS registered products for government and railway procurement.',
};

const gemProducts = (productsData as Product[]).filter(p => p.gemListed || p.irepsListed);

export default function GemIrepsPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Government Procurement"
                heading="GeM & IREPS Listed Products"
                subtitle="Jigisha Group is registered on Government e-Marketplace (GeM) and Indian Railways e-Procurement System (IREPS). Browse our government-procurement-ready catalogue."
                breadcrumbs={[{ label: 'Products', href: '/products' }, { label: 'GeM / IREPS' }]}
            />

            {/* Trust bar */}
            <div style={{ background: 'var(--color-primary-800)', padding: 'var(--space-4) 0' }}>
                <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--gutter-mobile)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' }}>
                    <Badge variant="success" size="sm" dot>GeM Registered Supplier</Badge>
                    <Badge variant="railway" size="sm" dot>IREPS Registered</Badge>
                    <Badge variant="default" size="sm" dot>RDSO Compliant</Badge>
                    <Badge variant="gold" size="sm" dot>24×7 Supply Support</Badge>
                </div>
            </div>

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.browserHeader}>
                        <div>
                            <span className={styles.sectionEyebrow}>Government Catalogue</span>
                            <h2 className={styles.sectionHeading}>
                                {gemProducts.length} GeM / IREPS Listed Products
                            </h2>
                        </div>
                    </div>
                    <ProductBrowser
                        products={productsData as Product[]}
                        gemOnly={true}
                    />
                </div>
            </section>

            <CTAStrip
                variant="navy"
                eyebrow="Government Procurement"
                heading="Need RDSO-Compliant Supply for a Tender?"
                body="Our GeM and IREPS registered products are ready for government procurement. Submit your tender requirements for a compliant quotation."
                primaryHref="/products/rfq"
                primaryLabel="Submit Tender RFQ"
                secondaryHref="/contact"
                secondaryLabel="Contact Procurement Desk"
            />
        </div>
    );
}
