import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../group.module.css';
import subsidiariesData from '@/lib/data/subsidiaries.json';

export const metadata: Metadata = {
    title: 'Group Structure | The Group | Jigisha Group',
    description: 'Jigisha Group ownership hierarchy and organisational structure — 19 wholly owned subsidiaries under Jigisha Enterprises.',
};

function sectorVariant(sector: string) {
    const s = sector.toLowerCase();
    if (s.includes('railway') || s.includes('metro')) return 'railway' as const;
    if (s.includes('defence') || s.includes('aerospace')) return 'defence' as const;
    if (s.includes('energy') || s.includes('green')) return 'energy' as const;
    if (s.includes('tech') || s.includes('it') || s.includes('digital') || s.includes('infotech')) return 'technology' as const;
    if (s.includes('agro') || s.includes('agriculture')) return 'agro' as const;
    if (s.includes('pharma') || s.includes('health')) return 'healthcare' as const;
    if (s.includes('engineering') || s.includes('epc') || s.includes('industrial')) return 'engineering' as const;
    return 'logistics' as const;
}

export default function GroupStructurePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Ownership Hierarchy"
                heading="Group Structure"
                subtitle="Jigisha Group operates as a unified conglomerate with Jigisha Enterprises as the apex holding company, wholly owning all 19 subsidiaries."
                breadcrumbs={[{ label: 'The Group', href: '/group/overview' }, { label: 'Group Structure' }]}
            />

            {/* Apex */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Ownership Structure</span>
                    <h2 className={styles.sectionHeading}>Jigisha Enterprises — Apex Holding Company</h2>

                    <div style={{ maxWidth: 600, margin: '0 auto var(--space-10)', background: 'var(--color-primary-800)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-8)', textAlign: 'center', border: '3px solid var(--color-accent-400)' }}>
                        <div style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-accent-300)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 'var(--space-3)' }}>Apex Holding Entity</div>
                        <div style={{ fontSize: 'var(--text-heading-lg)', fontWeight: 700, color: '#ffffff', marginBottom: 'var(--space-2)' }}>Jigisha Enterprises</div>
                        <div style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-primary-200)', marginBottom: 'var(--space-4)' }}>India&apos;s Largest Industrial Supermarket</div>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                            <Badge variant="gold" size="sm">GeM Registered</Badge>
                            <Badge variant="gold" size="sm">IREPS Registered</Badge>
                            <Badge variant="gold" size="sm">RDSO Compliant</Badge>
                        </div>
                        <div style={{ marginTop: 'var(--space-4)', fontSize: 'var(--text-body-sm)', color: 'rgba(255,255,255,0.50)' }}>
                            Registered: Ahmedabad · HQ: Bhopal · Works: Bhanpur
                        </div>
                    </div>

                    {/* Connector line visual */}
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)', color: 'var(--color-neutral-300)', fontSize: 'var(--text-heading-lg)' }} aria-hidden="true">↓ 100% Ownership ↓</div>

                    {/* All 19 subsidiaries table */}
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                            <thead>
                                <tr style={{ background: 'var(--color-primary-800)' }}>
                                    <th style={{ padding: 'var(--space-3) var(--space-5)', textAlign: 'left', fontSize: 'var(--text-label-md)', fontWeight: 600, color: '#ffffff', whiteSpace: 'nowrap' }}>#</th>
                                    <th style={{ padding: 'var(--space-3) var(--space-5)', textAlign: 'left', fontSize: 'var(--text-label-md)', fontWeight: 600, color: '#ffffff' }}>Company Name</th>
                                    <th style={{ padding: 'var(--space-3) var(--space-5)', textAlign: 'left', fontSize: 'var(--text-label-md)', fontWeight: 600, color: '#ffffff' }}>Sector</th>
                                    <th style={{ padding: 'var(--space-3) var(--space-5)', textAlign: 'left', fontSize: 'var(--text-label-md)', fontWeight: 600, color: '#ffffff' }}>Ownership</th>
                                    <th style={{ padding: 'var(--space-3) var(--space-5)', textAlign: 'left', fontSize: 'var(--text-label-md)', fontWeight: 600, color: '#ffffff' }}>Profile</th>
                                </tr>
                            </thead>
                            <tbody>
                                {subsidiariesData.map((sub, i) => (
                                    <tr key={sub.slug} style={{ background: i % 2 === 0 ? '#ffffff' : 'var(--color-neutral-050)', borderBottom: '1px solid var(--color-neutral-200)' }}>
                                        <td style={{ padding: 'var(--space-3) var(--space-5)', fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)', fontWeight: 600 }}>{sub.number}</td>
                                        <td style={{ padding: 'var(--space-3) var(--space-5)', fontSize: 'var(--text-body-md)', fontWeight: 600, color: 'var(--color-neutral-900)' }}>{sub.name}</td>
                                        <td style={{ padding: 'var(--space-3) var(--space-5)' }}>
                                            <Badge variant={sectorVariant(sub.sector)} size="sm">{sub.sector}</Badge>
                                        </td>
                                        <td style={{ padding: 'var(--space-3) var(--space-5)', fontSize: 'var(--text-body-sm)', color: 'var(--color-success-500)', fontWeight: 600 }}>100% Wholly Owned</td>
                                        <td style={{ padding: 'var(--space-3) var(--space-5)' }}>
                                            <Link href={`/group/subsidiaries/${sub.slug}`} style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-primary-600)', fontWeight: 700, textDecoration: 'none' }}>
                                                View →
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Explore the full subsidiary ecosystem"
                body="Each company profile includes scope of work, certifications, and web portals."
                primaryHref="/group/subsidiaries"
                primaryLabel="All 19 Companies"
                secondaryHref="/group/overview"
                secondaryLabel="Group Overview"
            />
        </div>
    );
}
