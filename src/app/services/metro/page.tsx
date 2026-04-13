import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../services.module.css';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Metro Rail Services | Jigisha Group',
    description: 'Specialised EPC, rolling stock maintenance, and AFC systems for Urban Mass Rapid Transit (MRTS) across India.',
};

export default function MetroServicePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Urban Mobility"
                heading="Metro Rail Services"
                subtitle="End-to-end engineering and maintenance solutions for modern Urban Mass Rapid Transit Systems (MRTS) across India\'s rapidly growing metropolitan areas."
                breadcrumbs={[{ label: 'Services', href: '/services' }, { label: 'Metro Rail' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>MRTS Solutions</span>
                            <h2 className={styles.sectionHeading}>Powering the Future of Urban Transit</h2>
                            <p className={styles.sectionBody}>As Indian cities expand, reliable metro networks are essential. Jigisha Group supports Metro Rail Corporations with cutting-edge rolling stock maintenance, station equipment integration, and automated fare systems.</p>

                            <ul className={styles.offeringList}>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Rolling Stock ICBMRO:</strong> Advanced diagnostics and overhaul for modern metro coaches, bogies, and traction motors.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Station E&amp;M Packages:</strong> Supply and installation of critical electrical and mechanical systems for elevated and underground stations.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>AFC & CBTC Systems:</strong> Integration support for Automated Fare Collection gates and Communications-Based Train Control networks.</span>
                                </li>
                            </ul>
                        </div>
                        <div className={styles.imageBlock} aria-hidden="true">🚇</div>
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Executing a Metro Project?" body="Partner with Jigisha Group for reliable supply chain and EPC support." primaryHref="/contact" primaryLabel="Contact Us" />
        </div>
    );
}
