import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import AboutInPageNav from './AboutInPageNav';
import ProcessTimeline from '@/components/sections/ProcessTimeline';
import JourneyTimeline from '@/components/sections/JourneyTimeline';
import {
    CheckCircle, Users, Buildings, Globe, Train, Factory,
    ShieldCheck, Truck, Robot, Gear, ChartLineUp, Handshake,
    Target, Warehouse, Wrench,
} from '@phosphor-icons/react/dist/ssr';
import styles from './about.module.css';

export const metadata: Metadata = {
    title: 'About Us | Jigisha Group',
    description: 'Jigisha Group — India\'s Industrial Universe. 19 subsidiaries, 3M+ products, 7,500+ vendors. Our story, values, leadership, strategy, and commitment to nation-building.',
};

/* ── Data ── */
const highlights = [
    { num: '19', label: 'Group Companies' },
    { num: '3M+', label: 'Products Listed' },
    { num: '7,500+', label: 'Approved Vendors' },
    { num: '28+', label: 'Digital Properties' },
    { num: '200+', label: 'Warehouses' },
    { num: '24×7', label: 'Support Operations' },
];

// milestone and operatingModel data moved to JourneyTimeline and ProcessTimeline components

const values = [
    { letter: 'H', title: 'Honesty', tagline: 'We say what we mean. We deliver what we promise.', desc: 'Honesty at Jigisha is not a policy — it is a practice. We are transparent about our capabilities, timelines, and pricing. When we cannot deliver, we say so. When we make a mistake, we own it.' },
    { letter: 'P', title: 'Pride', tagline: 'Pride in craft. Pride in nation. Pride in every delivery.', desc: 'We take immense pride in supplying the components that keep India\'s railways running, the materials that build India\'s infrastructure, and the technology that powers India\'s industrial future.' },
    { letter: 'H', title: 'Honour', tagline: 'Our word is our bond. Our commitment is our contract.', desc: 'Honour means standing by our commitments even when it is difficult — treating every client, vendor, and employee with equal respect and delivering on every promise made.' },
];

const leaders = [
    { emoji: '👔', name: 'Founder Chairman', title: 'Chairman, Jigisha Group', bio: 'Visionary industrial leader with deep expertise in supply chain management, railway sector procurement, and enterprise development. The architect of "The Industrial Universe" concept.' },
    { emoji: '👔', name: 'Founder Director — Operations', title: 'Director — Operations & Supply Chain', bio: 'Leads pan-India logistics, vendor development, and warehouse network operations across all 19 subsidiaries and 5 regional hubs.' },
    { emoji: '👔', name: 'Founder Director — Technology', title: 'Director — Technology & Digital (Jigisha Infotech)', bio: 'Drives digital transformation across all 28+ Jigisha properties. Architect of JiSHAbot AI and the group-wide ERP and e-commerce ecosystem.' },
    { emoji: '👔', name: 'Founder Director — Business Development', title: 'Director — Business Development & International', bio: 'Leads revenue growth, international business, strategic partnerships, and new subsidiary development across the Jigisha Group ecosystem.' },
];

// operatingModel data moved to ProcessTimeline component

const strategicPillars = [
    { Icon: Target, title: 'Deepen Railway & Metro Dominance', desc: 'Become the single-source partner for every Railway Zone and Metro Corporation in India — covering supply, SITC, ICBMRO, and AMC under one contract.' },
    { Icon: ChartLineUp, title: 'Scale the Vendor Network to 15,000+', desc: 'From 7,500+ today to 15,000+ approved vendors by 2028, systematically onboarding MSMEs, OEMs, and international suppliers.' },
    { Icon: Globe, title: 'International Expansion — 15 Nations', desc: 'Jigisha International is executing a phased entry into USA, UK, UAE, Germany, Japan, South Korea, Australia, and 8 more markets.' },
    { Icon: Robot, title: 'JiSHAbot as the Industry Standard', desc: 'Building JiSHAbot into India\'s most capable industrial AI — handling RFQs, vendor matching, and procurement workflows in 30 languages.' },
    { Icon: Handshake, title: 'Strategic JV & OEM Partnerships', desc: 'Actively pursuing joint ventures with global industrial leaders to bring world-class technology and manufacturing capability to India.' },
    { Icon: ShieldCheck, title: 'Defence & Aerospace — Make in India', desc: 'Jigisha Defense Technologies positioned as a Tier-2 supplier to India\'s defence ecosystem under the Make in India initiative.' },
];

