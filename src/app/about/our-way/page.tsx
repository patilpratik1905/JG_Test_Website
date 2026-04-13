import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';
import { Gear, ChartLineUp, Handshake, ShieldCheck, Truck, Robot } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Our Way | About Jigisha Group',
    description: 'The Jigisha operating model — design-to-value philosophy, integrated supply chain, and technology-driven industrial delivery across India.',
};

const pillars = [
    {
        Icon: Gear,
        title: 'Design-to-Value',
        desc: 'Every solution is engineered from the client\'s value outcome backwards — not from a catalogue forward. We map requirements to the most cost-effective, compliant, and reliable supply path.',
    },
    {
        Icon: ChartLineUp,
        title: 'Integrated Operations',
        desc: 'Our 19 subsidiaries operate as one unified ecosystem. A single RFQ can draw on Railtech\'s technical expertise, Enterprises\' vendor network, Logistics\' delivery infrastructure, and Infotech\'s digital platform simultaneously.',
    },
    {
        Icon: Handshake,
        title: 'Vendor Partnership Model',
        desc: '7,500+ approved vendors are not just suppliers — they are partners. We invest in vendor development, quality audits, and capacity building to ensure consistent, scalable supply.',
    },
    {
        Icon: ShieldCheck,
        title: 'Zero Defect, Zero Default',
        desc: 'Our operating promise. Every product delivered meets specification. Every commitment is honoured. This is not a slogan — it is the foundation of every client relationship we build.',
    },
    {
        Icon: Truck,
        title: 'Pan-India Reach',
        desc: '5 regional hubs, 200+ specialised warehouses, and a last-mile delivery network covering 36 state headquarters and 2,000+ branch, plant, and service nodes across India.',
    },
    {
        Icon: Robot,
        title: 'Technology-First Delivery',
        desc: 'JiSHAbot AI, jigisha.store, jigisha.online, and 28+ digital properties power our procurement, vendor management, and client service operations — making us India\'s most digitally advanced industrial group.',
    },
];

const operatingModel = [
    { step: '01', title: 'Requirement Capture', desc: 'Client submits RFQ via portal, JiSHAbot, email, or direct contact. Requirement is logged, categorised, and routed to the relevant subsidiary.' },
    { step: '02', title: 'Sourcing & Matching', desc: 'Our procurement AI matches the requirement against 7,500+ approved vendors. RDSO compliance, quality certifications, and delivery timelines are verified.' },
    { step: '03', title: 'Quotation & Approval', desc: 'Competitive quotation submitted within 24 hours. Client approves. Purchase order raised against the approved vendor network.' },
    { step: '04', title: 'Quality Assurance', desc: 'Pre-dispatch inspection at vendor facility or Jigisha warehouse. RDSO-grade quality checks for railway and defence items.' },
    { step: '05', title: 'Logistics & Delivery', desc: 'Jigisha Logistics coordinates multimodal freight, customs (for imports), and last-mile delivery to site, depot, or plant.' },
    { step: '06', title: 'Post-Delivery Support', desc: 'AMC, ICBMRO, and BMRO teams provide ongoing maintenance, repair, and overhaul support. JiSHAbot handles post-sales queries 24×7.' },
];

export default function OurWayPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="How We Work"
                heading="Our Way — The Jigisha Operating Model"
                subtitle="Design-to-value thinking. Integrated operations. Technology-driven delivery. This is how we serve India's most demanding industrial clients."
                breadcrumbs={[{ label: 'About Us', href: '/about/our-group' }, { label: 'Our Way' }]}
            />

            {/* Six pillars */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Operating Principles</span>
                    <h2 className={styles.sectionHeading}>Six Pillars of the Jigisha Model</h2>
                    <div className={styles.cardGrid}>
                        {pillars.map(({ Icon, title, desc }) => (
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

            {/* Operating model steps */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>How We Deliver</span>
                    <h2 className={styles.sectionHeading}>From Requirement to Delivery — 6 Steps</h2>
                    <div className={styles.timeline}>
                        {operatingModel.map((step) => (
                            <div key={step.step} className={styles.timelineItem}>
                                <h3 className={styles.timelineHeading}>
                                    Step {step.step} — {step.title}
                                </h3>
                                <p className={styles.timelineBody}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="gold"
                heading="Ready to experience The Jigisha Way?"
                body="Submit your requirement and our team will respond within 24 hours."
                primaryHref="/products/rfq"
                primaryLabel="Submit RFQ"
                secondaryHref="/contact"
                secondaryLabel="Talk to Our Team"
            />
        </div>
    );
}
