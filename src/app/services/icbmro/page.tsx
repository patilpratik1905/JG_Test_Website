import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../services.module.css';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'ICBMRO Services | Jigisha Group',
    description: 'Inspection, Condition-Based Monitoring, Repair & Overhaul services for reducing unplanned downtime of critical industrial and railway assets.',
};

export default function ICBMROServicePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Specialised Maintenance"
                heading="ICBMRO Operations"
                subtitle="Inspection, Condition-Based Monitoring, Repair, and Overhaul (ICBMRO) is a highly specialised maintenance framework designed to prevent catastrophic asset failure and extend lifecycle."
                breadcrumbs={[{ label: 'Services', href: '/services' }, { label: 'ICBMRO' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Predictive Maintenance</span>
                            <h2 className={styles.sectionHeading}>Minimising Unplanned Downtime</h2>
                            <p className={styles.sectionBody}>Traditional preventive maintenance is often inefficient. Jigisha Group employs advanced Condition-Based Monitoring to predict failures before they happen, applying this to critical railway rolling stock, heavy industrial machinery, and power generation assets.</p>

                            <ul className={styles.offeringList}>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Inspection (I):</strong> Non-Destructive Testing (NDT) and visual inspections of heavy assets.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Condition-Based Monitoring (CBM):</strong> IoT-enabled vibration analysis, thermography, and oil analysis.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Repair & Overhaul (RO):</strong> Major scheduled refurbishments of locomotive engines, industrial turbines, and heavy gearboxes.</span>
                                </li>
                            </ul>
                        </div>
                        <div className={styles.imageBlock} aria-hidden="true">🔧</div>
                    </div>
                </div>
            </section>

            <CTAStrip variant="dark" heading="Upgrade Your Maintenance Strategy" body="Learn how our ICBMRO framework can reduce your operational downtime." primaryHref="/contact" primaryLabel="Contact Engineering Team" />
        </div>
    );
}
