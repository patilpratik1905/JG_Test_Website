import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../careers.module.css';

export const metadata: Metadata = {
    title: 'Life at Jigisha | Careers | Jigisha Group',
    description: 'Discover the culture, benefits, and career paths at Jigisha Group. Build India\'s industrial future with us.',
};

export default function LifeAtJigishaPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Culture & Growth"
                heading="Life at Jigisha"
                subtitle="We don't just build industrial supply chains; we build careers. Join a team of 500+ professionals committed to Honesty, Pride & Honour."
                breadcrumbs={[{ label: 'Careers' }, { label: 'Life at Jigisha' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.cultureGrid}>
                        <div>
                            <span className={styles.sectionEyebrow} style={{ textAlign: 'left' }}>Our Culture</span>
                            <h2 className={styles.sectionHeading} style={{ textAlign: 'left', marginBottom: 'var(--space-6)' }}>Nation-First, People-Always</h2>
                            <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', lineHeight: 1.7, marginBottom: 'var(--space-4)' }}>
                                Working at Jigisha Group implies a direct contribution to India's infrastructural backbone. From railway lines that connect the nation to the energy grids that power it, our work has national significance.
                            </p>
                            <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', lineHeight: 1.7 }}>
                                We foster a culture of extreme ownership and relentless execution, under the guiding philosophy of "Zero Defect, Zero Default".
                            </p>
                        </div>
                        <div className={styles.cultureImg} aria-hidden="true">🤝</div>
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Benefits</span>
                    <h2 className={styles.sectionHeading}>Why Join Us?</h2>
                    <div className={styles.benefitGrid}>
                        {[
                            { icon: '🎓', title: 'Jigisha Academy', desc: 'Continuous learning through internal training on modern EPC, supply chain digitisation, and AI tools.' },
                            { icon: '💸', title: 'Competitive Compensation', desc: 'Industry-leading pay scales with performance-aligned bonuses and clear progression paths.' },
                            { icon: '🏥', title: 'Comprehensive Health', desc: 'Full medical coverage for you and your dependents, plus regular health camps.' },
                            { icon: '🌍', title: 'Pan-India Mobility', desc: 'Opportunities to work across our headquarters in Bhopal, registered office in Ahmedabad, or 5 regional hubs.' },
                            { icon: '⚖️', title: 'Work-Life Balance', desc: 'Paid time off, flexible scheduling in non-plant roles, and strong support for family welfare.' },
                            { icon: '📈', title: 'Hyper-Growth Trajectory', desc: 'As the group expands internationally, early team members take on rapid leadership responsibilities.' },
                        ].map(b => (
                            <div key={b.title} className={styles.benefitCard}>
                                <div className={styles.benefitIcon} aria-hidden="true">{b.icon}</div>
                                <h3 style={{ fontSize: 'var(--text-heading-sm)', marginBottom: 'var(--space-2)', color: 'var(--color-primary-800)' }}>{b.title}</h3>
                                <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)', lineHeight: 1.6 }}>{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Ready to build your career?" body="Explore open positions across engineering, procurement, sales, and technology." primaryHref="/careers/openings" primaryLabel="View Open Roles" />
        </div>
    );
}
