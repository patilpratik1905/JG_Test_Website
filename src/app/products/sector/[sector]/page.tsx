import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import ProductBrowser from '@/components/features/ProductBrowser';
import styles from '../../products.module.css';
import productsData from '@/lib/data/products.json';
import industriesData from '@/lib/data/industries.json';
import type { Product } from '@/components/features/ProductBrowser';

export async function generateStaticParams() {
    return industriesData.map(ind => ({ sector: ind.slug }));
}

export async function generateMetadata(
    { params }: { params: Promise<{ sector: string }> }
): Promise<Metadata> {
    const { sector } = await params;
    const industry = industriesData.find(i => i.slug === sector);
    if (!industry) return { title: 'Not Found | Jigisha Group' };
    return {
        title: `${industry.name} Products | Jigisha Group`,
        description: `Industrial products for the ${industry.name} sector from Jigisha Group's 3M+ catalogue.`,
    };
}

export default async function ProductsBySectorDetailPage(
    { params }: { params: Promise<{ sector: string }> }
) {
    const { sector } = await params;
    const industry = industriesData.find(i => i.slug === sector);
    if (!industry) notFound();

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow={`${industry.icon} ${industry.name} Products`}
                heading={`Products for ${industry.name}`}
                subtitle={`Browse our catalogue of products relevant to the ${industry.name} sector.`}
                breadcrumbs={[
                    { label: 'Products', href: '/products' },
                    { label: 'By Sector', href: '/products/sector' },
                    { label: industry.name },
                ]}
            />
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <ProductBrowser
                        products={productsData as Product[]}
                        defaultSector={sector}
                    />
                </div>
            </section>
            <CTAStrip variant="gold" heading={`Need more ${industry.name} products?`} body="Our full catalogue has 3M+ products. Submit an RFQ for anything not shown here." primaryHref="/products/rfq" primaryLabel="Submit RFQ" />
        </div>
    );
}
