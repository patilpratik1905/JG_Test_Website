import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import { ShieldCheck, ArrowLeft } from '@phosphor-icons/react/dist/ssr';
import styles from '../../services.module.css';
import servicesData from '@/lib/data/services.json';

interface SubService {
    slug: string;
    title: string;
    description: string;
}

interface ServiceEntry {
    id: string;
    slug: string;
    title: string;
    description: string;
    subServices?: SubService[];
}

/* ─── Detailed content per sub-service ─── */
const subServiceContent: Record<string, {
    eyebrow: string;
    offerings: string[];
    highlights: { label: string; value: string }[];
    bodyExtra?: string;
}> = {
    'rolling-stock': {
        eyebrow: 'Rolling Stock',
        offerings: [
            'Loco ICBMRO — Diesel & Electric (WAP, WAG, WDP series)',
            'LHB & ICF Coach overhaul — bogies, couplers, brake systems',
            'Freight wagon ICBMRO — BOXN, BCNA, BTPN series',
            'Bogie overhaul — side frames, bolsters, springs, axle boxes',
            'Coupler & draft gear inspection and replacement',
            'Brake system testing and certification',
            'RDSO-approved spares supply for all rolling stock categories',
        ],
        highlights: [
            { label: 'Compliance', value: 'RDSO Approved' },
            { label: 'Coverage', value: 'All Railway Zones' },
            { label: 'Response', value: '24×7 Support' },
            { label: 'Delivery', value: 'Pan-India' },
        ],
        bodyExtra: 'All rolling stock ICBMRO work is executed by certified railway engineers with RDSO-approved processes. Spares are sourced exclusively from our vetted vendor network with full traceability documentation.',
    },
    'production-maintenance': {
        eyebrow: 'PMU Support',
        offerings: [
            'Technical manpower supply for Production Units (ICF, RCF, MCF, BCF)',
            'Maintenance Depot support — skilled technicians and engineers',
            'Tooling and fixture supply for production lines',
            'Consumables and MRO supply for workshop operations',
            'Quality inspection support and documentation',
            'Training and skill development for depot staff',
            'RDSO-approved component supply for production lines',
        ],
        highlights: [
            { label: 'Units Served', value: 'ICF, RCF, MCF, BCF' },
            { label: 'Manpower', value: 'Certified Engineers' },
            { label: 'Compliance', value: 'RDSO Standards' },
            { label: 'Support', value: 'On-Site & Remote' },
        ],
        bodyExtra: 'Jigisha Group supports Indian Railways Production Units with a combination of skilled manpower, RDSO-approved tooling, and just-in-time component supply — reducing production downtime and improving throughput.',
    },
    'signaling-telecom': {
        eyebrow: 'S&T Systems',
        offerings: [
            'Electronic Interlocking (EI) system supply and installation',
            'Relay-based interlocking maintenance and upgrades',
            'SCADA systems for railway operations',
            'Optical Fibre Cable (OFC) laying and splicing',
            'Telecom equipment — MTRC, QUAD, VHF/UHF systems',
            'Level crossing gate equipment and automation',
            'Train detection systems — axle counters, track circuits',
            'KAVACH integration and testing support',
        ],
        highlights: [
            { label: 'Compliance', value: 'RDSO/SPN/TC' },
            { label: 'Systems', value: 'EI, Relay, SCADA' },
            { label: 'Coverage', value: 'All Zones' },
            { label: 'Certification', value: 'RDSO Approved' },
        ],
        bodyExtra: 'Our S&T team includes engineers with deep expertise in both legacy relay-based systems and modern electronic interlocking. All work is executed in compliance with RDSO signaling specifications and Railway Board circulars.',
    },
    'ohe-electrical': {
        eyebrow: 'OHE & Electrical',
        offerings: [
            'OHE SITC — 25kV AC traction overhead equipment',
            'Dropper clamps, registration arms, feeder ears supply',
            'Mast and portal structure erection',
            'Traction substation equipment supply and installation',
            'Auto Transformer (AT) feeding system works',
            'Section insulators, neutral sections, and overlap equipment',
            'OHE maintenance and emergency restoration',
            'RDSO-approved OHE component supply',
        ],
        highlights: [
            { label: 'Voltage', value: '25kV AC Traction' },
            { label: 'Compliance', value: 'RDSO/PE/SPEC/TI' },
            { label: 'Coverage', value: 'BG & MG Lines' },
            { label: 'Support', value: '24×7 Emergency' },
        ],
        bodyExtra: 'Jigisha Railtech is a registered supplier of RDSO-approved OHE components and executes OHE SITC contracts across Indian Railways electrification projects. Our OHE teams are experienced in both new construction and maintenance of existing traction infrastructure.',
    },
    'station-electrification': {
        eyebrow: 'Station Electrification',
        offerings: [
            'Complete station electrical package — LT/HT distribution',
            'LED lighting systems for platforms, concourses, and yards',
            'Solar power integration for station energy needs',
            'Smart energy management systems (SCADA/BMS)',
            'Escalator and lift electrical works',
            'CCTV, PA, and passenger information systems',
            'Fire detection and suppression systems',
            'EV charging infrastructure for station premises',
        ],
        highlights: [
            { label: 'Energy', value: 'Solar + Grid Hybrid' },
            { label: 'Lighting', value: 'LED (IP66 Rated)' },
            { label: 'Smart', value: 'BMS/SCADA Ready' },
            { label: 'Compliance', value: 'CEA Regulations' },
        ],
        bodyExtra: 'Our station electrification packages are designed for energy efficiency and long-term reliability. We integrate solar generation, LED lighting, and smart energy management to reduce station operating costs while meeting all Railway Board specifications.',
    },
    'kawach-gati-shakti': {
        eyebrow: 'KAWACH & Gati Shakti',
        offerings: [
            'KAWACH Automatic Train Protection (ATP) system components',
            'Trackside KAVACH antenna units and balises',
            'Onboard KAVACH equipment supply and installation',
            'Gati Shakti smart railway infrastructure components',
            'RFID-based asset tracking systems',
            'IoT sensors for real-time track and asset monitoring',
            'Integration support with existing signaling systems',
            'Testing and commissioning support for KAVACH deployments',
        ],
        highlights: [
            { label: 'System', value: 'KAVACH ATP' },
            { label: 'Compliance', value: 'RDSO/SPN/TC/0001' },
            { label: 'Integration', value: 'EI & Relay Systems' },
            { label: 'Support', value: 'T&C Assistance' },
        ],
        bodyExtra: 'Jigisha Railtech is actively supporting Indian Railways\' KAVACH rollout — supplying certified trackside and onboard components, providing integration engineering support, and assisting with testing and commissioning at project sites across India.',
    },
    'track-machines-spart': {
        eyebrow: 'Track Machines & SPART',
        offerings: [
            'Track Maintenance Machines (TMM) — supply and AMC',
            'Ballast Cleaning Machines (BCM) maintenance',
            'Tamping Machine spare parts and overhaul',
            'Tower Wagon supply, maintenance, and ICBMRO',
            'SPART (Self-Propelled Accident Relief Train) equipment',
            'On-Track Machines (OTM) spare parts supply',
            'Track geometry measurement equipment',
            'Rail grinding and ultrasonic testing equipment',
        ],
        highlights: [
            { label: 'Machines', value: 'TMM, BCM, OTM' },
            { label: 'Service', value: 'Supply + AMC' },
            { label: 'Compliance', value: 'RDSO Approved' },
            { label: 'Coverage', value: 'All Zones' },
        ],
        bodyExtra: 'Track maintenance machines are among the most critical assets in the Indian Railways fleet. Jigisha Group provides RDSO-approved spare parts, AMC services, and ICBMRO support for the full range of on-track machines — ensuring maximum availability for track maintenance operations.',
    },
};

