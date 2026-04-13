import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Card from '@/components/ui/Card';
import { Train, Subway, Factory, Wrench, BuildingOffice, ShieldCheck } from '@phosphor-icons/react/dist/ssr';
import styles from './services.module.css';

export const metadata: Metadata = {
    title: 'Our Services | Jigisha Group',
    description: 'Complete industrial service portfolio: Railways, Metro, Industrial EPC, ICBMRO, and AMC contracts.',
};

const serviceIndices = [
    {
        href: '/services/railways',
        eyebrow: 'Flagship Service',
        heading: 'Services for Indian Railways',
        body: 'Complete railway infrastructure solutions including ICBMRO for coaches, wagons & locos, OHE SITC, and KAWACH.',
        icon: <Train size={28} weight="duotone" />,
        cta: 'Explore Service',
    },
    {
        href: '/services/metro',
        eyebrow: 'Metro Rail',
        heading: 'Metro Rail Services',
        body: 'End-to-end metro rail suite — rolling stock ICBMRO, E&M systems, AFC, and station electrification.',
        icon: <Subway size={28} weight="duotone" />,
        cta: 'Explore Service',
    },
    {
        href: '/services/industrial',
        eyebrow: 'Industrial',
        heading: 'Industrial Services',
        body: 'CNC machining, precision fabrication, MRO, and manufacturing support for OEMs and MSMEs.',
        icon: <Factory size={28} weight="duotone" />,
        cta: 'Explore Service',
    },
    {
        href: '/services/icbmro',
        eyebrow: 'Specialist Service',
        heading: 'ICBMRO Operations',
        body: 'Inspection, Condition-Based Monitoring, Repair & Overhaul for critical industrial assets.',
        icon: <Wrench size={28} weight="duotone" />,
        cta: 'Explore Service',
    },
    {
        href: '/services/epc',
        eyebrow: 'Projects',
        heading: 'EPC Projects',
        body: 'Full Engineering, Procurement & Construction for stations, depots, and industrial plants.',
        icon: <BuildingOffice size={28} weight="duotone" />,
        cta: 'Explore Service',
    },
    {
        href: '/services/amc',
        eyebrow: 'Long-Term Contracts',
        heading: 'AMC Contracts',
        body: 'Annual Maintenance Contracts for continuous performance of railway and industrial plant operations.',
        icon: <ShieldCheck size={28} weight="duotone" />,
        cta: 'Explore Service',
    },
];

export default function ServicesPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Our Services"
                heading="Complete Industrial Service Portfolio"
                subtitle="From inspection and maintenance to turnkey EPC projects — Jigisha Group delivers end-to-end industrial services across every lifecycle stage."
                breadcrumbs={[{ label: 'Services' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.indexGrid}>
                        {serviceIndices.map((service) => (
                            <Card
                                key={service.href}
                                variant="standard"
                                href={service.href}
                                eyebrow={service.eyebrow}
                                heading={service.heading}
                                body={service.body}
                                icon={service.icon}
                                cta={service.cta}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="gold"
                heading="Looking for Industrial Products?"
                body="Browse our 3 million+ product catalogue across 500+ categories."
                primaryHref="/products"
                primaryLabel="View Catalogue"
                secondaryHref="/products/rfq"
                secondaryLabel="Submit RFQ"
            />
        </div>
    );
}
