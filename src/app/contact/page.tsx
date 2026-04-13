import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import ContactForm from '@/components/forms/ContactForm';
import CTAStrip from '@/components/sections/CTAStrip';
import { MapPin, Phone, Envelope, WhatsappLogo } from '@phosphor-icons/react/dist/ssr';
import styles from '../about/about.module.css';
import contactData from '@/lib/data/contact.json';

export const metadata: Metadata = {
    title: 'Contact Us | Jigisha Group Headquarters',
    description: 'Get in touch with Jigisha Group. Corporate Headquarters in Bhopal, Registered Office in Ahmedabad, and 5 Regional Hubs across India.',
};

export default function ContactPage() {
    const { groupHQ, registeredOffice, primary } = contactData;

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Get In Touch"
                heading="Contact Jigisha Group"
                subtitle="Our national desk operates 24×7. Whether you're a buyer, vendor, or project partner, our team is ready to support you."
                breadcrumbs={[{ label: 'Contact Us' }]}
            />

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>

                        {/* Left: Contact Info */}
                        <div>
                            <span className={styles.sectionEyebrow}>Headquarters</span>
                            <h2 className={styles.sectionHeading} style={{ marginBottom: 'var(--space-6)' }}>
                                Reach The Core Team
                            </h2>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>

                                {/* Phone & Email */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)' }}>
                                    <div>
                                        <h3 style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-neutral-500)', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>
                                            Central Helpdesk
                                        </h3>
                                        <a
                                            href={`tel:${primary.phone.replace(/\s/g, '')}`}
                                            style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-heading-sm)', color: 'var(--color-primary-800)', fontWeight: 600, textDecoration: 'none' }}
                                        >
                                            <Phone size={22} weight="duotone" aria-hidden="true" />
                                            {primary.phone}
                                        </a>
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-neutral-500)', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>
                                            Email
                                        </h3>
                                        <a
                                            href={`mailto:${primary.email}`}
                                            style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-heading-sm)', color: 'var(--color-primary-800)', fontWeight: 600, textDecoration: 'none' }}
                                        >
                                            <Envelope size={22} weight="duotone" aria-hidden="true" />
                                            {primary.email}
                                        </a>
                                    </div>
                                </div>

                                {/* WhatsApp */}
                                <a
                                    href={`https://wa.me/${primary.whatsapp.replace(/\s|\+/g, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: '10px 20px', background: '#25D366', color: '#ffffff', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: 'var(--text-label-lg)', textDecoration: 'none', alignSelf: 'flex-start' }}
                                >
                                    <WhatsappLogo size={20} aria-hidden="true" />
                                    WhatsApp Us — {primary.whatsapp}
                                </a>

                                {/* HQ Address */}
                                <div style={{ padding: 'var(--space-6)', background: '#fff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)' }}>
                                    <h3 style={{ fontSize: 'var(--text-heading-sm)', color: 'var(--color-neutral-900)', marginBottom: 'var(--space-3)' }}>
                                        {groupHQ.name}
                                    </h3>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', color: 'var(--color-neutral-700)', lineHeight: 1.7 }}>
                                        <MapPin size={20} weight="fill" color="var(--color-accent-500)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                                        <address style={{ fontStyle: 'normal' }}>{groupHQ.address}</address>
                                    </div>
                                    {groupHQ.phone.length > 0 && (
                                        <div style={{ marginTop: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                                            {groupHQ.phone.map(p => (
                                                <a key={p} href={`tel:${p.replace(/\s/g, '')}`} style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-primary-600)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                                    <Phone size={14} aria-hidden="true" /> {p}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${groupHQ.mapQuery.replace(/\s/g, '+')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', marginTop: 'var(--space-3)', fontSize: 'var(--text-label-sm)', color: 'var(--color-primary-600)', fontWeight: 600, textDecoration: 'none' }}
                                    >
                                        Open in Google Maps →
                                    </a>
                                </div>

                                {/* Registered Office */}
                                <div style={{ padding: 'var(--space-6)', background: '#fff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)' }}>
                                    <h3 style={{ fontSize: 'var(--text-heading-sm)', color: 'var(--color-neutral-900)', marginBottom: 'var(--space-3)' }}>
                                        {registeredOffice.name}
                                    </h3>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', color: 'var(--color-neutral-700)', lineHeight: 1.7 }}>
                                        <MapPin size={20} weight="fill" color="var(--color-accent-500)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                                        <address style={{ fontStyle: 'normal' }}>{registeredOffice.address}</address>
                                    </div>
                                </div>

                                {/* Other offices link */}
                                <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                                    <Link href="/contact/bhopal-hq" style={{ fontSize: 'var(--text-label-md)', color: 'var(--color-primary-600)', fontWeight: 600, textDecoration: 'none' }}>
                                        HQ Details →
                                    </Link>
                                    <Link href="/contact/regional" style={{ fontSize: 'var(--text-label-md)', color: 'var(--color-primary-600)', fontWeight: 600, textDecoration: 'none' }}>
                                        Regional Hubs →
                                    </Link>
                                    <Link href="/contact/ahmedabad" style={{ fontSize: 'var(--text-label-md)', color: 'var(--color-primary-600)', fontWeight: 600, textDecoration: 'none' }}>
                                        Ahmedabad Office →
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Right: Contact Form */}
                        <div>
                            <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', boxShadow: 'var(--shadow-xl)', border: '1px solid var(--color-neutral-200)' }}>
                                <h3 style={{ fontSize: 'var(--text-heading-md)', color: 'var(--color-primary-800)', marginBottom: 'var(--space-2)' }}>
                                    Send us a message
                                </h3>
                                <p style={{ color: 'var(--color-neutral-600)', marginBottom: 'var(--space-6)' }}>
                                    For technical procurement, use our{' '}
                                    <Link href="/products/rfq" style={{ color: 'var(--color-accent-500)', fontWeight: 600 }}>
                                        RFQ Form
                                    </Link>.
                                </p>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Need immediate support?"
                body="Our helpdesk is available 24×7 — call, WhatsApp, or email us anytime."
                primaryHref="tel:+918989167888"
                primaryLabel="Call +91 8989167888"
                secondaryHref="https://wa.me/918989167888"
                secondaryLabel="WhatsApp Us"
            />
        </div>
    );
}
