import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../group.module.css';

export const metadata: Metadata = {
    title: 'IT Infrastructure | The Group | Jigisha Group',
    description: 'Jigisha Group\'s 28+ digital properties — websites, portals, and platforms managed by Jigisha Infotech across all subsidiaries.',
};

type DomainStatus = 'LIVE' | 'ACTIVE' | 'DEVELOPMENT' | 'PLANNED';

const domains: { domain: string; entity: string; purpose: string; status: DomainStatus }[] = [
    { domain: 'www.jigisha.co.in', entity: 'Jigisha Enterprises', purpose: 'India Operations Portal (this website)', status: 'LIVE' },
    { domain: 'www.jigisha.in', entity: 'Jigisha Enterprises', purpose: 'Primary corporate website', status: 'LIVE' },
    { domain: 'www.jigisha.store', entity: 'Jigisha Enterprises', purpose: 'B2B vendor portal — 3M+ products', status: 'LIVE' },
    { domain: 'www.jigisha.online', entity: 'Jigisha Enterprises', purpose: 'B2B buyer portal', status: 'LIVE' },
    { domain: 'www.jigisharailtech.com', entity: 'Jigisha Railtech', purpose: 'Railway technology subsidiary portal', status: 'LIVE' },
    { domain: 'www.jigisharailtech.in', entity: 'Jigisha Railtech', purpose: 'Railway technology India portal', status: 'ACTIVE' },
    { domain: 'www.jigisharailtech.online', entity: 'Jigisha Railtech', purpose: 'Railway technology online portal', status: 'ACTIVE' },
    { domain: 'www.jigisha.global', entity: 'Jigisha International', purpose: 'International business portal', status: 'ACTIVE' },
    { domain: 'www.jigisharetail.com', entity: 'Jigisha Retails', purpose: 'B2C retail platform', status: 'LIVE' },
    { domain: 'www.jigisharetail.in', entity: 'Jigisha Retails', purpose: 'B2C retail India portal', status: 'ACTIVE' },
    { domain: 'www.jigisha.shop', entity: 'Jigisha Retails', purpose: 'E-commerce shop portal', status: 'ACTIVE' },
    { domain: 'www.jigisha.world', entity: 'Jigisha Retails', purpose: 'Global retail portal', status: 'ACTIVE' },
    { domain: 'www.jigishainfotech.com', entity: 'Jigisha Infotech', purpose: 'IT & digital services portal', status: 'ACTIVE' },
    { domain: 'www.jigishaagro.com', entity: 'Jigisha Agro Industries', purpose: 'Agro-industrial portal', status: 'ACTIVE' },
    { domain: 'www.jigishaelectricals.com', entity: 'Jigisha Electricals', purpose: 'Electrical products portal', status: 'ACTIVE' },
    { domain: 'www.jigishaelectronics.com', entity: 'Jigisha Electricals', purpose: 'Electronics products portal', status: 'ACTIVE' },
    { domain: 'www.jigishaautomobiles.com', entity: 'Jigisha Automobiles', purpose: 'Automotive products portal', status: 'ACTIVE' },
    { domain: 'www.jigisha.green', entity: 'Jigisha Green', purpose: 'Green energy portal', status: 'ACTIVE' },
    { domain: 'www.jigisha.technology', entity: 'Jigisha Technologies', purpose: 'Advanced technology portal', status: 'ACTIVE' },
    { domain: 'www.jigisha.media', entity: 'Jigisha Media Vision', purpose: 'Media & content portal', status: 'ACTIVE' },
    { domain: 'www.innews.org', entity: 'Jigisha Media Vision', purpose: 'In-News industrial media platform', status: 'ACTIVE' },
    { domain: 'www.innews.world', entity: 'Jigisha Media Vision', purpose: 'In-News global media platform', status: 'ACTIVE' },
    { domain: 'www.jigisha.engineering', entity: 'Jigisha Engineering', purpose: 'EPC & engineering portal', status: 'ACTIVE' },
    { domain: 'www.jigishaenviro.com', entity: 'Jigisha Envirocare', purpose: 'Environmental services portal', status: 'ACTIVE' },
    { domain: 'www.jigisha.services', entity: 'Jigisha Industrial Services', purpose: 'Industrial services portal', status: 'ACTIVE' },
    { domain: 'www.jigisha.online', entity: 'Jigisha Enterprises', purpose: 'Buyer portal', status: 'LIVE' },
    { domain: 'jishabot.jigisha.in', entity: 'Jigisha Infotech', purpose: 'JiSHAbot AI platform', status: 'DEVELOPMENT' },
    { domain: 'www.jigisha.academy', entity: 'Jigisha Infotech', purpose: 'Jigisha Academy LMS', status: 'PLANNED' },
];

