import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../services.module.css';
import { Package, Wrench, CheckCircle, ShieldCheck } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'SITC Contracts — Supply, Installation, Testing & Commissioning | Jigisha Group',
    description: 'Turnkey SITC contracts for electrical, mechanical, and railway systems. Jigisha Group manages the complete supply-to-commissioning lifecycle.',
};

const phases = [
    {
        Icon: Package,
        step: '01',
        title: 'Supply',
        desc: 'Procurement of all equipment, materials, and components from our 7,500+ approved vendor network. RDSO-compliant sourcing for railway projects. Quality inspection at source.',
    },
    {
        Icon: Wrench,
        step: '02',
        title: 'Installation',
        desc: 'Site preparation, civil works coordination, equipment installation by certified engineers. Adherence to all applicable standards — RDSO, BIS, IEC, and client specifications.',
    },
    {
        Icon: CheckCircle,
        step: '03',
        title: 'Testing',
        desc: 'Comprehensive testing protocols — factory acceptance testing (FAT), site acceptance testing (SAT), and integrated system testing. Full documentation and test reports.',
    },
    {
        Icon: ShieldCheck,
        step: '04',
        title: 'Commissioning',
        desc: 'System handover with complete as-built documentation, O&M manuals, and training for client operations team. Defect liability period support included.',
    },
];

const domains = [
    'OHE (Overhead Equipment) SITC for Indian Railways',
    'Station Electrification & Smart Energy Systems',
    'Signaling & Telecom (S&T) Systems',
    'Solar Power Plant SITC',
    'Industrial Electrical Panel & Switchgear Installation',
    'CCTV, PA, and Station Management Systems',
    'VFD & Automation System Installation',
    'LED Lighting Systems for Stations & Factories',
    'Bio-CNG Plant Equipment & Commissioning',
    'EV Charging Infrastructure SITC',
];

export default function SITCPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Turnkey Delivery"
                heading="SITC — Supply, Installation, Testing & Commissioning"
                subtitle="From procurement to handover — Jigisha Group manages the complete SITC lifecycle for electrical, mechanical, and railway systems across India."
                breadcrumbs={[{ label: 'Services', href: '/services' }, { label: 'SITC Contracts' }]}
            />

            {/* 4-phase model */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>The SITC Process</span>
                    <h2 className={styles.sectionHeading}>Four Phases. One Accountable Partner.</h2>
                    <div className={styles.featureGrid}>
                        {phases.map(({ Icon, step, title, desc }) => (
                            <div key={title} className={styles.featureCard}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                                    <div className={styles.featureIcon}>
                                        <Icon size={24} weight="duotone" />
                                    </div>
                                    <span style={{ fontSize: 'var(--text-display-lg)', fontWeight: 800, color: 'var(--color-primary-100)', lineHeight: 1 }}>
                                        {step}
                                    </span>
                                </div>
                                <h3 className={styles.featureTitle}>{title}</h3>
                                <p className={styles.featureDesc}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Domains */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>SITC Domains</span>
                            <h2 className={styles.sectionHeading}>Where We Execute SITC</h2>
                            <ul className={styles.offeringList}>
                                {domains.map((domain) => (
                                    <li key={domain} className={styles.offeringItem}>
                                        <ShieldCheck size={20} weight="duotone" className={styles.offeringIcon} />
                                        <span>{domain}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.imageBlock} aria-hidden="true">⚡</div>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Have a SITC Requirement?"
                body="Share your project scope and our SITC team will provide a detailed proposal within 48 hours."
                primaryHref="/products/rfq"
                primaryLabel="Submit Project RFQ"
                secondaryHref="/contact"
                secondaryLabel="Talk to Our Team"
            />
        </div>
    );
}
