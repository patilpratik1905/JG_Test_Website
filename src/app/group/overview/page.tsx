import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import { ArrowRight, Buildings, Globe, Users, ChartLineUp } from '@phosphor-icons/react/dist/ssr';
import styles from '../group.module.css';
import subsidiariesData from '@/lib/data/subsidiaries.json';

export const metadata: Metadata = {
    title: 'Group Overview | The Group | Jigisha Group',
    description: 'Jigisha Group holding structure — 19 subsidiaries under Jigisha Enterprises, the apex holding company of India\'s Industrial Universe.',
};

const highlights = [
    { Icon: Buildings, num: '19', label: 'Subsidiary Companies', desc: 'Vertically integrated across 12 industrial domains' },
    { Icon: Globe, num: '28+', label: 'Digital Properties', desc: 'Websites, portals, and platforms managed by Jigisha Infotech' },
    { Icon: Users, num: '7,500+', label: 'Approved Vendors', desc: 'Vetted supplier network across 500+ product categories' },
    { Icon: ChartLineUp, num: '3M+', label: 'Products Listed', desc: 'Across jigisha.store and jigisha.online platforms' },
];

const sectorGroups = [
    {
        sector: 'Railways & Metro',
        color: 'var(--color-cat-railway)',
        companies: ['jigisha-railtech', 'jigisha-industrial-services'],
    },
    {
        sector: 'Technology & Digital',
        color: 'var(--color-cat-technology)',
        companies: ['jigisha-infotech', 'jigisha-technologies', 'jigisha-media-vision', 'jigisha-retails'],
    },
    {
        sector: 'Engineering & EPC',
        color: 'var(--color-cat-engineering)',
        companies: ['jigisha-engineering', 'jigisha-industries', 'jigisha-electricals-electronics'],
    },
    {
        sector: 'Green & Environment',
        color: 'var(--color-cat-energy)',
        companies: ['jigisha-green', 'jigisha-envirocare'],
    },
    {
        sector: 'International & Trade',
        color: 'var(--color-cat-logistics)',
        companies: ['jigisha-international', 'jigisha-logistics', 'jigisha-infin'],
    },
    {
        sector: 'Agro, Pharma & Auto',
        color: 'var(--color-cat-agro)',
        companies: ['jigisha-agro-industries', 'jigisha-pharma-healthcare', 'jigisha-automobiles', 'jigisha-defense-technologies'],
    },
];

export default function GroupOverviewPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="The Group"
                heading="Group Overview"
                subtitle="Jigisha Enterprises is the apex holding company of Jigisha Group — managing 19 vertically integrated subsidiaries across India's most critical industrial sectors."
                breadcrumbs={[{ label: 'The Group' }, { label: 'Overview' }]}
            />

            {/* Stat highlights */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-5)' }}>
                        {highlights.map(({ Icon, num, label, desc }) => (
                            <div key={label} style={{ background: '#ffffff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
                                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--color-primary-050)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-600)', flexShrink: 0 }}>
                                    <Icon size={24} weight="duotone" />
                                </div>
                                <div>
                                    <div style={{ fontSize: 'var(--text-heading-lg)', fontWeight: 700, color: 'var(--color-accent-500)', lineHeight: 1 }}>{num}</div>
                                    <div style={{ fontSize: 'var(--text-heading-sm)', fontWeight: 700, color: 'var(--color-neutral-900)', margin: 'var(--space-1) 0' }}>{label}</div>
                                    <div style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)' }}>{desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Holding structure */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Holding Structure</span>
                    <h2 className={styles.sectionHeading}>One Apex. 19 Subsidiaries.</h2>

                    {/* Apex company */}
                    <div style={{ maxWidth: 480, margin: '0 auto var(--space-8)', background: 'var(--color-primary-800)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', textAlign: 'center', border: '2px solid var(--color-accent-400)' }}>
                        <div style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-accent-300)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>Apex Holding Company</div>
                        <div style={{ fontSize: 'var(--text-heading-md)', fontWeight: 700, color: '#ffffff', marginBottom: 'var(--space-1)' }}>Jigisha Enterprises</div>
                        <div style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-primary-200)' }}>India&apos;s Largest Industrial Supermarket · Bhopal, MP</div>
                    </div>

                    {/* Sector groups */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-6)' }}>
                        {sectorGroups.map(group => {
                            const groupSubs = subsidiariesData.filter(s => group.companies.includes(s.slug));
                            return (
                                <div key={group.sector} style={{ border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                                    <div style={{ background: group.color, padding: 'var(--space-3) var(--space-5)' }}>
                                        <span style={{ fontSize: 'var(--text-label-md)', fontWeight: 700, color: '#ffffff', letterSpacing: '0.05em' }}>{group.sector}</span>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 0 }}>
                                        {groupSubs.map((sub, i) => (
                                            <Link
                                                key={sub.slug}
                                                href={`/group/subsidiaries/${sub.slug}`}
                                                style={{ padding: 'var(--space-4) var(--space-5)', borderRight: i % 2 === 0 ? '1px solid var(--color-neutral-200)' : 'none', borderBottom: i < groupSubs.length - 2 ? '1px solid var(--color-neutral-200)' : 'none', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 'var(--space-3)', transition: 'background-color var(--duration-fast)' }}
                                            >
                                                <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-sm)', background: 'var(--color-primary-050)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, color: 'var(--color-primary-800)', flexShrink: 0 }}>
                                                    {sub.name.split(' ')[1]?.[0] ?? 'J'}
                                                </div>
                                                <div>
                                                    <div style={{ fontSize: 'var(--text-body-sm)', fontWeight: 600, color: 'var(--color-neutral-900)' }}>{sub.name.replace('Jigisha ', '').replace(' Pvt Ltd', '')}</div>
                                                    <div style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-neutral-500)' }}>{sub.sector}</div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Explore all 19 Group Companies"
                body="Deep-dive into each subsidiary — scope, products, certifications, and web portals."
                primaryHref="/group/subsidiaries"
                primaryLabel="All 19 Companies"
                secondaryHref="/group/structure"
                secondaryLabel="View Org Chart"
            />
        </div>
    );
}
