import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../services.module.css';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Industrial Services & Manufacturing Support | Jigisha Group',
    description: 'Precision engineering, CNC machining, and heavy fabrication services for OEMs and major industrial plants.',
};

export default function IndustrialServicePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Core Industry"
                heading="Industrial Services & Manufacturing Support"
                subtitle="Jigisha Group offers high-precision manufacturing, heavy fabrication, and comprehensive MRO services to keep India's core industrial sectors running smoothly."
                breadcrumbs={[{ label: 'Services', href: '/services' }, { label: 'Industrial Services' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Manufacturing Excellence</span>
                            <h2 className={styles.sectionHeading}>Precision and Scale</h2>
                            <p className={styles.sectionBody}>Operating from our state-of-the-art facilities like the Bhanpur works in Bhopal, we serve as an essential contract manufacturing and maintenance partner for major OEMs in the energy, defence, and heavy engineering sectors.</p>

                            <ul className={styles.offeringList}>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Precision CNC Machining:</strong> High-tolerance component manufacturing for aerospace, defence, and automotive OEMs.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Heavy Fabrication:</strong> Custom structural fabrication for industrial plants, bridges, and infrastructure projects.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Plant MRO Operations:</strong> Total Maintenance, Repair, and Operations support to minimise downtime in continuous-process industries.</span>
                                </li>
                            </ul>
                        </div>
                        <div className={styles.imageBlock} aria-hidden="true">🏭</div>
                    </div>
                </div>
            </section>

            <CTAStrip variant="gold" heading="Need Contract Manufacturing?" body="Explore our precision engineering capabilities." primaryHref="/contact" primaryLabel="Enquire Now" />
        </div>
    );
}
