import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';
import { Train, Buildings, Factory, Globe, Users, ShieldCheck } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Our Clients | About Jigisha Group',
    description: 'Jigisha Group serves Indian Railways, Metro Rail Corporations, PSUs, Defence, OEMs, EPCs, MSMEs, and international buyers across 28+ industrial domains.',
};

const clientSegments = [
    {
        Icon: Train,
        title: 'Indian Railways & Metro Rail',
        desc: 'Our flagship client segment. We supply RDSO-approved components, OHE systems, signaling equipment, and ICBMRO services to Indian Railways Zones, Production Units, and Metro Rail Corporations across India.',
        examples: ['Indian Railways (All Zones)', 'Metro Rail Corporations', 'RVNL, IRCON, RITES', 'Railway PSUs & DPSUs'],
    },
    {
        Icon: Buildings,
        title: 'Government & PSUs',
        desc: 'Registered on GeM and IREPS, we serve Central and State Government departments, Public Sector Undertakings, and Defence establishments with compliant, auditable supply chains.',
        examples: ['GeM Registered Buyers', 'State Government Departments', 'Defence PSUs (DRDO, HAL, BEL)', 'Power & Energy PSUs'],
    },
    {
        Icon: Factory,
        title: 'OEMs & Large Manufacturers',
        desc: 'Original Equipment Manufacturers and large-scale industrial producers rely on Jigisha for just-in-time component supply, MRO services, and precision manufacturing support.',
        examples: ['Automotive OEMs', 'Heavy Engineering Manufacturers', 'Electrical Equipment Makers', 'Pharma Manufacturers'],
    },
    {
        Icon: ShieldCheck,
        title: 'EPC & Infrastructure Companies',
        desc: 'Engineering, Procurement & Construction majors trust Jigisha for complete project supply — from civil materials to electrical systems, from mechanical equipment to safety gear.',
        examples: ['Railway EPC Contractors', 'Metro Construction Companies', 'Power Plant EPC Firms', 'Industrial Plant Builders'],
    },
    {
        Icon: Users,
        title: 'MSMEs & Growing Enterprises',
        desc: 'We are the preferred industrial supply partner for thousands of MSMEs across India — providing access to our 7,500+ vendor network, competitive pricing, and reliable delivery.',
        examples: ['Small Manufacturers', 'Industrial Service Providers', 'Agro-Industrial Enterprises', 'Healthcare & Pharma SMEs'],
    },
    {
        Icon: Globe,
        title: 'International Buyers & Partners',
        desc: 'Through Jigisha International, we serve buyers, importers, JV partners, and contract manufacturing clients from 15+ target countries seeking Indian industrial products and services.',
        examples: ['USA, UK, UAE Importers', 'German & Japanese OEMs', 'South-East Asian Buyers', 'JV & Collaboration Partners'],
    },
];

export default function OurClientsPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Who We Serve"
                heading="Our Clients"
                subtitle="From Indian Railways to international buyers — Jigisha Group serves every segment of India's industrial economy with equal commitment and expertise."
                breadcrumbs={[{ label: 'About Us', href: '/about/our-group' }, { label: 'Our Clients' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Client Segments</span>
                    <h2 className={styles.sectionHeading}>Six Categories. One Commitment.</h2>
                    <div className={styles.cardGrid}>
                        {clientSegments.map(({ Icon, title, desc, examples }) => (
                            <div key={title} className={styles.card}>
                                <div className={styles.cardIcon}>
                                    <Icon size={24} weight="duotone" />
                                </div>
                                <h3 className={styles.cardHeading}>{title}</h3>
                                <p className={styles.cardBody}>{desc}</p>
                                <ul style={{ marginTop: 'var(--space-3)', paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                                    {examples.map((ex) => (
                                        <li key={ex} style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                            <span style={{ color: 'var(--color-accent-500)', fontWeight: 700 }}>·</span> {ex}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Our Promise to Every Client</span>
                            <h2 className={styles.sectionHeading}>We Do Not Just Supply. We Partner.</h2>
                            <p className={styles.sectionBody}>
                                Jigisha Group does not operate as a transactional vendor. We embed ourselves in our clients&apos; supply chains, understand their operational rhythms, and build long-term relationships grounded in reliability, transparency, and technical depth.
                            </p>
                            <p className={styles.sectionBody}>
                                Whether you are a Railway Zone placing a ₹10 crore RDSO-approved order or an MSME needing 50 bearings delivered to a remote plant — you receive the same quality of service, the same commitment to timelines, and the same post-delivery support.
                            </p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">🤝</div>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Become a Jigisha Client"
                body="Submit your first RFQ and experience the difference of working with India's Industrial Universe."
                primaryHref="/products/rfq"
                primaryLabel="Submit RFQ"
                secondaryHref="/contact"
                secondaryLabel="Contact Our Team"
            />
        </div>
    );
}
