import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../careers.module.css';
import careersData from '@/lib/data/careers.json';
import type { Job } from '@/components/features/JobFilter';

export const metadata: Metadata = {
    title: 'Internships & Trainee Programmes | Careers | Jigisha Group',
    description: 'GET, MBA intern, summer intern, and graduate trainee opportunities at Jigisha Group of Companies.',
};

const internshipTypes = [
    { icon: '⚙️', title: 'Graduate Engineer Trainee (GET)', duration: '12 months', desc: 'Structured rotation across engineering, procurement, and operations. For B.E./B.Tech graduates (2025/2026 batch).', stream: 'internships-trainees' },
    { icon: '📊', title: 'MBA Management Trainee', duration: '12 months', desc: 'Cross-functional exposure across sales, supply chain, finance, and strategy. For MBA graduates.', stream: 'internships-trainees' },
    { icon: '☀️', title: 'Summer Internship', duration: '2–3 months', desc: 'Project-based summer internship for penultimate year engineering and MBA students.', stream: 'internships-trainees' },
    { icon: '💻', title: 'Tech Internship (Jigisha Infotech)', duration: '3–6 months', desc: 'Software development, AI/ML, and digital product internships at Jigisha Infotech.', stream: 'technology-innovation' },
];

const internJobs = (careersData as Job[]).filter(j => j.active && j.stream === 'internships-trainees');

export default function InternshipsPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Early Careers"
                heading="Internships & Trainee Programmes"
                subtitle="Start your industrial career with India's most comprehensive industrial group. Structured programmes for engineers, MBAs, and tech graduates."
                breadcrumbs={[{ label: 'Careers', href: '/careers/life-at-jigisha' }, { label: 'Internships' }]}
            />

            {/* Programme types */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Programmes</span>
                    <h2 className={styles.sectionHeading}>Four Entry Pathways</h2>
                    <div className={styles.benefitGrid}>
                        {internshipTypes.map(p => (
                            <div key={p.title} className={styles.benefitCard} style={{ textAlign: 'left' }}>
                                <div className={styles.benefitIcon} aria-hidden="true">{p.icon}</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                                    <h3 style={{ fontSize: 'var(--text-heading-sm)', color: 'var(--color-primary-800)', fontWeight: 700 }}>{p.title}</h3>
                                    <Badge variant="info" size="sm">{p.duration}</Badge>
                                </div>
                                <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)', lineHeight: 1.6 }}>{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Active intern listings */}
            {internJobs.length > 0 && (
                <section className={`${styles.contentSection} ${styles.tinted}`}>
                    <div className={styles.inner}>
                        <span className={styles.sectionEyebrow}>Open Now</span>
                        <h2 className={styles.sectionHeading}>Active Trainee Openings</h2>
                        <div className={styles.jobList}>
                            {internJobs.map(job => (
                                <div key={job.id} className={styles.jobCard}>
                                    <div className={styles.jobCardMain}>
                                        <div className={styles.jobCardHeader}>
                                            <h3 className={styles.jobRole}>{job.title}</h3>
                                            <div className={styles.jobBadges}>
                                                <Badge variant="info" size="sm">Trainee</Badge>
                                                <Badge variant="default" size="sm">{job.experience}</Badge>
                                            </div>
                                        </div>
                                        <div className={styles.jobMeta}>
                                            <span className={styles.metaItem}>{job.company}</span>
                                            <span className={styles.metaItem}>{job.location}</span>
                                        </div>
                                        <p className={styles.jobDesc}>{job.description}</p>
                                    </div>
                                    <div className={styles.jobCardActions}>
                                        <Link href={`/careers/apply?job=${job.id}`} className={styles.applyBtn}>
                                            Apply <ArrowRight size={13} weight="bold" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <CTAStrip variant="navy" heading="Ready to start your career?" body="Apply to our trainee programmes and begin building India's industrial future." primaryHref="/careers/apply" primaryLabel="Apply Now" secondaryHref="/careers/academy" secondaryLabel="Jigisha Academy" />
        </div>
    );
}
