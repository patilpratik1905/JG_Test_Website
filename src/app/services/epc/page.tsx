import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../services.module.css';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Turnkey EPC Projects | Jigisha Group',
    description: 'Full Engineering, Procurement & Construction services for railway stations, industrial plants, and commercial infrastructure.',
};

export default function EPCServicePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Project Execution"
                heading="Turnkey EPC Projects"
                subtitle="From concept to commissioning — Jigisha Group provides complete Engineering, Procurement, and Construction services for large-scale industrial and infrastructure developments."
                breadcrumbs={[{ label: 'Services', href: '/services' }, { label: 'EPC Projects' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>End-to-End Delivery</span>
                            <h2 className={styles.sectionHeading}>Building India's Infrastructure</h2>
                            <p className={styles.sectionBody}>Our EPC division leverages Jigisha Group's massive internal procurement network (7,500+ vendors) to deliver projects faster and more cost-effectively than traditional contractors.</p>

                            <ul className={styles.offeringList}>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Railway & Metro Infrastructure:</strong> Station redevelopment, depot construction, and electrification (OHE) projects.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Industrial Plants:</strong> Turnkey setup of manufacturing facilities, warehouses, and processing plants.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Commercial EPC:</strong> Large-scale commercial building construction and MEP (Mechanical, Electrical, Plumbing) integration.</span>
                                </li>
                            </ul>
                        </div>
                        <div className={styles.imageBlock} aria-hidden="true">🏗️</div>
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Planning a large-scale project?" body="Partner with an EPC contractor backed by India's largest industrial supply chain." primaryHref="/contact" primaryLabel="Discuss Your Project" />
        </div>
    );
}
