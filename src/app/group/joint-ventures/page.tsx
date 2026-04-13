import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../group.module.css';

export const metadata: Metadata = {
    title: 'Joint Ventures | The Group | Jigisha Group',
    description: 'Jigisha Group strategic joint ventures and OEM collaboration partnerships across railway, defence, energy, and manufacturing sectors.',
};

const jvs = [
    {
        partner: 'European Railway OEM',
        region: 'Europe',
        type: 'Technology JV',
        sector: 'Railways',
        scope: 'Joint development and supply of KAWACH-compatible signaling components for Indian Railways. Technology transfer for Make in India manufacturing.',
        status: 'Active',
    },
    {
        partner: 'Japanese Precision Manufacturer',
        region: 'Japan',
        type: 'Contract Manufacturing',
        sector: 'Manufacturing',
        scope: 'Contract manufacturing of precision CNC components for Japanese OEM. Jigisha Industries produces to Japanese drawing and quality standards.',
        status: 'Active',
    },
    {
        partner: 'UAE Industrial Distributor',
        region: 'Middle East',
        type: 'Distribution JV',
        sector: 'International Trade',
        scope: 'Exclusive distribution of Jigisha Group\'s Indian-manufactured railway and electrical components in UAE and GCC markets.',
        status: 'Active',
    },
    {
        partner: 'German Solar Technology Company',
        region: 'Germany',
        type: 'Technology Collaboration',
        sector: 'Green Energy',
        scope: 'Technology licensing for advanced solar monitoring systems. Jigisha Green manufactures and deploys under the collaboration agreement.',
        status: 'Pipeline',
    },
    {
        partner: 'South Korean Electronics Manufacturer',
        region: 'South Korea',
        type: 'OEM Partnership',
        sector: 'Technology',
        scope: 'OEM supply of electronic sub-assemblies and semiconductor components for Jigisha Technologies\' industrial automation products.',
        status: 'Pipeline',
    },
    {
        partner: 'Indian Defence PSU',
        region: 'India',
        type: 'Tier-2 Supplier',
        sector: 'Defence',
        scope: 'Jigisha Defense Technologies as Tier-2 supplier for precision machined components and electronic sub-assemblies under Make in India.',
        status: 'Active',
    },
];

export default function JointVenturesPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Strategic Partnerships"
                heading="Joint Ventures & OEM Collaborations"
                subtitle="Jigisha Group actively pursues joint ventures, OEM partnerships, and technology collaborations to bring world-class capabilities to India and Indian excellence to the world."
                breadcrumbs={[{ label: 'The Group', href: '/group/overview' }, { label: 'Joint Ventures' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Current & Pipeline JVs</span>
                    <h2 className={styles.sectionHeading}>Strategic Collaboration Portfolio</h2>

                    <div className={styles.subGrid} style={{ gridTemplateColumns: 'repeat(1, 1fr)' }}>
                        {jvs.map(jv => (
                            <div key={jv.partner} style={{ background: '#ffffff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                                    <div>
                                        <div style={{ fontSize: 'var(--text-heading-sm)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-1)' }}>{jv.partner}</div>
                                        <div style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)' }}>{jv.region}</div>
                                    </div>
                                    <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                                        <Badge variant="default" size="sm">{jv.type}</Badge>
                                        <Badge variant={jv.status === 'Active' ? 'success' : 'warning'} size="sm" dot>{jv.status}</Badge>
                                    </div>
                                </div>
                                <Badge variant="neutral" size="sm">{jv.sector}</Badge>
                                <p style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-neutral-700)', lineHeight: 1.6, margin: 0 }}>{jv.scope}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
                        <span className={styles.sectionEyebrow}>Partner With Us</span>
                        <h2 className={styles.sectionHeading}>Interested in a Joint Venture?</h2>
                        <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', lineHeight: 1.7, marginBottom: 'var(--space-6)' }}>
                            Jigisha Group welcomes JV proposals from international industrial companies, technology providers, and OEMs seeking to enter the Indian market or collaborate on global supply chains. Contact Jigisha International for a confidential discussion.
                        </p>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Explore international collaboration"
                body="Learn about our full range of international business capabilities."
                primaryHref="/international/joint-venture"
                primaryLabel="JV Framework"
                secondaryHref="/contact"
                secondaryLabel="Contact International Desk"
            />
        </div>
    );
}