const statusVariant = (status: DomainStatus) => {
    if (status === 'LIVE') return 'success' as const;
    if (status === 'ACTIVE') return 'default' as const;
    if (status === 'DEVELOPMENT') return 'warning' as const;
    return 'neutral' as const;
};

export default function ITInfrastructurePage() {
    const liveDomains = domains.filter(d => d.status === 'LIVE').length;
    const activeDomains = domains.filter(d => d.status === 'ACTIVE').length;

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Digital Infrastructure"
                heading="IT Infrastructure — 28+ Digital Properties"
                subtitle="Jigisha Infotech manages the group's entire digital ecosystem — 28+ domains, portals, and platforms powering India's Industrial Universe."
                breadcrumbs={[{ label: 'The Group', href: '/group/overview' }, { label: 'IT Infrastructure' }]}
            />

            {/* Stats */}
            <div style={{ background: 'var(--color-primary-800)', padding: 'var(--space-5) 0' }}>
                <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--gutter-mobile)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span style={{ fontSize: 'var(--text-heading-md)', fontWeight: 700, color: 'var(--color-accent-300)', lineHeight: 1 }}>{domains.length}+</span>
                        <span style={{ fontSize: 'var(--text-label-sm)', color: 'rgba(255,255,255,0.55)' }}>Total Domains</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span style={{ fontSize: 'var(--text-heading-md)', fontWeight: 700, color: 'var(--color-success-500)', lineHeight: 1 }}>{liveDomains}</span>
                        <span style={{ fontSize: 'var(--text-label-sm)', color: 'rgba(255,255,255,0.55)' }}>LIVE</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span style={{ fontSize: 'var(--text-heading-md)', fontWeight: 700, color: 'var(--color-primary-200)', lineHeight: 1 }}>{activeDomains}</span>
                        <span style={{ fontSize: 'var(--text-label-sm)', color: 'rgba(255,255,255,0.55)' }}>ACTIVE</span>
                    </div>
                    <Badge variant="dark" size="sm" dot>Managed by Jigisha Infotech</Badge>
                </div>
            </div>

            {/* Domain table */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Domain Registry</span>
                    <h2 className={styles.sectionHeading}>Complete Digital Property Map</h2>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                            <thead>
                                <tr style={{ background: 'var(--color-primary-800)' }}>
                                    {['Domain', 'Entity', 'Purpose', 'Status'].map(h => (
                                        <th key={h} style={{ padding: 'var(--space-3) var(--space-5)', textAlign: 'left', fontSize: 'var(--text-label-md)', fontWeight: 600, color: '#ffffff', whiteSpace: 'nowrap' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {domains.map((d, i) => (
                                    <tr key={d.domain} style={{ background: i % 2 === 0 ? '#ffffff' : 'var(--color-neutral-050)', borderBottom: '1px solid var(--color-neutral-200)' }}>
                                        <td style={{ padding: 'var(--space-3) var(--space-5)' }}>
                                            <a href={`https://${d.domain}`} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-body-sm)', color: 'var(--color-primary-600)', textDecoration: 'none', fontWeight: 500 }}>
                                                {d.domain}
                                            </a>
                                        </td>
                                        <td style={{ padding: 'var(--space-3) var(--space-5)', fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-700)' }}>{d.entity}</td>
                                        <td style={{ padding: 'var(--space-3) var(--space-5)', fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)' }}>{d.purpose}</td>
                                        <td style={{ padding: 'var(--space-3) var(--space-5)' }}>
                                            <Badge variant={statusVariant(d.status)} size="sm" dot>{d.status}</Badge>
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
                heading="Powered by Jigisha Infotech"
                body="All digital properties are developed and managed by Jigisha Infotech Pvt Ltd — the digital engine of the Industrial Universe."
                primaryHref="/group/subsidiaries/jigisha-infotech"
                primaryLabel="About Jigisha Infotech"
                secondaryHref="/contact"
                secondaryLabel="Digital Enquiries"
            />
        </div>
    );
}
