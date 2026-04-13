import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';
import { ChartLineUp, Target, Handshake, ShieldCheck, Globe, Robot } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Our Strategy | About Jigisha Group',
    description: 'Jigisha Group\'s strategic roadmap — KPI governance, risk management, partner ecosystem, and the path to becoming India\'s most trusted industrial conglomerate.',
};

const strategicPillars = [
    {
        Icon: Target,
        title: 'Deepen Railway & Metro Dominance',
        desc: 'Indian Railways is our flagship sector. Our strategy is to become the single-source partner for every Railway Zone and Metro Corporation in India — covering supply, SITC, ICBMRO, and AMC under one contract.',
    },
    {
        Icon: ChartLineUp,
        title: 'Scale the Vendor Network to 15,000+',
        desc: 'From 7,500+ today to 15,000+ approved vendors by 2028. We are systematically onboarding MSMEs, OEMs, and international suppliers across every product category we serve.',
    },
    {
        Icon: Globe,
        title: 'International Expansion — 15 Target Nations',
        desc: 'Jigisha International is executing a phased entry into USA, UK, UAE, Germany, Japan, South Korea, Australia, and 8 more markets — through export, JV, and contract manufacturing models.',
    },
    {
        Icon: Robot,
        title: 'JiSHAbot as the Industry Standard',
        desc: 'We are building JiSHAbot into India\'s most capable industrial AI — capable of handling RFQs, technical queries, vendor matching, and procurement workflows across all 19 subsidiaries in 30 languages.',
    },
    {
        Icon: Handshake,
        title: 'Strategic JV & OEM Partnerships',
        desc: 'We are actively pursuing joint ventures with global industrial leaders to bring world-class technology, manufacturing capability, and market access to India\'s industrial ecosystem.',
    },
    {
        Icon: ShieldCheck,
        title: 'Defence & Aerospace — Make in India',
        desc: 'Jigisha Defense Technologies is positioned to become a Tier-2 supplier to India\'s defence ecosystem — supplying precision components, electronic sub-assemblies, and strategic materials under the Make in India initiative.',
    },
];

const kpis = [
    { metric: 'RFQ Response Time', target: '< 24 hours', current: '< 24 hours ✓' },
    { metric: 'On-Time Delivery Rate', target: '> 95%', current: '94.2% (improving)' },
    { metric: 'Vendor Network Size', target: '15,000+ by 2028', current: '7,500+ (2026)' },
    { metric: 'Product Catalogue', target: '5M+ SKUs by 2027', current: '3M+ SKUs (2026)' },
    { metric: 'Digital Properties', target: '50+ by 2028', current: '28+ (2026)' },
    { metric: 'International Markets', target: '15 countries by 2028', current: '3 active (2026)' },
    { metric: 'JiSHAbot Languages', target: '30 languages', current: '12 languages (2026)' },
    { metric: 'Group Companies', target: '25+ by 2030', current: '19 (2026)' },
];

export default function StrategyPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Where We Are Going"
                heading="Our Strategy"
                subtitle="A clear roadmap to becoming India's most trusted, most capable, and most digitally advanced industrial conglomerate by 2030."
                breadcrumbs={[{ label: 'About Us', href: '/about/our-group' }, { label: 'Our Strategy' }]}
            />

            {/* Strategic pillars */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Strategic Priorities</span>
                    <h2 className={styles.sectionHeading}>Six Strategic Pillars — 2026 to 2030</h2>
                    <div className={styles.cardGrid}>
                        {strategicPillars.map(({ Icon, title, desc }) => (
                            <div key={title} className={styles.card}>
                                <div className={styles.cardIcon}>
                                    <Icon size={24} weight="duotone" />
                                </div>
                                <h3 className={styles.cardHeading}>{title}</h3>
                                <p className={styles.cardBody}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* KPI table */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>KPI Governance</span>
                    <h2 className={styles.sectionHeading}>Measuring What Matters</h2>
                    <div style={{ overflowX: 'auto' }}>
                        <table className={styles.infoTable}>
                            <thead>
                                <tr>
                                    <th>KPI Metric</th>
                                    <th>2030 Target</th>
                                    <th>Current Status (2026)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {kpis.map((kpi) => (
                                    <tr key={kpi.metric}>
                                        <td><strong>{kpi.metric}</strong></td>
                                        <td>{kpi.target}</td>
                                        <td>{kpi.current}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Partner With Us on This Journey"
                body="Whether as a client, vendor, investor, or talent — there is a place for you in the Jigisha Industrial Universe."
                primaryHref="/contact"
                primaryLabel="Get in Touch"
                secondaryHref="/careers/openings"
                secondaryLabel="Join Our Team"
            />
        </div>
    );
}
