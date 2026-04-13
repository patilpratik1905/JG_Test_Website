import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Card from '@/components/ui/Card';
import styles from '../services.module.css';
import { BuildingOffice, Wrench, Desktop } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Commercial Services | Jigisha Group',
    description: 'Facility management, commercial fit-outs, and IT infrastructure services for corporate offices, industrial campuses, and institutional buildings.',
};

const services = [
    {
        Icon: BuildingOffice,
        title: 'Facility Management (FM)',
        desc: 'Integrated FM services for industrial plants, commercial offices, and institutional campuses. Housekeeping, security, HVAC maintenance, electrical upkeep, and manpower deployment.',
        offerings: [
            'Housekeeping & Janitorial Services',
            'Security & Access Control',
            'HVAC & Electrical Maintenance',
            'Landscaping & Pest Control',
            'Manpower Deployment',
        ],
    },
    {
        Icon: Wrench,
        title: 'Office Fit-Outs',
        desc: 'Turnkey commercial interior fit-outs for corporate offices, co-working spaces, and institutional buildings. From design to handover — furniture, electrical, IT, and branding.',
        offerings: [
            'Interior Design & Space Planning',
            'Modular Furniture & Workstations',
            'Electrical & Lighting Installation',
            'IT Infrastructure & Cabling',
            'Branding & Signage',
        ],
    },
    {
        Icon: Desktop,
        title: 'IT Infrastructure',
        desc: 'Structured cabling, server rooms, network infrastructure, and IT fit-outs for commercial and industrial sites. Managed by Jigisha Infotech with full cybersecurity compliance.',
        offerings: [
            'Structured Cabling (Cat6/Cat6A)',
            'Server Room Setup & Cooling',
            'Network Infrastructure (Switches, Routers)',
            'CCTV & Access Control Integration',
            'IT AMC & Support',
        ],
    },
];

export default function CommercialServicesPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Commercial Services"
                heading="Facility Management, Fit-Outs & IT Infrastructure"
                subtitle="Jigisha Industrial Services provides comprehensive commercial services for corporate offices, industrial campuses, and institutional buildings across India."
                breadcrumbs={[{ label: 'Services', href: '/services' }, { label: 'Commercial Services' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Service Portfolio</span>
                    <h2 className={styles.sectionHeading}>Three Core Commercial Services</h2>
                    <div className={styles.featureGrid}>
                        {services.map(({ Icon, title, desc, offerings }) => (
                            <Card
                                key={title}
                                variant="feature"
                                icon={<Icon size={32} weight="duotone" />}
                                heading={title}
                                body={desc}
                                footer={
                                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                                        {offerings.map((item) => (
                                            <li key={item} style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)', display: 'flex', gap: 'var(--space-2)' }}>
                                                <span style={{ color: 'var(--color-accent-500)', fontWeight: 700 }}>·</span> {item}
                                            </li>
                                        ))}
                                    </ul>
                                }
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Why Jigisha for Commercial?</span>
                            <h2 className={styles.sectionHeading}>Industrial-Grade Service for Commercial Spaces</h2>
                            <p className={styles.sectionBody}>
                                Most facility management companies come from the hospitality or retail sector. Jigisha Industrial Services comes from the industrial sector — where uptime is non-negotiable, quality is audited, and accountability is contractual.
                            </p>
                            <p className={styles.sectionBody}>
                                We bring the same rigour, the same SLA discipline, and the same vendor quality standards to commercial FM that we bring to railway depot management and industrial plant operations.
                            </p>
                        </div>
                        <div className={styles.imageBlock} aria-hidden="true">🏢</div>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Need Commercial Services?"
                body="Contact Jigisha Industrial Services for FM, fit-outs, or IT infrastructure proposals."
                primaryHref="/contact"
                primaryLabel="Request Proposal"
                secondaryHref="/group/subsidiaries/jigisha-industrial-services"
                secondaryLabel="About Industrial Services"
            />
        </div>
    );
}
