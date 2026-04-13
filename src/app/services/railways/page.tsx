import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import { ShieldCheck, ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../services.module.css';
import servicesData from '@/lib/data/services.json';

export const metadata: Metadata = {
    title: 'Services for Indian Railways | Jigisha Group',
    description: 'Jigisha Railtech provides RDSO-compliant EPC, ICBMRO, KAWACH, OHE, and S&T solutions for the Indian Railways network across all zones.',
};

const trustSignals = [
    'RDSO Compliant Supply Chain',
    'GeM & IREPS Registered',
    'All Railway Zones Covered',
    '24×7 Operations Support',
    'KAWACH Certified',
];

const railwayService = (servicesData as { slug: string; subServices?: { slug: string; title: string; description: string }[] }[])
    .find(s => s.slug === 'railways');

export default function RailwaysServicePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Flagship Service"
                heading="Services for Indian Railways"
                subtitle="Jigisha Railtech is a primary partner to the Indian Railways — delivering RDSO-compliant engineering, procurement, ICBMRO, and maintenance services across the national rail network."
                breadcrumbs={[{ label: 'Services', href: '/services' }, { label: 'Indian Railways' }]}
            />

            {/* Trust signals */}
            <div style={{ background: 'var(--color-primary-800)', padding: 'var(--space-4) 0' }}>
                <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--gutter-mobile)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' }}>
                    {trustSignals.map((signal) => (
                        <Badge key={signal} variant="dark" size="sm" dot>
                            {signal}
                        </Badge>
                    ))}
                </div>
            </div>

            {/* Overview */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Core Capabilities</span>
                            <h2 className={styles.sectionHeading}>Propelling the Lifeline of the Nation</h2>
                            <p className={styles.sectionBody}>
                                The Indian Railways network demands absolute reliability. Jigisha Group supports this extensive infrastructure through end-to-end component supply, specialised ICBMRO for rolling stock, and turnkey execution of signaling, OHE, and electrification projects.
                            </p>
                            <p className={styles.sectionBody}>
                                Through Jigisha Railtech Pvt Ltd, we serve all Railway Zones, Production Units, and Maintenance Depots — with RDSO-approved processes, certified engineers, and a 7,500+ vendor network backing every delivery.
                            </p>
                            <ul className={styles.offeringList}>
                                {['Loco & Coach ICBMRO — all rolling stock categories', 'OHE SITC — 25kV AC traction systems', 'KAWACH ATP system supply & integration', 'S&T systems — EI, relay, SCADA', 'Station electrification & smart energy', 'Track machines, tower wagons & SPART'].map((item) => (
                                    <li key={item} className={styles.offeringItem}>
                                        <ShieldCheck size={20} weight="duotone" className={styles.offeringIcon} />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.imageBlock} aria-hidden="true">🚂</div>
                    </div>
                </div>
            </section>

            {/* 7 sub-services grid */}
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Service Domains</span>
                    <h2 className={styles.sectionHeading}>Seven Specialised Railway Service Domains</h2>
                    <div className={styles.featureGrid}>
                        {(railwayService?.subServices ?? []).map((sub) => (
                            <Link
                                key={sub.slug}
                                href={`/services/railways/${sub.slug}`}
                                className={styles.featureCard}
                                style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
                            >
                                <h3 className={styles.featureTitle}>{sub.title}</h3>
                                <p className={styles.featureDesc} style={{ flex: 1 }}>{sub.description}</p>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', marginTop: 'var(--space-4)', fontSize: 'var(--text-label-md)', fontWeight: 700, color: 'var(--color-accent-500)' }}>
                                    Explore <ArrowRight size={14} weight="bold" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Discuss a Railway Project?"
                body="Contact Jigisha Railtech for tenders, EPC partnerships, or complex procurement requirements."
                primaryHref="/products/rfq"
                primaryLabel="Submit RFQ"
                secondaryHref="/contact"
                secondaryLabel="Contact Railtech"
            />
        </div>
    );
}
