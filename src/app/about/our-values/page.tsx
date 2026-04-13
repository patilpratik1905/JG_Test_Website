import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';

export const metadata: Metadata = {
    title: 'Our Values | About Jigisha Group',
    description: 'Honesty, Pride, and Honour — the three core values that define every decision, every delivery, and every relationship at Jigisha Group.',
};

const values = [
    {
        letter: 'H',
        title: 'Honesty',
        tagline: 'We say what we mean. We deliver what we promise.',
        desc: 'Honesty at Jigisha is not a policy — it is a practice. We are transparent about our capabilities, our timelines, and our pricing. When we cannot deliver, we say so. When we make a mistake, we own it. Our clients trust us because we have never given them a reason not to.',
        examples: [
            'Accurate lead times communicated upfront — no false promises',
            'Transparent pricing with no hidden charges',
            'Proactive communication when delays or issues arise',
            'Honest capability assessment before accepting contracts',
        ],
    },
    {
        letter: 'P',
        title: 'Pride',
        tagline: 'Pride in craft. Pride in nation. Pride in every delivery.',
        desc: 'We take immense pride in what we do — supplying the components that keep India\'s railways running, the materials that build India\'s infrastructure, and the technology that powers India\'s industrial future. This is not just business. This is nation-building. And we approach it with the pride it deserves.',
        examples: [
            'RDSO-compliant supply for Indian Railways — a national responsibility',
            'Make in India manufacturing through Jigisha Industries',
            'Supporting MSMEs and FPOs — building India\'s industrial base',
            'JiSHAbot — India\'s first industrial AI assistant, built in Bhopal',
        ],
    },
    {
        letter: 'H',
        title: 'Honour',
        tagline: 'Our word is our bond. Our commitment is our contract.',
        desc: 'Honour means standing by our commitments even when it is difficult. It means treating every client — from a Railway Zone to a small MSME — with equal respect and seriousness. It means our vendors are paid on time, our employees are treated fairly, and our community is served with genuine intent.',
        examples: [
            'On-time delivery as a non-negotiable standard',
            'Fair vendor payment terms — no exploitation of supply chain partners',
            'Equal service quality for all client sizes',
            'Community development through CSR initiatives in Bhopal and beyond',
        ],
    },
];

export default function OurValuesPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="What We Stand For"
                heading="Our Values — Honesty, Pride & Honour"
                subtitle="Three words. One identity. The foundation of every decision, every delivery, and every relationship at Jigisha Group."
                breadcrumbs={[{ label: 'About Us', href: '/about/our-group' }, { label: 'Our Values' }]}
            />

            {/* Three values */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.valuesGrid}>
                        {values.map((v) => (
                            <div key={v.title} className={styles.valueCard}>
                                <div className={styles.valueLetter}>{v.letter}</div>
                                <h2 className={styles.valueTitle}>{v.title}</h2>
                                <p style={{ fontSize: 'var(--text-body-md)', fontStyle: 'italic', color: 'var(--color-accent-500)', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                                    &ldquo;{v.tagline}&rdquo;
                                </p>
                                <p className={styles.valueDesc}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* In practice */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Values in Practice</span>
                    <h2 className={styles.sectionHeading}>How Our Values Show Up Every Day</h2>
                    <div className={styles.cardGrid}>
                        {values.map((v) => (
                            <div key={`${v.title}-practice`} className={styles.card}>
                                <h3 className={styles.cardHeading}>{v.title} in Action</h3>
                                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
                                    {v.examples.map((ex) => (
                                        <li key={ex} style={{ display: 'flex', gap: 'var(--space-3)', fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-700)', lineHeight: 1.6 }}>
                                            <span style={{ color: 'var(--color-accent-500)', fontWeight: 700, flexShrink: 0 }}>→</span>
                                            {ex}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Experience Our Values First-Hand"
                body="Submit an RFQ and see how Honesty, Pride & Honour translate into real industrial service."
                primaryHref="/products/rfq"
                primaryLabel="Submit RFQ"
                secondaryHref="/about/our-group"
                secondaryLabel="About Our Group"
            />
        </div>
    );
}
