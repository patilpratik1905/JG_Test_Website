import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';
import { CheckCircle, Users, Buildings, Globe } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Our Group | About Jigisha Group',
    description: 'Jigisha Group of Companies — India\'s Largest Industrial Supermarket. 19 subsidiaries, 3M+ products, 7,500+ vendors, serving Indian Railways, Defence, Metro, PSUs and 15+ industries.',
};

const milestones = [
    { year: '2020', title: 'Foundation', desc: 'Jigisha Enterprises established in Bhopal, Madhya Pradesh with a vision to become India\'s Industrial Universe.' },
    { year: '2021', title: 'First Railway Contract', desc: 'Secured first RDSO-approved supply contract with Indian Railways. Enrolled on IREPS & GeM platforms.' },
    { year: '2022', title: 'Subsidiary Expansion', desc: 'Incorporated Jigisha Railtech, Jigisha International, and Jigisha Infotech. Established Ahmedabad registered office.' },
    { year: '2023', title: 'Industrial Supermarket Launch', desc: 'Launched jigisha.store vendor portal and jigisha.online buyer portal. Crossed 1M+ product listings.' },
    { year: '2024', title: 'Pan-India Network', desc: 'Opened 5 regional hubs (West, Central, North, South, East). Crossed 7,500+ approved vendors.' },
    { year: '2025', title: 'KAWACH & JiSHAbot', desc: 'Railtech commences KAWACH system deliveries. JiSHAbot AI assistant goes live across all platforms.' },
    { year: '2026', title: 'The Industrial Universe', desc: '19 Group Companies. 3M+ Products. 28+ Digital Properties. Expanding internationally to 15 target nations.' },
];

const highlights = [
    { num: '19', label: 'Group Companies' },
    { num: '3M+', label: 'Products Listed' },
    { num: '7,500+', label: 'Approved Vendors' },
    { num: '28+', label: 'Digital Properties' },
    { num: '200+', label: 'Warehouses' },
    { num: '24×7', label: 'Support Operations' },
];

export default function OurGroupPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="About Jigisha Group"
                heading="India's Most Comprehensive Industrial Partner"
                subtitle="19 specialised subsidiaries. 3 million+ products. Serving Indian Railways, Metro Rail, Defence, PSUs, and 28+ industrial domains with Honesty, Pride & Honour."
                breadcrumbs={[{ label: 'About Us', href: '/about' }, { label: 'Our Group' }]}
            />

            {/* Overview */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Who We Are</span>
                            <h2 className={styles.sectionHeading}>The Industrial Universe of India</h2>
                            <p className={styles.sectionBody}>Jigisha Group of Companies is headquartered at Rachna Tower, Bhopal, Madhya Pradesh — the heart of Central India. We are an integrated industrial conglomerate with 19 vertically aligned subsidiaries, each specialising in a distinct industrial domain.</p>
                            <p className={styles.sectionBody}>Our apex holding entity, Jigisha Enterprises, anchors the entire group — functioning as India's largest industrial supermarket, managing over 3 million products across 500+ categories from 7,500+ approved domestic and global vendors.</p>
                            <p className={styles.sectionBody}>From Indian Railways and Metro Rail to Aerospace &amp; Defence, Energy, Healthcare, Agriculture, Logistics, and Infotech — Jigisha Group is present in every critical sector of India's industrial economy.</p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">🏭</div>
                    </div>

                    {/* Stat highlight bar */}
                    <div className={styles.statHighlightBar} aria-label="Key statistics">
                        {highlights.map((s) => (
                            <div key={s.label} className={styles.statHighlight}>
                                <span className={styles.statHighlightNum}>{s.num}</span>
                                <span className={styles.statHighlightLabel}>{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Scale & reach */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Scale & Reach</span>
                    <h2 className={styles.sectionHeading}>Built for the Backbone of India</h2>
                    <div className={styles.cardGrid}>
                        {[
                            { Icon: CheckCircle, title: 'GeM & IREPS Registered', desc: 'Registered supplier on Government e-Marketplace (GeM) and Indian Railways e-Procurement System (IREPS) for government and railway procurement.' },
                            { Icon: Buildings, title: 'Pan-India Infrastructure', desc: 'Group HQ in Bhopal, registered office in Ahmedabad, manufacturing plant at Bhanpur, and 5 regional hubs across India covering 25+ cities.' },
                            { Icon: Globe, title: 'Global Ambitions', desc: 'Jigisha International facilitates import, export, joint ventures, and contract manufacturing across 15 target countries including USA, UK, UAE, Germany, and Japan.' },
                            { Icon: Users, title: '7,500+ Vendor Network', desc: 'India\'s most comprehensive approved vendor network spanning 500+ product categories, rigorously vetted for quality, RDSO compliance, and delivery reliability.' },
                            { Icon: CheckCircle, title: 'RDSO Compliant Supply Chain', desc: 'All railway-grade products procured and supplied in strict compliance with RDSO specifications, enabling seamless integration into Indian Railways procurement cycles.' },
                            { Icon: Buildings, title: '28+ Digital Properties', desc: 'Jigisha Infotech manages 28+ digital domains including jigisha.in, jigisha.store, jigisha.online, innews.org, and the JiSHAbot AI assistant platform.' },
                        ].map(({ Icon, title, desc }) => (
                            <div key={title} className={styles.card}>
                                <div className={styles.cardIcon}><Icon size={24} weight="duotone" /></div>
                                <h3 className={styles.cardHeading}>{title}</h3>
                                <p className={styles.cardBody}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Journey */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Our Journey</span>
                    <h2 className={styles.sectionHeading}>From Vision to The Industrial Universe</h2>
                    <div className={styles.timeline}>
                        {milestones.map((m) => (
                            <div key={m.year} className={styles.timelineItem}>
                                <h3 className={styles.timelineHeading}>{m.year} — {m.title}</h3>
                                <p className={styles.timelineBody}>{m.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                eyebrow="19 Group Companies"
                heading="Explore The Full Jigisha Industrial Universe"
                body="From railways to renewables — every subsidiary, every domain, every capability."
                primaryHref="/group/subsidiaries"
                primaryLabel="All 19 Companies"
                secondaryHref="/products/rfq"
                secondaryLabel="Submit RFQ"
            />
        </div>
    );
}
