import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';
import { Train, Buildings, Factory, Globe, Users, ShieldCheck, Truck, Robot } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Core Benefits | About Jigisha Group',
    description: 'Why choose Jigisha Group? Single-source industrial supply, RDSO compliance, 7,500+ vendors, pan-India delivery, and 24×7 JiSHAbot support.',
};

const benefits = [
    {
        Icon: ShieldCheck,
        title: 'Single-Source Industrial Partner',
        desc: 'One relationship. 3 million+ products. 19 specialised subsidiaries. Instead of managing 50 vendors, manage one — Jigisha Group. We consolidate your entire industrial supply chain under a single, accountable partner.',
        forSegment: 'For: All client segments',
    },
    {
        Icon: Train,
        title: 'RDSO & GeM Compliance Built-In',
        desc: 'Every railway-grade product in our catalogue is RDSO-compliant. We are registered on GeM and IREPS, making government procurement seamless, auditable, and fully compliant with procurement regulations.',
        forSegment: 'For: Railways, PSUs, Government buyers',
    },
    {
        Icon: Users,
        title: '7,500+ Vetted Vendor Network',
        desc: 'Access India\'s most comprehensive approved vendor network. Every vendor is quality-audited, financially verified, and delivery-rated. You get competitive pricing without compromising on reliability.',
        forSegment: 'For: OEMs, EPCs, Large manufacturers',
    },
    {
        Icon: Truck,
        title: 'Pan-India Delivery Infrastructure',
        desc: '5 regional hubs, 200+ specialised warehouses, and last-mile delivery to 2,000+ locations. Whether your site is in Jammu or Kanyakumari, we deliver on time.',
        forSegment: 'For: All client segments',
    },
    {
        Icon: Robot,
        title: '24×7 JiSHAbot AI Support',
        desc: 'JiSHAbot — our industrial AI assistant — is available 24×7 to answer product queries, initiate RFQs, provide technical specifications, and connect you with the right subsidiary. No waiting. No hold music.',
        forSegment: 'For: All client segments',
    },
    {
        Icon: Factory,
        title: 'Integrated Manufacturing Capability',
        desc: 'Through Jigisha Industries and Jigisha Defense Technologies, we offer CNC machining, precision fabrication, and defence-grade manufacturing — not just supply, but make-to-order capability.',
        forSegment: 'For: OEMs, Defence, Railways',
    },
    {
        Icon: Globe,
        title: 'International Trade Capability',
        desc: 'Need to import specialised machinery? Export Indian-manufactured goods? Jigisha International handles import, export, EXIM documentation, overseas logistics, and JV facilitation across 15 target countries.',
        forSegment: 'For: International buyers, Exporters',
    },
    {
        Icon: Buildings,
        title: 'Full Lifecycle Service — Not Just Supply',
        desc: 'We don\'t just deliver products. We install them (SITC), maintain them (AMC), repair them (ICBMRO/BMRO), and manage them (Facility Management). One partner for the entire asset lifecycle.',
        forSegment: 'For: Railways, Metro, Industrial plants',
    },
];

export default function CoreBenefitsPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Why Jigisha Group"
                heading="Core Benefits"
                subtitle="Eight reasons why India's most demanding industrial clients choose Jigisha Group as their preferred supply chain and services partner."
                breadcrumbs={[{ label: 'About Us', href: '/about/our-group' }, { label: 'Core Benefits' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.cardGrid}>
                        {benefits.map(({ Icon, title, desc, forSegment }) => (
                            <div key={title} className={styles.card}>
                                <div className={styles.cardIcon}>
                                    <Icon size={24} weight="duotone" />
                                </div>
                                <h3 className={styles.cardHeading}>{title}</h3>
                                <p className={styles.cardBody}>{desc}</p>
                                <p style={{ marginTop: 'var(--space-3)', fontSize: 'var(--text-label-sm)', color: 'var(--color-accent-500)', fontWeight: 600 }}>
                                    {forSegment}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>The Bottom Line</span>
                            <h2 className={styles.sectionHeading}>Less Complexity. More Reliability.</h2>
                            <p className={styles.sectionBody}>
                                Industrial procurement is complex. Managing multiple vendors, tracking compliance, coordinating logistics, and ensuring quality across hundreds of SKUs is a full-time job. Jigisha Group takes that complexity off your plate.
                            </p>
                            <p className={styles.sectionBody}>
                                Our integrated model means fewer purchase orders, fewer vendor relationships to manage, fewer compliance headaches, and more time for your team to focus on what they do best.
                            </p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">⚙️</div>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="gold"
                heading="Experience the Benefits First-Hand"
                body="Submit your first RFQ and see why India's top industrial clients choose Jigisha Group."
                primaryHref="/products/rfq"
                primaryLabel="Submit RFQ"
                secondaryHref="/group/subsidiaries"
                secondaryLabel="Explore Our Companies"
            />
        </div>
    );
}
