import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../careers.module.css';

export const metadata: Metadata = {
    title: 'Career Streams | Careers | Jigisha Group',
    description: '12 career domain tracks at Jigisha Group — from Railways & Metro to Technology, Finance, and Agro-Pharma.',
};

const streams = [
    { slug: 'engineering-technology', icon: '⚙️', title: 'Engineering & Technology', desc: 'Mechanical, electrical, civil, and systems engineering roles across all subsidiaries.' },
    { slug: 'railways-metro', icon: '🚂', title: 'Railways & Metro', desc: 'Specialist roles in OHE, S&T, ICBMRO, KAWACH, and rolling stock for Jigisha Railtech.' },
    { slug: 'installation-services', icon: '🔧', title: 'Installation & Services', desc: 'SITC, AMC, BMRO, and facility management field roles across India.' },
    { slug: 'supply-chain-procurement', icon: '📦', title: 'Supply Chain & Procurement', desc: 'Vendor management, sourcing, logistics, and procurement operations.' },
    { slug: 'industrial-sales-marketing', icon: '📈', title: 'Industrial Sales & Marketing', desc: 'B2B sales, key account management, and industrial marketing roles.' },
    { slug: 'operations-admin', icon: '🏢', title: 'Operations & Admin', desc: 'Operations management, HR, administration, and compliance roles.' },
    { slug: 'technology-innovation', icon: '💻', title: 'Technology & Innovation', desc: 'Software development, AI/ML, IoT, and digital product roles at Jigisha Infotech.' },
    { slug: 'defence-aerospace', icon: '🛡️', title: 'Defence & Aerospace', desc: 'Precision manufacturing, defence supply chain, and aerospace component roles.' },
    { slug: 'agro-pharma', icon: '🌾', title: 'Agro & Pharma', desc: 'Agricultural inputs, FPO channel, pharma supply chain, and healthcare roles.' },
    { slug: 'media-communications', icon: '📰', title: 'Media & Communications', desc: 'Content, journalism, PR, digital marketing, and media production roles.' },
    { slug: 'finance-legal', icon: '💰', title: 'Finance & Legal', desc: 'Accounts, trade finance, risk advisory, compliance, and legal roles.' },
    { slug: 'internships-trainees', icon: '🎓', title: 'Internships & Trainees', desc: 'GET, MBA intern, summer intern, and graduate trainee programmes.' },
];

export default function CareerStreamsPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Career Domains"
                heading="12 Career Streams"
                subtitle="Jigisha Group offers structured career paths across 12 industrial domains. Find your stream and build a career that matters."
                breadcrumbs={[{ label: 'Careers', href: '/careers/life-at-jigisha' }, { label: 'Career Streams' }]}
            />
            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.benefitGrid}>
                        {streams.map(s => (
                            <Link key={s.slug} href={`/careers/openings?stream=${s.slug}`} className={styles.benefitCard} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', textAlign: 'left' }}>
                                <div className={styles.benefitIcon} aria-hidden="true">{s.icon}</div>
                                <h3 style={{ fontSize: 'var(--text-heading-sm)', color: 'var(--color-primary-800)', fontWeight: 700 }}>{s.title}</h3>
                                <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)', lineHeight: 1.6, flex: 1 }}>{s.desc}</p>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--text-label-sm)', fontWeight: 700, color: 'var(--color-accent-500)' }}>
                                    View Roles <ArrowRight size={12} weight="bold" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <CTAStrip variant="navy" heading="Ready to apply?" body="Browse all open roles across every career stream." primaryHref="/careers/openings" primaryLabel="View All Openings" secondaryHref="/careers/apply" secondaryLabel="Apply Now" />
        </div>
    );
}
