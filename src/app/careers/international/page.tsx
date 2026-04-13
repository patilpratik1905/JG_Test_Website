import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../careers.module.css';

export const metadata: Metadata = {
    title: 'International Opportunities | Careers | Jigisha Group',
    description: 'Explore international career opportunities at Jigisha Group across 15 target countries in USA, UK, UAE, Germany, Japan, and more.',
};

const markets = [
    { region: 'Middle East', countries: ['UAE', 'Saudi Arabia', 'Qatar'], roles: 'Industrial supply, EPC, ICBMRO' },
    { region: 'Europe', countries: ['Germany', 'UK', 'France', 'Italy'], roles: 'Export, JV, contract manufacturing' },
    { region: 'North America', countries: ['USA', 'Canada'], roles: 'Export, international trade, JV' },
    { region: 'East Asia', countries: ['Japan', 'South Korea', 'Taiwan'], roles: 'OEM partnerships, technology collaboration' },
    { region: 'South-East Asia', countries: ['Indonesia', 'Australia'], roles: 'Industrial supply, logistics' },
    { region: 'South Asia', countries: ['Nepal', 'Sri Lanka'], roles: 'Industrial supply, railway services' },
];

export default function InternationalCareersPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Global Opportunities"
                heading="International Career Opportunities"
                subtitle="As Jigisha Group expands internationally, we are building teams in 15 target countries. Join us in taking India's industrial expertise to the world."
                breadcrumbs={[{ label: 'Careers', href: '/careers/life-at-jigisha' }, { label: 'International' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Target Markets</span>
                    <h2 className={styles.sectionHeading}>15 Countries. One Mission.</h2>
                    <div className={styles.benefitGrid}>
                        {markets.map(m => (
                            <div key={m.region} className={styles.benefitCard} style={{ textAlign: 'left' }}>
                                <h3 style={{ fontSize: 'var(--text-heading-sm)', color: 'var(--color-primary-800)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>{m.region}</h3>
                                <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)', marginBottom: 'var(--space-3)', fontWeight: 600 }}>
                                    {m.countries.join(' · ')}
                                </p>
                                <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)', lineHeight: 1.6 }}>{m.roles}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.cultureGrid}>
                        <div>
                            <span className={styles.sectionEyebrow} style={{ textAlign: 'left' }}>Who We Are Looking For</span>
                            <h2 className={styles.sectionHeading} style={{ textAlign: 'left', marginBottom: 'var(--space-5)' }}>Global Mindset. Indian Roots.</h2>
                            <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', lineHeight: 1.7, marginBottom: 'var(--space-4)' }}>
                                International roles at Jigisha Group require professionals who combine deep industrial domain expertise with cross-cultural communication skills and a willingness to represent India's industrial capabilities on the global stage.
                            </p>
                            <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', lineHeight: 1.7 }}>
                                Roles span export sales, JV management, contract manufacturing oversight, and international procurement — all managed through Jigisha International Pvt Ltd.
                            </p>
                        </div>
                        <div className={styles.cultureImg} aria-hidden="true">🌍</div>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Interested in an international role?"
                body="Send your profile to our international HR desk and we'll match you with the right opportunity."
                primaryHref="/careers/apply"
                primaryLabel="Apply Now"
                secondaryHref="mailto:careers@jigisha.co.in"
                secondaryLabel="Email HR Desk"
            />
        </div>
    );
}