const policies = [
    { emoji: '🛡️', title: 'Anti-Bribery & Corruption Policy', desc: 'Zero-tolerance against any form of kickbacks, bribery, or unethical practices during vendor onboarding, government procurement, or private contracts.' },
    { emoji: '🔒', title: 'Data Privacy & Security', desc: 'Strict compliance with the DPDP Act, ensuring all buyer and vendor data across our 28+ digital properties is encrypted and secure.' },
    { emoji: '🌿', title: 'Environmental Health & Safety (EHS)', desc: 'Safe working environments across our Bhanpur manufacturing facility, 200+ warehouses, and EPC project sites, adhering to ISO 14001:2015.' },
    { emoji: '⚖️', title: 'Vendor Code of Conduct', desc: 'All 7,500+ vendors must comply with fair labour practices, anti-child-labour laws, and environmental standards to remain active on the network.' },
    { emoji: '🚂', title: 'Railway Compliance Protocol', desc: 'Specialised internal policy governing procurement, inspection, and supply of RDSO-critical items to ensure zero instances of substandard supply.' },
    { emoji: '💼', title: 'Diversity & Equal Opportunity', desc: 'A commitment to meritocracy across all 19 group companies, promoting equal hiring across all 12 career streams.' },
];

const csrInitiatives = [
    { emoji: '🎓', title: 'Jigisha Academy (Skill India)', desc: 'Technical training for ITI/Diploma graduates in CNC operation, electrical wiring (OHE), and digital supply chain management.' },
    { emoji: '🏭', title: 'MSME Vendor Empowerment', desc: 'Mentoring Tier-3 and Tier-4 manufacturing MSMEs to upgrade quality systems to RDSO guidelines, bringing them into the formal Jigisha network.' },
    { emoji: '🏥', title: 'Rural Healthcare Drives', desc: 'Free medical camps, essential medicine distribution, and sanitation awareness drives in villages surrounding our regional industrial hubs.' },
];

const regionalHubs = [
    { region: 'Central Hub', cities: 'Bhopal · Indore · Jabalpur · Raipur' },
    { region: 'West Hub', cities: 'Ahmedabad · Surat · Mumbai · Pune' },
    { region: 'North Hub', cities: 'Delhi NCR · Jaipur · Lucknow · Chandigarh' },
    { region: 'East Hub', cities: 'Kolkata · Bhubaneswar · Patna · Guwahati' },
    { region: 'South Hub', cities: 'Chennai · Bengaluru · Hyderabad · Kochi' },
];

// In-page nav is handled by AboutInPageNav (client component)

