import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';

export const metadata: Metadata = {
    title: 'Corporate Philosophy | About Jigisha Group',
    description: 'The Jigisha Group corporate philosophy — nation-building through industrial excellence, cultural identity, and the belief that business is a form of service.',
};

const philosophyPoints = [
    {
        title: 'Business as Nation-Building',
        desc: 'We believe that every industrial supply we make, every railway component we deliver, every MSME we empower, and every job we create is an act of nation-building. India\'s industrial strength is India\'s national strength. We are proud to be a part of it.',
    },
    {
        title: 'The Industrial Universe — A Living Metaphor',
        desc: 'We call ourselves "The Industrial Universe" not as a marketing tagline, but as a philosophical statement. Just as the universe contains everything — from the smallest particle to the largest galaxy — Jigisha Group contains everything India\'s industrial economy needs, from a single fastener to a complete EPC project.',
    },
    {
        title: 'Indian by Nature, Global by Ambition',
        desc: 'Our culture is deeply Indian — warm, relational, community-oriented, and rooted in the values of our founders. But our ambition is global. We are building an industrial conglomerate that can compete with the world\'s best, while remaining true to our Indian identity.',
    },
    {
        title: 'Technology as a Multiplier, Not a Replacement',
        desc: 'JiSHAbot, jigisha.store, and our 28+ digital properties are not replacements for human relationships — they are multipliers. Technology allows our people to serve more clients, more efficiently, with more accuracy. The human relationship remains at the centre.',
    },
    {
        title: 'The Vendor as a Partner, Not a Supplier',
        desc: 'Our 7,500+ approved vendors are not just names in a database. They are partners in our mission. We invest in their quality systems, support their growth, and pay them fairly and on time. Their success is our success.',
    },
    {
        title: 'Long-Term Thinking in a Short-Term World',
        desc: 'We make decisions for the next decade, not the next quarter. This means investing in infrastructure before it is needed, building vendor relationships before they are required, and developing talent before the demand arrives.',
    },
];

export default function PhilosophyPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="What We Believe"
                heading="Corporate Philosophy"
                subtitle="The beliefs, principles, and cultural identity that guide every decision at Jigisha Group — from the boardroom to the warehouse floor."
                breadcrumbs={[{ label: 'About Us', href: '/about/our-group' }, { label: 'Corporate Philosophy' }]}
            />

            {/* Opening statement */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                        <span className={styles.sectionEyebrow}>Our Founding Belief</span>
                        <h2 className={styles.sectionHeading}>Industry is the Engine of a Nation</h2>
                        <p className={styles.sectionBody} style={{ maxWidth: 'none', fontSize: 'var(--text-body-xl)', textAlign: 'center' }}>
                            &ldquo;We do not just supply industrial goods. We supply the materials that build India&apos;s railways, power India&apos;s factories, feed India&apos;s farms, and protect India&apos;s borders. This is not commerce. This is service to the nation.&rdquo;
                        </p>
                        <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)', marginTop: 'var(--space-4)', textAlign: 'center' }}>
                            — Founding Philosophy, Jigisha Group of Companies
                        </p>
                    </div>
                </div>
            </section>

            {/* Philosophy points */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Core Beliefs</span>
                    <h2 className={styles.sectionHeading}>Six Beliefs That Define Us</h2>
                    <div className={styles.cardGrid}>
                        {philosophyPoints.map((point) => (
                            <div key={point.title} className={styles.card}>
                                <h3 className={styles.cardHeading}>{point.title}</h3>
                                <p className={styles.cardBody}>{point.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cultural identity */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Cultural Identity</span>
                            <h2 className={styles.sectionHeading}>Bhopal-Born. India-Rooted. World-Ready.</h2>
                            <p className={styles.sectionBody}>
                                Jigisha Group was born in Bhopal — the heart of India. Our founders are from Central India, our headquarters is in Central India, and our cultural DNA is deeply Central Indian — direct, hardworking, community-oriented, and proud.
                            </p>
                            <p className={styles.sectionBody}>
                                We carry this identity into every interaction. Our clients are not account numbers — they are relationships. Our vendors are not suppliers — they are partners. Our employees are not resources — they are family.
                            </p>
                            <p className={styles.sectionBody}>
                                This is the Jigisha way. And it is non-negotiable.
                            </p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">🇮🇳</div>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Join the Industrial Universe"
                body="Whether as a client, vendor, partner, or team member — be part of something that matters."
                primaryHref="/group/subsidiaries"
                primaryLabel="Explore Our Companies"
                secondaryHref="/careers/openings"
                secondaryLabel="Join Our Team"
            />
        </div>
    );
}