/* ─── Static params ─── */
export async function generateStaticParams() {
    const railwayService = (servicesData as ServiceEntry[]).find(s => s.slug === 'railways');
    return (railwayService?.subServices ?? []).map(sub => ({ sub: sub.slug }));
}

/* ─── Metadata ─── */
export async function generateMetadata(
    { params }: { params: Promise<{ sub: string }> }
): Promise<Metadata> {
    const { sub } = await params;
    const railwayService = (servicesData as ServiceEntry[]).find(s => s.slug === 'railways');
    const subService = railwayService?.subServices?.find(s => s.slug === sub);
    if (!subService) return { title: 'Not Found | Jigisha Group' };
    return {
        title: `${subService.title} | Railway Services | Jigisha Group`,
        description: subService.description,
    };
}

/* ─── Page ─── */
export default async function RailwaySubServicePage(
    { params }: { params: Promise<{ sub: string }> }
) {
    const { sub } = await params;
    const railwayService = (servicesData as ServiceEntry[]).find(s => s.slug === 'railways');
    const subService = railwayService?.subServices?.find(s => s.slug === sub);

    if (!subService) notFound();

    const content = subServiceContent[sub];

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow={content?.eyebrow ?? 'Railway Services'}
                heading={subService.title}
                subtitle={subService.description}
                breadcrumbs={[
                    { label: 'Services', href: '/services' },
                    { label: 'Indian Railways', href: '/services/railways' },
                    { label: subService.title },
                ]}
            />

            {/* Main content */}
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Scope of Services</span>
                            <h2 className={styles.sectionHeading}>What We Deliver</h2>
                            {content?.bodyExtra && (
                                <p className={styles.sectionBody}>{content.bodyExtra}</p>
                            )}
                            <ul className={styles.offeringList}>
                                {(content?.offerings ?? []).map((item) => (
                                    <li key={item} className={styles.offeringItem}>
                                        <ShieldCheck size={20} weight="duotone" className={styles.offeringIcon} />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Highlights sidebar */}
                        <div>
                            {content?.highlights && (
                                <div style={{
                                    background: 'var(--color-primary-800)',
                                    borderRadius: 'var(--radius-lg)',
                                    padding: 'var(--space-6)',
                                    marginBottom: 'var(--space-6)',
                                }}>
                                    <h3 style={{ fontSize: 'var(--text-label-lg)', fontWeight: 700, color: 'var(--color-accent-300)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-5)', paddingBottom: 'var(--space-3)', borderBottom: '2px solid var(--color-accent-500)' }}>
                                        Key Facts
                                    </h3>
                                    <dl style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                        {content.highlights.map((h) => (
                                            <div key={h.label}>
                                                <dt style={{ fontSize: 'var(--text-label-sm)', color: 'rgba(255,255,255,0.50)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>
                                                    {h.label}
                                                </dt>
                                                <dd style={{ fontSize: 'var(--text-heading-sm)', color: '#ffffff', fontWeight: 700 }}>
                                                    {h.value}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            )}

                            {/* Other sub-services nav */}
                            <div style={{ background: 'var(--color-neutral-050)', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)' }}>
                                <h3 style={{ fontSize: 'var(--text-label-lg)', fontWeight: 700, color: 'var(--color-neutral-900)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-4)', paddingBottom: 'var(--space-3)', borderBottom: '2px solid var(--color-accent-500)' }}>
                                    Other Railway Services
                                </h3>
                                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                                    {(railwayService?.subServices ?? [])
                                        .filter(s => s.slug !== sub)
                                        .map(s => (
                                            <li key={s.slug}>
                                                <Link
                                                    href={`/services/railways/${s.slug}`}
                                                    style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-primary-600)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) 0', borderBottom: '1px solid var(--color-neutral-200)' }}
                                                >
                                                    <span style={{ color: 'var(--color-accent-500)', fontWeight: 700 }}>→</span>
                                                    {s.title}
                                                </Link>
                                            </li>
                                        ))}
                                </ul>
                                <Link
                                    href="/services/railways"
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-4)', fontSize: 'var(--text-label-sm)', color: 'var(--color-primary-600)', fontWeight: 600, textDecoration: 'none' }}
                                >
                                    <ArrowLeft size={14} weight="bold" aria-hidden="true" />
                                    All Railway Services
                                </Link>
                            </div>
                        </div>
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
