import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../group.module.css';

export const metadata: Metadata = {
    title: 'Global Partners | The Group | Jigisha Group',
    description: 'Jigisha Group\'s international partner ecosystem — OEM suppliers, technology partners, and distribution partners across 15 target countries.',
};

const partnerRegions = [
    {
        region: 'Europe',
        flag: '🇪🇺',
        partners: [
            { name: 'German Railway Technology OEM', type: 'Technology Partner', focus: 'Signaling & S&T systems' },
            { name: 'UK Precision Engineering Firm', type: 'OEM Supplier', focus: 'Aerospace-grade components' },
            { name: 'French Industrial Automation Co.', type: 'Technology Partner', focus: 'PLC & SCADA systems' },
        ],
    },
    {
        region: 'East Asia',
        flag: '🌏',
        partners: [
            { name: 'Japanese Precision Manufacturer', type: 'Contract Manufacturing', focus: 'CNC precision parts' },
            { name: 'South Korean Electronics OEM', type: 'OEM Supplier', focus: 'Semiconductor & electronics' },
            { name: 'Taiwanese Component Supplier', type: 'OEM Supplier', focus: 'Electronic components & ICs' },
        ],
    },
    {
        region: 'Middle East',
        flag: '🌍',
        partners: [
            { name: 'UAE Industrial Distributor', type: 'Distribution Partner', focus: 'Railway & electrical products' },
            { name: 'Saudi Industrial Group', type: 'Distribution Partner', focus: 'Industrial supply chain' },
        ],
    },
    {
        region: 'North America',
        flag: '🌎',
        partners: [
            { name: 'US Industrial Importer', type: 'Import Partner', focus: 'Indian manufactured goods' },
            { name: 'Canadian Mining Equipment Co.', type: 'OEM Supplier', focus: 'Heavy industrial equipment' },
        ],
    },
    {
        region: 'South & South-East Asia',
        flag: '🌏',
        partners: [
            { name: 'Indonesian Industrial Distributor', type: 'Distribution Partner', focus: 'Industrial supply' },
            { name: 'Australian Mining Supplier', type: 'OEM Supplier', focus: 'Mining & industrial equipment' },
        ],
    },
];

export default function GlobalPartnersPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="International Ecosystem"
                heading="Global Partners"
                subtitle="Jigisha Group's international partner network spans OEM suppliers, technology partners, and distribution partners across 15 target countries — enabling world-class supply and global market access."
                breadcrumbs={[{ label: 'The Group', href: '/group/overview' }, { label: 'Global Partners' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Partner Network</span>
                    <h2 className={styles.sectionHeading}>Partners by Region</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
                        {partnerRegions.map(region => (
                            <div key={region.region}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-5)', paddingBottom: 'var(--space-3)', borderBottom: '2px solid var(--color-accent-500)' }}>
                                    <span style={{ fontSize: '24px' }} aria-hidden="true">{region.flag}</span>
                                    <h3 style={{ fontSize: 'var(--text-heading-md)', fontWeight: 700, color: 'var(--color-neutral-900)' }}>{region.region}</h3>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: 'var(--space-4)' }}>
                                    {region.partners.map(partner => (
                                        <div key={partner.name} style={{ background: '#ffffff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-md)', padding: 'var(--space-5)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                                            <div>
                                                <div style={{ fontSize: 'var(--text-heading-sm)', fontWeight: 600, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-1)' }}>{partner.name}</div>
                                                <div style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)' }}>{partner.focus}</div>
                                            </div>
                                            <Badge variant="default" size="sm">{partner.type}</Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Become a Jigisha Global Partner"
                body="We are actively expanding our international partner network. Contact Jigisha International to discuss partnership opportunities."
                primaryHref="/international"
                primaryLabel="International Business"
                secondaryHref="/contact"
                secondaryLabel="Contact Us"
            />
        </div>
    );
}
