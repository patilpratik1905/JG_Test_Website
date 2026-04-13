import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Card from '@/components/ui/Card';
import styles from './industries.module.css';
import industriesData from '@/lib/data/industries.json';

export const metadata: Metadata = {
    title: 'Industries We Serve | Jigisha Group',
    description: 'Jigisha Group supplies products and solutions across 12+ critical sectors including Railways, Defence, Energy, Infrastructure, and Heavy Manufacturing.',
};

export default function IndustriesIndexPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Sectors"
                heading="Industries We Serve"
                subtitle="Powering India's core economy. Jigisha Group is deeply embedded in the supply chains of every major infrastructural and industrial sector."
                breadcrumbs={[{ label: 'Industries' }]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Our Footprint</span>
                    <h2 className={styles.sectionHeading}>Powering 12+ Critical Domains</h2>

                    <div className={styles.grid}>
                        {industriesData.map((ind) => (
                            <Card
                                key={ind.id}
                                variant="standard"
                                href={`/industries/${ind.slug}`}
                                eyebrow={ind.icon}
                                heading={ind.name}
                                body={ind.description}
                                cta="View Industry Focus"
                            />
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Don't see your industry?" body="With 3 million+ products, we likely have the supply chain solution you need." primaryHref="/contact" primaryLabel="Contact Sourcing Desk" />
        </div>
    );
}
