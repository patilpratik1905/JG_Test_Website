import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';

export const metadata: Metadata = {
    title: 'Vision & Mission | About Jigisha Group',
    description: 'Jigisha Group\'s vision, mission, operating promise, and core strategic direction — building India\'s Industrial Universe with Honesty, Pride & Honour.',
};

export default function VisionMissionPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Our Direction"
                heading="Vision, Mission & Operating Promise"
                subtitle="The philosophy that drives every decision, every product, and every service across Jigisha's 19-company industrial ecosystem."
                breadcrumbs={[{ label: 'About Us', href: '/about' }, { label: 'Vision & Mission' }]}
            />

            {/* Vision */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Our Vision</span>
                            <h2 className={styles.sectionHeading}>To Be India's Industrial Universe</h2>
                            <p className={styles.sectionBody}>Jigisha Group envisions becoming the single most trusted, comprehensive, and technology-enabled industrial conglomerate in India — serving every sector, every buyer segment, and every geography with unmatched product depth, service excellence, and digital intelligence.</p>
                            <p className={styles.sectionBody}>We aspire to be the backbone of India's manufacturing renaissance — a Made-in-India-for-India industrial partner that grows with the nation's ambitions and contributes to every milestone of Viksit Bharat 2047.</p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">🌐</div>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Our Mission</span>
                    <h2 className={styles.sectionHeading}>To Deliver Industrial Excellence — Always</h2>
                    <p className={styles.sectionBody} style={{ maxWidth: '720px' }}>To provide Indian industry with a complete, reliable, and technology-powered supply chain partner across every critical industrial domain — from procurement to project execution, from inspection to maintenance, from local vendor development to global trade — backed by a 24×7 commitment to quality, compliance, and customer success.</p>
                    <div className={styles.cardGrid} style={{ marginTop: 'var(--space-8)' }}>
                        {[
                            { emoji: '🚂', title: 'Railway Excellence', desc: 'Be the #1 trusted industrial partner for Indian Railways and Metro Rail — from RDSO-compliant supply to KAWACH systems deployment.' },
                            { emoji: '🇮🇳', title: 'National Pride', desc: 'Champion Make in India by developing domestic vendors, manufacturing locally, and substituting imports wherever India can produce better.' },
                            { emoji: '🤖', title: 'Digital Intelligence', desc: 'Lead industrial procurement digitisation through JiSHAbot AI, 28+ digital portals, and real-time supply chain transparency.' },
                            { emoji: '🌱', title: 'Sustainable Growth', desc: 'Build businesses that are environmentally responsible, socially impactful, and financially sustainable for the next generation.' },
                            { emoji: '🤝', title: 'Vendor Empowerment', desc: 'Build India\'s most comprehensive vendor ecosystem — 7,500+ suppliers empowered to grow alongside Jigisha Group.' },
                            { emoji: '🌍', title: 'Global Reach', desc: 'Expand India\'s industrial footprint globally through export, contract manufacturing, and international partnerships across 15+ nations.' },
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

            {/* Operating Promise */}
            <section className={`${styles.contentSection} ${styles.dark}`} style={{ background: 'var(--color-primary-900)' }}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow} style={{ color: 'var(--color-accent-300)' }}>Operating Promise</span>
                    <h2 className={styles.sectionHeading} style={{ color: '#ffffff' }}>Honesty. Pride. Honour.</h2>
                    <div className={styles.valuesGrid}>
                        {[
                            { letter: 'H', title: 'Honesty', desc: 'We operate with complete transparency in pricing, product quality, delivery timelines, and capabilities. We never overcommit and always underperform.' },
                            { letter: 'P', title: 'Pride', desc: 'We take immense national pride in building India\'s industrial capabilities — by Indian professionals, with Indian vendors, for Indian clients and global markets.' },
                            { letter: 'H', title: 'Honour', desc: 'Every commitment made — whether to a client, vendor, or team member — is a promise of honour. We deliver what we promise, every single time.' },
                        ].map((v) => (
                            <div key={v.title} className={styles.valueCard}>
                                <div className={styles.valueLetter}>{v.letter}</div>
                                <h3 className={styles.valueTitle}>{v.title}</h3>
                                <p className={styles.valueDesc}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip variant="gold" heading="Partner with India's Industrial Universe" body="19 Group Companies. 3M+ Products. 7,500+ Vendors. One Partner." primaryHref="/products/rfq" primaryLabel="Enquire Now" secondaryHref="/about/our-group" secondaryLabel="About Us" />
        </div>
    );
}
