import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import { Phone, Envelope, MapPin, WhatsappLogo, ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from '../contact.module.css';
import contactData from '@/lib/data/contact.json';

/* ─── Office data map ─── */
interface OfficeData {
    slug: string;
    label: string;
    name: string;
    address: string;
    phones: string[];
    email: string;
    mapQuery: string;
    description: string;
}

const offices: OfficeData[] = [
    {
        slug: 'bhopal-hq',
        label: 'Group Headquarters',
        name: 'Jigisha Enterprises — Group HQ',
        address: 'F 904, 10th Floor, Rachna Tower, Rachna Nagar, Bhopal, Madhya Pradesh — 462023',
        phones: ['+91 755 299 4135', '+91 755 299 4094', '+91 8989167888'],
        email: 'info@jigisha.co.in',
        mapQuery: 'Rachna+Tower+Rachna+Nagar+Bhopal',
        description: 'The Group Headquarters in Bhopal is the nerve centre of Jigisha Group\'s operations — housing the leadership team, central procurement desk, HR, finance, and the JiSHAbot operations centre.',
    },
    {
        slug: 'ahmedabad',
        label: 'Registered Office',
        name: 'Jigisha Enterprises — Registered Office',
        address: '923, 9th Floor, I Square Corporate Park, Science City Road, Sola, Ahmedabad, Gujarat — 380060',
        phones: ['+91 8989167888'],
        email: 'info@jigisha.in',
        mapQuery: 'I+Square+Corporate+Park+Science+City+Road+Ahmedabad',
        description: 'The Registered Office in Ahmedabad serves as the statutory registered address of Jigisha Enterprises and handles western India operations, vendor relations, and international trade coordination.',
    },
    {
        slug: 'bhanpur-works',
        label: 'Works / Manufacturing Plant',
        name: 'Jigisha Industries — Bhanpur Works',
        address: 'Plot No. 2 & 3, Radhe Dham, Gram Khejda Baramad, Bhanpur, Bhopal, Madhya Pradesh — 462023',
        phones: ['+91 8989167888'],
        email: 'info@jigisha.in',
        mapQuery: 'Bhanpur+Bhopal+Madhya+Pradesh',
        description: 'The Bhanpur Works is Jigisha Group\'s primary manufacturing and warehousing facility — housing CNC machining, fabrication, quality inspection, and central warehouse operations.',
    },
    {
        slug: 'regional',
        label: 'Regional Hub Network',
        name: 'Pan-India Regional Hubs',
        address: 'West · Central · North · South · East — 5 Regional Hubs across India',
        phones: ['+91 8989167888'],
        email: 'info@jigisha.co.in',
        mapQuery: 'Bhopal+Madhya+Pradesh',
        description: 'Jigisha Group operates 5 regional hubs covering all major industrial cities across India — ensuring local support, faster delivery, and on-ground presence for clients and vendors.',
    },
    {
        slug: 'whatsapp',
        label: 'WhatsApp Support',
        name: 'WhatsApp — 24×7 Support',
        address: 'Available on WhatsApp — +91 8989167888',
        phones: ['+91 8989167888'],
        email: 'info@jigisha.co.in',
        mapQuery: '',
        description: 'Reach Jigisha Group instantly on WhatsApp. Our support team is available 24×7 for product enquiries, RFQ submissions, vendor queries, and general support.',
    },
    {
        slug: 'call',
        label: 'Click to Call',
        name: 'Central Helpdesk — Call Now',
        address: 'Available 24×7 — +91 8989167888',
        phones: ['+91 8989167888', '+91 755 299 4135'],
        email: 'info@jigisha.co.in',
        mapQuery: '',
        description: 'Call Jigisha Group\'s central helpdesk directly. Our team handles product enquiries, RFQ support, vendor queries, and general assistance round the clock.',
    },
];

export async function generateStaticParams() {
    return offices.map(o => ({ office: o.slug }));
}

export async function generateMetadata(
    { params }: { params: Promise<{ office: string }> }
): Promise<Metadata> {
    const { office } = await params;
    const data = offices.find(o => o.slug === office);
    if (!data) return { title: 'Not Found | Jigisha Group' };
    return {
        title: `${data.name} | Contact | Jigisha Group`,
        description: data.description,
    };
}

export default async function ContactOfficePage(
    { params }: { params: Promise<{ office: string }> }
) {
    const { office } = await params;
    const data = offices.find(o => o.slug === office);
    if (!data) notFound();

    const isWhatsApp = data.slug === 'whatsapp';
    const isCall = data.slug === 'call';
    const isRegional = data.slug === 'regional';

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow={data.label}
                heading={data.name}
                subtitle={data.description}
                breadcrumbs={[
                    { label: 'Contact Us', href: '/contact' },
                    { label: data.label },
                ]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    {isRegional ? (
                        /* Regional hubs layout */
                        <>
                            <h2 style={{ fontSize: 'var(--text-heading-lg)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-8)', textAlign: 'center' }}>
                                5 Regional Hubs — Pan-India Coverage
                            </h2>
                            <div className={styles.hubGrid}>
                                {contactData.regionalHubs.map(hub => (
                                    <div key={hub.region} className={styles.hubCard}>
                                        <div className={styles.hubRegion}>{hub.region}</div>
                                        <div className={styles.hubCities}>{hub.cities.join(' · ')}</div>
                                    </div>
                                ))}
                            </div>
                            <div style={{ marginTop: 'var(--space-8)', padding: 'var(--space-6)', background: 'var(--color-primary-050)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-primary-100)', textAlign: 'center' }}>
                                <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', marginBottom: 'var(--space-4)' }}>
                                    For regional office enquiries, contact our central helpdesk and we will connect you with the nearest hub.
                                </p>
                                <a href="tel:+918989167888" className={styles.contactItem} style={{ justifyContent: 'center', fontSize: 'var(--text-heading-sm)' }}>
                                    <Phone size={24} weight="duotone" aria-hidden="true" />
                                    +91 8989167888
                                </a>
                            </div>
                        </>
                    ) : isWhatsApp ? (
                        /* WhatsApp layout */
                        <div style={{ maxWidth: 480, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                            <div style={{ fontSize: 80 }} aria-hidden="true">💬</div>
                            <h2 style={{ fontSize: 'var(--text-heading-lg)', fontWeight: 700, color: 'var(--color-neutral-900)' }}>Chat with us on WhatsApp</h2>
                            <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', lineHeight: 1.7 }}>
                                Send us a message on WhatsApp for instant support. Our team responds within minutes during business hours and within 2 hours at all other times.
                            </p>
                            <a
                                href="https://wa.me/918989167888"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', padding: '16px 36px', background: '#25D366', color: '#ffffff', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: 'var(--text-heading-sm)', textDecoration: 'none', justifyContent: 'center' }}
                            >
                                <WhatsappLogo size={28} aria-hidden="true" />
                                Open WhatsApp Chat
                            </a>
                            <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)' }}>
                                +91 8989167888 · Available 24×7
                            </p>
                        </div>
                    ) : isCall ? (
                        /* Call layout */
                        <div style={{ maxWidth: 480, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                            <div style={{ fontSize: 80 }} aria-hidden="true">📞</div>
                            <h2 style={{ fontSize: 'var(--text-heading-lg)', fontWeight: 700, color: 'var(--color-neutral-900)' }}>Call Our Helpdesk</h2>
                            <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-700)', lineHeight: 1.7 }}>
                                Our central helpdesk is available 24×7 — including Sundays and public holidays. Call us for product enquiries, RFQ support, or general assistance.
                            </p>
                            {data.phones.map(phone => (
                                <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', padding: '16px 36px', background: 'var(--color-primary-800)', color: '#ffffff', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: 'var(--text-heading-sm)', textDecoration: 'none', justifyContent: 'center' }}>
                                    <Phone size={28} aria-hidden="true" />
                                    {phone}
                                </a>
                            ))}
                        </div>
                    ) : (
                        /* Standard office layout */
                        <div className={styles.splitGrid}>
                            <div className={styles.officeCard}>
                                <span className={styles.officeLabel}>{data.label}</span>
                                <h2 className={styles.officeName}>{data.name}</h2>
                                <address className={styles.officeAddress}>
                                    <MapPin size={16} style={{ display: 'inline', marginRight: 6, color: 'var(--color-accent-500)' }} aria-hidden="true" />
                                    {data.address}
                                </address>
                                <div className={styles.contactRow}>
                                    {data.phones.map(phone => (
                                        <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className={styles.contactItem}>
                                            <Phone size={16} aria-hidden="true" /> {phone}
                                        </a>
                                    ))}
                                    <a href={`mailto:${data.email}`} className={styles.contactItem}>
                                        <Envelope size={16} aria-hidden="true" /> {data.email}
                                    </a>
                                    <a href="https://wa.me/918989167888" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                                        <WhatsappLogo size={16} aria-hidden="true" /> WhatsApp Us
                                    </a>
                                </div>
                            </div>

                            {data.mapQuery ? (
                                <div className={styles.mapPlaceholder}>
                                    <MapPin size={32} aria-hidden="true" />
                                    <span>{data.name}</span>
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${data.mapQuery}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Open in Google Maps →
                                    </a>
                                </div>
                            ) : null}
                        </div>
                    )}

                    {/* Other offices nav */}
                    <div style={{ marginTop: 'var(--space-12)' }}>
                        <h3 style={{ fontSize: 'var(--text-heading-sm)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-5)' }}>Other Contact Options</h3>
                        <div className={styles.officeNav}>
                            {offices.filter(o => o.slug !== office).map(o => (
                                <Link key={o.slug} href={`/contact/${o.slug}`} className={styles.officeNavLink}>
                                    <span className={styles.officeNavName}>{o.label}</span>
                                    <span className={styles.officeNavCity}>{o.address.split(',')[0]}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Need immediate support?"
                body="Our central helpdesk is available 24×7 — call or WhatsApp us anytime."
                primaryHref="tel:+918989167888"
                primaryLabel="Call +91 8989167888"
                secondaryHref="https://wa.me/918989167888"
                secondaryLabel="WhatsApp Us"
            />
        </div>
    );
}
