import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import ProductBrowser from '@/components/features/ProductBrowser';
import styles from '../../products.module.css';
import productsData from '@/lib/data/products.json';
import subsidiariesData from '@/lib/data/subsidiaries.json';
import type { Product } from '@/components/features/ProductBrowser';

export async function generateStaticParams() {
    return subsidiariesData.map(sub => ({ slug: sub.slug }));
}

export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const sub = subsidiariesData.find(s => s.slug === slug);
    if (!sub) return { title: 'Not Found | Jigisha Group' };
    return {
        title: `${sub.name} Products | Jigisha Group`,
        description: `Browse products from ${sub.name} — ${sub.tagline}`,
    };
}

export default async function ProductsBySubsidiaryDetailPage(
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const sub = subsidiariesData.find(s => s.slug === slug);
    if (!sub) notFound();

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Products by Company"
                heading={`${sub.name} Products`}
                subtitle={sub.tagline}
                breadcrumbs={[
                    { label: 'Products', href: '/products' },
                    { label: 'By Company', href: '/products/subsidiary' },
                    { label: sub.name },
                ]}
            />
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <ProductBrowser
                        products={productsData as Product[]}
                        defaultSubsidiary={slug}
                    />
                </div>
            </section>
            <CTAStrip variant="gold" heading={`Enquire with ${sub.name}`} body="Submit an RFQ and our team will respond within 24 hours." primaryHref={`/products/rfq?subsidiary=${slug}`} primaryLabel="Submit RFQ" secondaryHref={`/group/subsidiaries/${slug}`} secondaryLabel="Company Profile" />
        </div>
    );
}
