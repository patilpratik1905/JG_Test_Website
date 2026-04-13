import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../media.module.css';

export const metadata: Metadata = {
    title: 'Portfolio | Media | Jigisha Group',
    description: 'Jigisha Group project portfolio — delivered EPC, SITC, ICBMRO, and supply chain projects across Indian Railways, Metro Rail, and industrial sectors.',
};

const projects = [
    {
        title: 'OHE SITC — Central Railway Zone',
        category: 'Railway',
        type: 'SITC',
        client: 'Indian Railways — Central Zone',
        scope: 'Supply, Installation, Testing & Commissioning of 25kV AC Overhead Equipment across 45km of electrified track. RDSO-approved components throughout.',
        highlights: ['45 km OHE commissioned', 'RDSO-compliant execution', 'Completed ahead of schedule'],
        year: '2025',
    },
    {
        title: 'KAWACH Component Supply — Western Railway',
        category: 'Railway',
        type: 'Supply',
        client: 'Indian Railways — Western Zone',
        scope: 'Supply of KAWACH Automatic Train Protection system trackside antenna units and onboard equipment for 120 locomotives across Western Railway.',
        highlights: ['120 locos equipped', 'RDSO/SPN/TC certified', 'Zero defect delivery'],
        year: '2025',
    },
    {
        title: 'Solar Rooftop SITC — Industrial Campus',
        category: 'Green Energy',
        type: 'EPC',
        client: 'Large Manufacturing OEM, Pune',
        scope: 'Turnkey solar rooftop installation — 500kW capacity. Supply of Tier-1 panels, inverters, mounting structures, and grid integration. MNRE-compliant.',
        highlights: ['500 kW installed', 'MNRE compliant', '25-year performance warranty'],
        year: '2026',
    },
    {
        title: 'Station Electrification — Metro Rail Corporation',
        category: 'Metro Rail',
        type: 'EPC',
        client: 'Metro Rail Corporation',
        scope: 'Complete E&M electrification package for 3 metro stations — LT/HT distribution, LED lighting, escalator electrical, CCTV, and PA systems.',
        highlights: ['3 stations delivered', 'LED energy savings 40%', 'On-time handover'],
        year: '2025',
    },
    {
        title: 'Industrial MRO Supply — Steel Plant',
        category: 'Manufacturing',
        type: 'Supply',
        client: 'Integrated Steel Plant, Chhattisgarh',
        scope: 'Annual MRO supply contract — bearings, fasteners, electrical consumables, hydraulic components, and safety equipment. 500+ SKUs, monthly delivery.',
        highlights: ['500+ SKUs monthly', '99.2% on-time delivery', '3-year AMC contract'],
        year: '2024',
    },
    {
        title: 'Agro Irrigation Project — FPO Cluster',
        category: 'Agriculture',
        type: 'Supply & Installation',
        client: 'Farmer Producer Organisation, MP',
        scope: 'Supply and installation of drip irrigation systems for 200-acre FPO cluster. MNRE-approved solar pumps for 15 farmers. Training and AMC included.',
        highlights: ['200 acres covered', '15 solar pumps', 'FPO capacity building'],
        year: '2026',
    },
];

const categoryVariant = (cat: string) => {
    if (cat === 'Railway') return 'railway' as const;
    if (cat === 'Metro Rail') return 'railway' as const;
    if (cat === 'Green Energy') return 'energy' as const;
    if (cat === 'Agriculture') return 'agro' as const;
    return 'engineering' as const;
};

export default function PortfolioPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Project Showcase"
                heading="Portfolio"
                subtitle="A selection of delivered projects across Indian Railways, Metro Rail, green energy, manufacturing, and agriculture — demonstrating Jigisha Group's execution capability."
                breadcrumbs={[{ label: 'Media', href: '/media' }, { label: 'Portfolio' }]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                        {projects.map(project => (
                            <article key={project.title} style={{ background: '#ffffff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-5)' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                                    <div>
                                        <h3 style={{ fontSize: 'var(--text-heading-md)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-2)' }}>{project.title}</h3>
                                        <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)', margin: 0 }}>Client: {project.client}</p>
                                    </div>
                                    <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', flexShrink: 0 }}>
                                        <Badge variant={categoryVariant(project.category)} size="sm">{project.category}</Badge>
                                        <Badge variant="default" size="sm">{project.type}</Badge>
                                        <Badge variant="neutral" size="sm">{project.year}</Badge>
                                    </div>
                                </div>
                                <p style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-neutral-700)', lineHeight: 1.6, margin: 0 }}>{project.scope}</p>
                                <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                                    {project.highlights.map(h => (
                                        <span key={h} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--text-label-sm)', color: 'var(--color-success-500)', fontWeight: 600 }}>
                                            ✓ {h}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="gold"
                heading="Have a project requirement?"
                body="Submit your project scope and our team will respond with a proposal within 48 hours."
                primaryHref="/products/rfq"
                primaryLabel="Submit Project RFQ"
                secondaryHref="/contact"
                secondaryLabel="Contact Project Team"
            />
        </div>
    );
}
