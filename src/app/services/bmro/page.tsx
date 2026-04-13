import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../services.module.css';
import { Lightning, Wrench, Clock, ShieldCheck } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'BMRO — Breakdown Maintenance, Repair & Overhaul | Jigisha Group',
    description: 'Rapid-response BMRO services for unplanned equipment failures across railway, metro, and industrial sectors. 24×7 breakdown teams from 5 regional hubs.',
};

const capabilities = [
    {
        Icon: Lightning,
        title: 'Rapid Response Deployment',
        desc: 'Breakdown teams dispatched within 2 hours from our 5 regional hubs. Dedicated emergency vehicles, tools, and spares pre-positioned for critical asset categories.',
    },
    {
        Icon: Wrench,
        title: 'On-Site Repair & Overhaul',
        desc: 'Full repair capability at the breakdown site — from electrical fault diagnosis to mechanical overhaul. Minimising asset downtime and avoiding costly transportation.',
    },
    {
        Icon: Clock,
        title: '24×7 Operations Centre',
        desc: 'Round-the-clock breakdown reporting via JiSHAbot, phone, and WhatsApp. Every breakdown is logged, tracked, and resolved with full documentation.',
    },
    {
        Icon: ShieldCheck,
        title: 'Root Cause Analysis',
        desc: 'Every BMRO intervention includes a root cause analysis report. Recurring failures are escalated to our ICBMRO team for condition-based monitoring and preventive action.',
    },
];

const sectors = [
    { name: 'Indian Railways', items: ['Loco & Coach breakdowns', 'OHE line failures', 'Signaling system faults', 'Track machine breakdowns'] },
    { name: 'Metro Rail', items: ['Rolling stock emergency repairs', 'Station E&M failures', 'AFC system breakdowns', 'Traction power faults'] },
    { name: 'Industrial Plants', items: ['CNC & machine tool failures', 'Electrical panel faults', 'Hydraulic system breakdowns', 'Conveyor & material handling failures'] },
];

export default function BMROPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Emergency Response"
                heading="BMRO — Breakdown Maintenance, Repair & Overhaul"
                subtitle="When critical assets fail, every minute counts. Jigisha Group's BMRO teams provide rapid-response breakdown maintenance across railway, metro, and industrial sectors — 24×7, 365 days."
                breadcrumbs={[{ label: 'Services', href: '/services' }, { label: 'BMRO' }]}
            />

            {/* Core capabilities */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Core Capabilities</span>
                    <h2 className={styles.sectionHeading}>Built for Speed. Engineered for Reliability.</h2>
                    <div className={styles.featureGrid}>
                        {capabilities.map(({ Icon, title, desc }) => (
                            <div key={title} className={styles.featureCard}>
                                <div className={styles.featureIcon}>
                                    <Icon size={24} weight="duotone" />
                                </div>
                                <h3 className={styles.featureTitle}>{title}</h3>
                                <p className={styles.featureDesc}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sector coverage */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Sector Coverage</span>
                    <h2 className={styles.sectionHeading}>BMRO Across Every Critical Sector</h2>
                    <div className={styles.featureGrid}>
                        {sectors.map((sector) => (
                            <div key={sector.name} className={styles.featureCard}>
                                <h3 className={styles.featureTitle}>{sector.name}</h3>
                                <ul className={styles.offeringList}>
                                    {sector.items.map((item) => (
                                        <li key={item} className={styles.offeringItem}>
                                            <ShieldCheck size={16} weight="duotone" className={styles.offeringIcon} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="gold"
                eyebrow="24×7 Emergency Line"
                heading="Breakdown? Call +91 8989167888"
                body="Our BMRO operations centre is active round the clock. Report a breakdown and get a response within 30 minutes."
                primaryHref="/contact"
                primaryLabel="Report Breakdown"
                secondaryHref="/services/amc"
                secondaryLabel="Prevent with AMC"
            />
        </div>
    );
}
