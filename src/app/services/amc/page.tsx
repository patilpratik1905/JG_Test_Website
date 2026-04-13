import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../services.module.css';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Annual Maintenance Contracts (AMC) | Jigisha Group',
    description: 'Comprehensive AMC services ensuring continuous performance for railway systems, metro infrastructure, and heavy industrial plants.',
};

export default function AMCServicePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Long-Term Reliability"
                heading="Annual Maintenance Contracts (AMC)"
                subtitle="Jigisha Group offers comprehensive AMC frameworks to ensure the uninterrupted, long-term performance of your most critical industrial and transit assets."
                breadcrumbs={[{ label: 'Services', href: '/services' }, { label: 'AMC Contracts' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Sustained Performance</span>
                            <h2 className={styles.sectionHeading}>Guaranteeing Uptime</h2>
                            <p className={styles.sectionBody}>Procurement and installation are only the beginning. To maximise return on investment, industrial assets require consistent, expert maintenance. Our AMC teams guarantee strict SLAs (Service Level Agreements) for uptime and rapid response.</p>

                            <ul className={styles.offeringList}>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Comprehensive AMCs:</strong> Full-coverage contracts including spares, labour, and preventive schedules.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>Non-Comprehensive (Labour) AMCs:</strong> Expert engineering manpower deployment for maintenance, with client-procured spares.</span>
                                </li>
                                <li className={styles.offeringItem}>
                                    <ShieldCheck size={24} weight="duotone" className={styles.offeringIcon} />
                                    <span><strong>24×7 Operations Support:</strong> Dedicated emergency response teams dispatched from our 5 regional hubs.</span>
                                </li>
                            </ul>
                        </div>
                        <div className={styles.imageBlock} aria-hidden="true">📝</div>
                    </div>
                </div>
            </section>

            <CTAStrip variant="gold" heading="Secure Your Assets" body="Enquire about custom AMC packages tailored to your facility's requirements." primaryHref="/contact" primaryLabel="Request AMC Proposal" />
        </div>
    );
}
