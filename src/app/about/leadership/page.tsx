import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';

export const metadata: Metadata = {
    title: 'Leadership | About Jigisha Group',
    description: 'Meet the Chairman and Founder Directors leading Jigisha Group — the visionary leaders behind India\'s Largest Industrial Supermarket.',
};

const leaders = [
    { emoji: '👔', name: 'Founder Chairman', title: 'Chairman, Jigisha Group', bio: 'Visionary industrial leader with deep expertise in supply chain management, railway sector procurement, and enterprise development. The architect of "The Industrial Universe" concept.' },
    { emoji: '👔', name: 'Founder Director — Operations', title: 'Director — Operations & Supply Chain', bio: 'Leads pan-India logistics, vendor development, and warehouse network operations across all 19 subsidiaries and 5 regional hubs.' },
    { emoji: '👔', name: 'Founder Director — Technology', title: 'Director — Technology & Digital (Jigisha Infotech)', bio: 'Drives digital transformation across all 28+ Jigisha properties. Architect of JiSHAbot AI and the group-wide ERP and e-commerce ecosystem.' },
    { emoji: '👔', name: 'Founder Director — Business Development', title: 'Director — Business Development & International', bio: 'Leads revenue growth, international business, strategic partnerships, and new subsidiary development across the Jigisha Group ecosystem.' },
];

export default function LeadershipPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Our People"
                heading="Leadership — The Founders of The Industrial Universe"
                subtitle="Meet the visionary team behind Jigisha Group — industrialists, technologists, and entrepreneurs united by one mission: to build India's most comprehensive industrial partner."
                breadcrumbs={[{ label: 'About Us', href: '/about' }, { label: 'Leadership' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Founder Directors</span>
                    <h2 className={styles.sectionHeading}>The Founding Team</h2>
                    <p className={styles.sectionBody} style={{ maxWidth: '640px', marginBottom: 'var(--space-10)' }}>
                        Jigisha Group was founded and is led by a team of four Founder Directors, each bringing deep domain expertise in their respective areas — operations, technology, finance, and business development.
                    </p>
                    <div className={styles.leadershipGrid}>
                        {leaders.map((leader) => (
                            <div key={leader.title} className={styles.leaderCard}>
                                <div className={styles.leaderPhoto} aria-hidden="true">{leader.emoji}</div>
                                <h3 className={styles.leaderName}>{leader.name}</h3>
                                <p className={styles.leaderTitle}>{leader.title}</p>
                                <p className={styles.leaderBio}>{leader.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Management Philosophy</span>
                    <h2 className={styles.sectionHeading}>How We Lead</h2>
                    <div className={styles.cardGrid}>
                        {[
                            { emoji: '🎯', title: 'Results-Driven', desc: 'Every decision is measured against outcomes — client satisfaction, delivery excellence, vendor reliability, and national contribution.' },
                            { emoji: '🤝', title: 'Collaborative Culture', desc: 'All 19 Group Companies operate with full autonomy in their domain, but collaborate on shared platforms, vendor networks, and client relationships.' },
                            { emoji: '🇮🇳', title: 'Nation-First', desc: 'All leadership decisions prioritise Make in India, vendor development, job creation, and contributing to India\'s industrial self-reliance.' },
                            { emoji: '🔬', title: 'Innovation-Led', desc: 'Continuous investment in technology — JiSHAbot AI, 28+ digital portals, IoT, and intelligent supply chain tools — keeps Jigisha ahead of the curve.' },
                            { emoji: '⚖️', title: 'Ethical Operations', desc: 'Zero compromise on quality, compliance, and ethics. Every product supplied meets RDSO, BIS, ISO, or sector-specific standards.' },
                            { emoji: '📈', title: 'Long-Term Vision', desc: 'Jigisha Group builds for decades, not quarters. Every subsidiary, property, and partnership is structured for sustainable, generational growth.' },
                        ].map((item) => (
                            <div key={item.title} className={styles.card}>
                                <div style={{ fontSize: '32px', marginBottom: 'var(--space-3)' }} aria-hidden="true">{item.emoji}</div>
                                <h3 className={styles.cardHeading}>{item.title}</h3>
                                <p className={styles.cardBody}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Build India's Industrial Future With Us" body="We're always looking for exceptional talent across 12 career streams." primaryHref="/careers/openings" primaryLabel="Join Our Team" secondaryHref="/careers/life-at-jigisha" secondaryLabel="Life at Jigisha" />
        </div>
    );
}
