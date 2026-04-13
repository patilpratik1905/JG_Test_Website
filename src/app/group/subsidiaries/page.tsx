import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../group.module.css';
import subsidiariesData from '@/lib/data/subsidiaries.json';

export const metadata: Metadata = {
    title: 'Our 19 Group Companies | Jigisha Group',
    description: 'Explore the 19 vertically integrated subsidiaries of Jigisha Group, spanning railways, defence, metro, infrastructure, pharma, and more.',
};

/* Map sector string → Badge variant */
function sectorVariant(sector: string) {
    const s = sector.toLowerCase();
    if (s.includes('railway') || s.includes('metro')) return 'railway' as const;
    if (s.includes('defence') || s.includes('aerospace')) return 'defence' as const;
    if (s.includes('energy') || s.includes('green')) return 'energy' as const;
    if (s.includes('tech') || s.includes('it') || s.includes('digital') || s.includes('infotech')) return 'technology' as const;
    if (s.includes('agro') || s.includes('agriculture')) return 'agro' as const;
    if (s.includes('pharma') || s.includes('health')) return 'healthcare' as const;
    if (s.includes('engineering') || s.includes('epc') || s.includes('industrial')) return 'engineering' as const;
    if (s.includes('logistics') || s.includes('finance')) return 'logistics' as const;
    return 'default' as const;
}

export default function SubsidiariesIndexPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="The Group"
                heading="Our 19 Group Companies"
                subtitle="One unified ecosystem. 19 specialised domains. From precision engineering to artificial intelligence, explore the companies that make up India's Industrial Universe."
                breadcrumbs={[{ label: 'Our Group', href: '/about/our-group' }, { label: 'Subsidiaries' }]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Industrial Domains</span>
                    <h2 className={styles.sectionHeading}>The Jigisha Ecosystem</h2>

                    <div className={styles.subGrid}>
                        {subsidiariesData.map((sub) => (
                            <Link key={sub.id} href={`/group/subsidiaries/${sub.slug}`} className={styles.subCard}>
                                <div className={styles.subCardTop}>
                                    <div className={styles.subLogoMock} aria-hidden="true">
                                        {sub.name.split(' ')[1]?.[0] || 'J'}
                                    </div>
                                    <Badge variant={sectorVariant(sub.sector)} size="sm">
                                        {sub.sector}
                                    </Badge>
                                </div>
                                <h3 className={styles.subTitle}>{sub.name}</h3>
                                <p className={styles.subFocus}>{sub.tagline}</p>
                                <p className={styles.subDesc}>{sub.description}</p>
                                <span className={styles.subLink}>View Profile <ArrowRight size={16} weight="bold" /></span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Want to explore our products?" body="Browse across all subsidiary catalogues on our unified vendor portal." primaryHref="https://www.jigisha.store" primaryLabel="Visit jigisha.store" />
        </div>
    );
}
