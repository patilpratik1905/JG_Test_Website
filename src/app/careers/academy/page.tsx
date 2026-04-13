import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../careers.module.css';

export const metadata: Metadata = {
    title: 'Jigisha Academy | Careers | Jigisha Group',
    description: 'Jigisha Academy — continuous learning, simulator-based training, and professional development for Jigisha Group employees.',
};

const programmes = [
    { icon: '🚂', title: 'Railway Technical Training', desc: 'RDSO standards, OHE systems, KAWACH, S&T, and rolling stock ICBMRO — delivered by senior railway engineers.' },
    { icon: '💻', title: 'Digital & AI Skills', desc: 'JiSHAbot platform, industrial IoT, ERP systems, and digital procurement tools — powered by Jigisha Infotech.' },
    { icon: '📦', title: 'Supply Chain Excellence', desc: 'Vendor management, GeM/IREPS procurement, logistics optimisation, and quality auditing.' },
    { icon: '🏗️', title: 'EPC & Project Management', desc: 'Project planning, site management, SITC execution, and contract management for EPC professionals.' },
    { icon: '📈', title: 'Industrial Sales Mastery', desc: 'B2B sales techniques, key account management, and industrial marketing for sales professionals.' },
    { icon: '🎓', title: 'Leadership Development', desc: 'Management skills, team leadership, and strategic thinking for high-potential employees.' },
];

export default function AcademyPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Learning & Development"
                heading="Jigisha Academy"
                subtitle="Continuous learning is not optional at Jigisha Group — it is built into how we work. Jigisha Academy provides structured training, simulator-based learning, and professional development for every team member."
                breadcrumbs={[{ label: 'Careers', href: '/careers/life-at-jigisha' }, { label: 'Jigisha Academy' }]}
            />
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Training Programmes</span>
                    <h2 className={styles.sectionHeading}>Six Learning Tracks</h2>
                    <div className={styles.benefitGrid}>
                        {programmes.map(p => (
                            <div key={p.title} className={styles.benefitCard}>
                                <div className={styles.benefitIcon} aria-hidden="true">{p.icon}</div>
                                <h3 style={{ fontSize: 'var(--text-heading-sm)', color: 'var(--color-primary-800)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>{p.title}</h3>
                                <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)', lineHeight: 1.6 }}>{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.cultureGrid}>
                        <div>
                            <span className={styles.sectionEyebrow} style={{ textAlign: 'left' }}>Our Approach</span>
                            <h2 className={styles.sectionHeading} style={{ textAlign: 'left', marginBottom: 'var(--space-5)' }}>Learn by Doing</h2>
                            <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', lineHeight: 1.7, marginBottom: 'var(--space-4)' }}>
                                Jigisha Academy combines classroom instruction with hands-on simulator training, site visits, and mentorship from senior industry professionals. Every employee has a personal development plan aligned with their career stream.
                            </p>
                            <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', lineHeight: 1.7 }}>
                                Our LMS (Learning Management System), developed by Jigisha Infotech, tracks progress, certifications, and skill development across all 19 subsidiaries.
                            </p>
                        </div>
                        <div className={styles.cultureImg} aria-hidden="true">🎓</div>
                    </div>
                </div>
            </section>
            <CTAStrip variant="gold" heading="Join and start learning from Day 1" body="Every Jigisha employee gets access to the Academy from their first week." primaryHref="/careers/openings" primaryLabel="View Open Roles" secondaryHref="/careers/apply" secondaryLabel="Apply Now" />
        </div>
    );
}