export default function AboutPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="About Jigisha Group"
                heading="India's Industrial Universe"
                subtitle="19 specialised subsidiaries. 3 million+ products. 7,500+ vendors. Serving Indian Railways, Metro Rail, Defence, PSUs, and 28+ industrial domains with Honesty, Pride & Honour."
                breadcrumbs={[{ label: 'About Us' }]}
            />

            {/* ── In-page navigation ── */}
            <AboutInPageNav />

            {/* ══════════════════════════════════════════
                SECTION 1 — OVERVIEW
            ══════════════════════════════════════════ */}
            <section id="overview" className={`${styles.contentSection} ${styles.light}`}>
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

            {/* ── Journey / Timeline ── */}
            <section className={`${styles.contentSection} ${styles.dark}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow} style={{ color: 'var(--color-accent-300)' }}>Our Journey</span>
                    <h2 className={styles.sectionHeading} style={{ color: '#ffffff' }}>From Vision to The Industrial Universe</h2>
                </div>
                <div style={{ paddingInline: 'var(--gutter-mobile)', maxWidth: 'var(--content-max)', marginInline: 'auto' }}>
                    <JourneyTimeline />
                </div>
            </section>

            {/* ══════════════════════════════════════════
                SECTION 2 — VISION & MISSION
            ══════════════════════════════════════════ */}
            <section id="vision" className={`${styles.contentSection} ${styles.light}`}>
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

            {/* ── Operating Promise ── */}
            <section className={`${styles.contentSection} ${styles.dark}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow} style={{ color: 'var(--color-accent-300)' }}>Operating Promise</span>
                    <h2 className={styles.sectionHeading} style={{ color: '#ffffff' }}>Honesty. Pride. Honour.</h2>
                    <div className={styles.valuesGrid}>
                        {[
                            { letter: 'H', title: 'Honesty', desc: 'We operate with complete transparency in pricing, product quality, delivery timelines, and capabilities. We never overcommit.' },
                            { letter: 'P', title: 'Pride', desc: 'We take immense national pride in building India\'s industrial capabilities — by Indian professionals, with Indian vendors, for Indian clients.' },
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

            {/* ══════════════════════════════════════════
                SECTION 3 — VALUES
            ══════════════════════════════════════════ */}
            <section id="values" className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>What We Stand For</span>
                    <h2 className={styles.sectionHeading}>Our Values — Honesty, Pride & Honour</h2>
                    <p className={styles.sectionBody} style={{ maxWidth: '640px', marginBottom: 'var(--space-10)' }}>Three words. One identity. The foundation of every decision, every delivery, and every relationship at Jigisha Group.</p>
                    <div className={styles.valuesGrid}>
                        {values.map((v) => (
                            <div key={v.title} className={styles.valueCard}>
                                <div className={styles.valueLetter}>{v.letter}</div>
                                <h3 className={styles.valueTitle}>{v.title}</h3>
                                <p style={{ fontSize: 'var(--text-body-md)', fontStyle: 'italic', color: 'var(--color-accent-500)', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                                    &ldquo;{v.tagline}&rdquo;
                                </p>
                                <p className={styles.valueDesc}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Philosophy ── */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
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

            {/* ══════════════════════════════════════════
                SECTION 4 — LEADERSHIP
            ══════════════════════════════════════════ */}
            <section id="leadership" className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Our People</span>
                    <h2 className={styles.sectionHeading}>Leadership — The Founders of The Industrial Universe</h2>
                    <p className={styles.sectionBody} style={{ maxWidth: '640px', marginBottom: 'var(--space-10)' }}>
                        Jigisha Group is led by four Founder Directors, each bringing deep domain expertise in operations, technology, finance, and business development.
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

            {/* ══════════════════════════════════════════
                SECTION 5 — HOW WE WORK
            ══════════════════════════════════════════ */}
            <section id="how-we-work" className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>How We Work</span>
                    <h2 className={styles.sectionHeading}>The Jigisha Operating Model</h2>
                    <div className={styles.cardGrid}>
                        {[
                            { Icon: Gear, title: 'Design-to-Value', desc: 'Every solution is engineered from the client\'s value outcome backwards — not from a catalogue forward.' },
                            { Icon: ChartLineUp, title: 'Integrated Operations', desc: 'Our 19 subsidiaries operate as one unified ecosystem. A single RFQ draws on all subsidiaries simultaneously.' },
                            { Icon: Handshake, title: 'Vendor Partnership Model', desc: '7,500+ approved vendors are partners. We invest in vendor development, quality audits, and capacity building.' },
                            { Icon: ShieldCheck, title: 'Zero Defect, Zero Default', desc: 'Every product delivered meets specification. Every commitment is honoured. This is the foundation of every client relationship.' },
                            { Icon: Truck, title: 'Pan-India Reach', desc: '5 regional hubs, 200+ specialised warehouses, and last-mile delivery covering 36 state headquarters and 2,000+ nodes.' },
                            { Icon: Robot, title: 'Technology-First Delivery', desc: 'JiSHAbot AI, jigisha.store, jigisha.online, and 28+ digital properties power our procurement and client service operations.' },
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

            <section className={`${styles.contentSection} ${styles.dark}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow} style={{ color: 'var(--color-accent-300)' }}>How We Deliver</span>
                    <h2 className={styles.sectionHeading} style={{ color: '#ffffff' }}>From Requirement to Delivery — 6 Steps</h2>
                </div>
                <div style={{ paddingInline: 'var(--gutter-mobile)', maxWidth: 'var(--content-max)', marginInline: 'auto' }}>
                    <ProcessTimeline />
                </div>
            </section>

            {/* ══════════════════════════════════════════
                SECTION 6 — STRATEGY
            ══════════════════════════════════════════ */}
            <section id="strategy" className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Where We Are Going</span>
                    <h2 className={styles.sectionHeading}>Six Strategic Pillars — 2026 to 2030</h2>
                    <div className={styles.cardGrid}>
                        {strategicPillars.map(({ Icon, title, desc }) => (
                            <div key={title} className={styles.card}>
                                <div className={styles.cardIcon}><Icon size={24} weight="duotone" /></div>
                                <h3 className={styles.cardHeading}>{title}</h3>
                                <p className={styles.cardBody}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── KPI Table ── */}
            <section className={`${styles.contentSection} ${styles.light}`}>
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
                                {[
                                    { metric: 'RFQ Response Time', target: '< 24 hours', current: '< 24 hours ✓' },
                                    { metric: 'On-Time Delivery Rate', target: '> 95%', current: '94.2% (improving)' },
                                    { metric: 'Vendor Network Size', target: '15,000+ by 2028', current: '7,500+ (2026)' },
                                    { metric: 'Product Catalogue', target: '5M+ SKUs by 2027', current: '3M+ SKUs (2026)' },
                                    { metric: 'Digital Properties', target: '50+ by 2028', current: '28+ (2026)' },
                                    { metric: 'International Markets', target: '15 countries by 2028', current: '3 active (2026)' },
                                    { metric: 'Group Companies', target: '25+ by 2030', current: '19 (2026)' },
                                ].map((kpi) => (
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

            {/* ══════════════════════════════════════════
                SECTION 7 — INFRASTRUCTURE
            ══════════════════════════════════════════ */}
            <section id="infrastructure" className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Our Backbone</span>
                    <h2 className={styles.sectionHeading}>Pan-India Infrastructure & Regional Hubs</h2>
                    <div className={styles.splitGrid}>
                        <div>
                            <h3 className={styles.cardHeading}>Group Headquarters (Bhopal)</h3>
                            <p className={styles.sectionBody}>Located at Rachna Tower, Bhopal — the strategic nervous center for all 19 subsidiaries, housing central procurement intelligence, Jigisha Infotech's data centre, and national customer support operations.</p>
                            <h3 className={styles.cardHeading} style={{ marginTop: 'var(--space-6)' }}>Registered Office (Ahmedabad)</h3>
                            <p className={styles.sectionBody}>Corporate finance, international trade compliance, and legal operations managed from I Square Corporate Park, Science City Road, Ahmedabad.</p>
                            <h3 className={styles.cardHeading} style={{ marginTop: 'var(--space-6)' }}>Manufacturing Works (Bhanpur)</h3>
                            <p className={styles.sectionBody}>Primary manufacturing and fabrication facility at Radhe Dham, Bhanpur (Bhopal) — handling precision CNC machining, custom fabrication, and MRO operations.</p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">🏢</div>
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.dark}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow} style={{ color: 'var(--color-accent-300)' }}>National Network</span>
                    <h2 className={styles.sectionHeading} style={{ color: '#ffffff' }}>5 Regional Hubs</h2>
                    <p className={styles.sectionBody} style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 'var(--space-8)' }}>
                        Decentralised across 5 regional hubs to ensure rapid response times, local vendor management, and close proximity to railway zones and industrial corridors.
                    </p>
                    <div className={styles.hubGrid}>
                        {regionalHubs.map((hub) => (
                            <div key={hub.region} className={styles.hubCard}>
                                <h3 className={styles.hubRegion}>{hub.region}</h3>
                                <p className={styles.hubCities}>{hub.cities}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════
                SECTION 8 — POLICIES
            ══════════════════════════════════════════ */}
            <section id="policies" className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Governance</span>
                            <h2 className={styles.sectionHeading}>Zero Defect, Zero Default</h2>
                            <p className={styles.sectionBody}>Our quality policy is anchored in the "Zero Defect, Zero Default" philosophy. When supplying to critical infrastructure like Indian Railways or Metro systems, there is no margin for error.</p>
                            <p className={styles.sectionBody}>Every one of the 3 million+ products listed in our industrial supermarket undergoes multi-tier vetting. For railway components, we strictly adhere to RDSO and CORE specifications.</p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">📋</div>
                    </div>
                    <div className={styles.policyGrid} style={{ marginTop: 'var(--space-10)' }}>
                        {policies.map((policy) => (
                            <div key={policy.title} className={styles.policyCard}>
                                <div className={styles.policyIcon} aria-hidden="true">{policy.emoji}</div>
                                <div>
                                    <h3 className={styles.policyTitle}>{policy.title}</h3>
                                    <p className={styles.policyDesc}>{policy.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════
                SECTION 9 — CSR
            ══════════════════════════════════════════ */}
            <section id="csr" className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Giving Back</span>
                            <h2 className={styles.sectionHeading}>Building a Stronger India</h2>
                            <p className={styles.sectionBody}>Operating across 19 subsidiaries and serving the nation's critical infrastructure, Jigisha Group touches every part of India. We believe it is our profound responsibility to ensure that the communities around our regional hubs and manufacturing units thrive alongside us.</p>
                            <p className={styles.sectionBody}>Our CSR initiatives are deeply aligned with the national agenda — focusing on skill development, MSME empowerment, rural healthcare, and environmental sustainability.</p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">🌱</div>
                    </div>
                    <div className={styles.csrGrid} style={{ marginTop: 'var(--space-10)' }}>
                        {csrInitiatives.map((item) => (
                            <div key={item.title} className={styles.csrCard}>
                                <div className={styles.csrCardTop} aria-hidden="true">{item.emoji}</div>
                                <div className={styles.csrCardBody}>
                                    <h3 className={styles.csrCardTitle}>{item.title}</h3>
                                    <p className={styles.csrCardDesc}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="gold"
                heading="Partner with India's Industrial Universe"
                body="19 Group Companies. 3M+ Products. 7,500+ Vendors. One Partner."
                primaryHref="/products/rfq"
                primaryLabel="Enquire Now"
                secondaryHref="/group/subsidiaries"
                secondaryLabel="Explore Our Companies"
            />
        </div>
    );
}
