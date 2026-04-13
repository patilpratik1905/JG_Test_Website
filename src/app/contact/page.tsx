import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import ContactForm from '@/components/forms/ContactForm';
import { MapPin, Phone, Envelope } from '@phosphor-icons/react/dist/ssr';
import styles from '../about/about.module.css'; // Reuse about styles for structure
import contactData from '@/lib/data/contact.json';

export const metadata: Metadata = {
    title: 'Contact Us | Jigisha Group Headquarters',
    description: 'Get in touch with Jigisha Group. Corporate Headquarters in Bhopal, Registered Office in Ahmedabad, and 5 Regional Hubs across India.',
};

export default function ContactPage() {
    const { corporate, registered, email, phone } = contactData;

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
                            <h2 className={styles.sectionHeading} style={{ marginBottom: 'var(--space-6)' }}>Reach The Core Team</h2>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                                {/* Email & Phone */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)' }}>
                                    <div>
                                        <h3 style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-neutral-500)', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>Central Helpdesk</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-heading-sm)', color: 'var(--color-primary-800)', fontWeight: 600 }}>
                                            <Phone size={24} weight="duotone" /> {phone.general}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-neutral-500)', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>Email Address</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-heading-sm)', color: 'var(--color-primary-800)', fontWeight: 600 }}>
                                            <Envelope size={24} weight="duotone" /> {email.info}
                                        </div>
                                    </div>
                                </div>

                                {/* HQ Address */}
                                <div style={{ padding: 'var(--space-6)', background: '#fff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)' }}>
                                    <h3 style={{ fontSize: 'var(--text-heading-sm)', color: 'var(--color-neutral-900)', marginBottom: 'var(--space-2)' }}>Corporate Headquarters (Bhopal)</h3>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', color: 'var(--color-neutral-700)', lineHeight: 1.6 }}>
                                        <MapPin size={24} weight="fill" color="var(--color-accent-500)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                        <address style={{ fontStyle: 'normal' }}>
                                            {corporate.name}<br />
                                            {corporate.addressLine1},<br />
                                            {corporate.city}, {corporate.state} - {corporate.pinCode}<br />
                                            {corporate.country}
                                        </address>
                                    </div>
                                </div>

                                {/* RO Address */}
                                <div style={{ padding: 'var(--space-6)', background: '#fff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)' }}>
                                    <h3 style={{ fontSize: 'var(--text-heading-sm)', color: 'var(--color-neutral-900)', marginBottom: 'var(--space-2)' }}>Registered Office (Ahmedabad)</h3>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', color: 'var(--color-neutral-700)', lineHeight: 1.6 }}>
                                        <MapPin size={24} weight="fill" color="var(--color-accent-500)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                        <address style={{ fontStyle: 'normal' }}>
                                            {registered.name}<br />
                                            {registered.addressLine1},<br />
                                            {registered.city}, {registered.state} - {registered.pinCode}<br />
                                            {registered.country}
                                        </address>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Right: Contact Form */}
                        <div>
                            <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', boxShadow: 'var(--shadow-xl)', border: '1px solid var(--color-neutral-200)' }}>
                                <h3 style={{ fontSize: 'var(--text-heading-md)', color: 'var(--color-primary-800)', marginBottom: 'var(--space-2)' }}>Send us a message</h3>
                                <p style={{ color: 'var(--color-neutral-600)', marginBottom: 'var(--space-6)' }}>Use the form below for general inquiries. For technical procurement, please use our <a href="/products/rfq" style={{ color: 'var(--color-accent-600)', fontWeight: 600 }}>RFQ Form</a>.</p>
                                <ContactForm />
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
