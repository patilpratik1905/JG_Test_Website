import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';

export const metadata: Metadata = {
    title: 'Corporate Social Responsibility | About Jigisha Group',
    description: 'Jigisha Group\'s CSR initiatives: Jigisha Academy, rural industrialisation, healthcare drives, and sustainable manufacturing.',
};

export default function CSRPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Giving Back"
                heading="Corporate Social Responsibility"
                subtitle="For Jigisha Group, nation-building goes beyond industrial supply. It means uplifting communities, empowering youth, and protecting the environment."
                breadcrumbs={[{ label: 'About Us', href: '/about' }, { label: 'CSR' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Our Philosophy</span>
                            <h2 className={styles.sectionHeading}>Building a Stronger India</h2>
                            <p className={styles.sectionBody}>Operating across 19 subsidiaries and serving the nation's critical infrastructure, Jigisha Group touches every part of India. We believe it is our profound responsibility to ensure that the communities operating around our regional hubs and manufacturing units thrive alongside us.</p>
                            <p className={styles.sectionBody}>Our CSR initiatives are deeply aligned with the national agenda — focusing on skill development, MSME empowerment, rural healthcare, and environmental sustainability.</p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">🌱</div>
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Key Initiatives</span>
                    <h2 className={styles.sectionHeading}>Impact Areas</h2>

                    <div className={styles.csrGrid}>
                        <div className={styles.csrCard}>
                            <div className={styles.csrCardTop} aria-hidden="true">🎓</div>
                            <div className={styles.csrCardBody}>
                                <h3 className={styles.csrCardTitle}>Jigisha Academy (Skill India)</h3>
                                <p className={styles.csrCardDesc}>Offering technical training programs for ITI/Diploma graduates. Bridging the skill gap by training rural youth in CNC operation, electrical wiring (OHE), and digital supply chain management, making them employable in the industrial sector.</p>
                            </div>
                        </div>

                        <div className={styles.csrCard}>
                            <div className={styles.csrCardTop} aria-hidden="true">🏭</div>
                            <div className={styles.csrCardBody}>
                                <h3 className={styles.csrCardTitle}>MSME Vendor Empowerment </h3>
                                <p className={styles.csrCardDesc}>Actively mentoring Tier-3 and Tier-4 manufacturing MSMEs. We help small workshops upgrade their quality systems to meet RDSO guidelines, bringing them into the formal Jigisha network and boosting local economies.</p>
                            </div>
                        </div>

                        <div className={styles.csrCard}>
                            <div className={styles.csrCardTop} aria-hidden="true">🏥</div>
                            <div className={styles.csrCardBody}>
                                <h3 className={styles.csrCardTitle}>Rural Healthcare Drives</h3>
                                <p className={styles.csrCardDesc}>Through our pharmaceutical and healthcare subsidiaries, we organise regular free medical camps, essential medicine distribution, and sanitation awareness drives in villages surrounding our regional industrial hubs.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTAStrip variant="gold" heading="Join Our Mission" body="Whether you want to partner on a CSR initiative or join Jigisha Academy, we welcome collaboration." primaryHref="/contact" primaryLabel="Contact CSR Desk" />
        </div>
    );
}
