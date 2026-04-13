import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import { CheckCircle, ArrowRight, Users, Package, Globe, ShieldCheck } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Vendor Portal | Jigisha Group',
    description: 'Become an approved vendor on Jigisha Group\'s supply network — access 3M+ product listings, 7,500+ vendor community, and India\'s largest industrial buyer base.',
};

const benefits = [
    { Icon: Users, title: 'Access 10,000+ Buyers', desc: 'Connect with Indian Railways, Metro Rail Corporations, PSUs, OEMs, EPCs, and MSMEs — all through a single vendor registration.' },
    { Icon: Package, title: 'List Your Products', desc: 'List your products on jigisha.store and jigisha.online — reaching India\'s largest industrial buyer base with 3M+ product listings.' },
    { Icon: Globe, title: 'International Exposure', desc: 'Jigisha International can connect approved vendors with international buyers across 15 target countries for export opportunities.' },
    { Icon: ShieldCheck, title: 'Credibility & Trust', desc: 'Jigisha Group\'s vendor approval process is rigorous — being an approved vendor signals quality, reliability, and compliance to all buyers.' },
];

const steps = [
    { num: '01', title: 'Register on jigisha.store', desc: 'Create your vendor account on jigisha.store with your company details, GST number, and product categories.' },
    { num: '02', title: 'Submit Documentation', desc: 'Upload your company registration, GST certificate, product catalogue, and quality certifications (ISO, RDSO, BIS, etc.).' },
    { num: '03', title: 'Quality Audit', desc: 'Our vendor development team reviews your documentation and may conduct a quality audit for critical product categories.' },
    { num: '04', title: 'Empanelment Approval', desc: 'Upon approval, you are added to the Jigisha approved vendor network and your products are listed on our platforms.' },
    { num: '05', title: 'Start Receiving Orders', desc: 'Begin receiving purchase orders from Jigisha Group and its 10,000+ buyer network. Payments are processed on agreed terms.' },
];

export default function VendorPortalPage() {
    return (
        <div style={{ background: '#ffffff' }}>
            <PageHero
                eyebrow="Vendor Empanelment"
                heading="Become a Jigisha Approved Vendor"
                subtitle="Join India's most comprehensive industrial vendor network — 7,500+ approved vendors, 3M+ products, and access to India's largest industrial buyer base."
                breadcrumbs={[{ label: 'Vendor Portal' }]}
            />

            {/* Trust bar */}
            <div style={{ background: 'var(--color-primary-800)', padding: 'var(--space-4) 0' }}>
                <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--gutter-mobile)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' }}>
                    <Badge variant="gold" size="sm" dot>7,500+ Approved Vendors</Badge>
                    <Badge variant="success" size="sm" dot>GeM & IREPS Network</Badge>
                    <Badge variant="dark" size="sm" dot>Pan-India Delivery</Badge>
                    <Badge variant="dark" size="sm" dot>International Export Opportunities</Badge>
                </div>
            </div>

            {/* Benefits */}
            <section style={{ padding: 'var(--space-16) 0', background: '#ffffff' }}>
                <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--gutter-mobile)' }}>
                    <p style={{ fontSize: 'var(--text-label-sm)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-accent-500)', marginBottom: 'var(--space-3)', textAlign: 'center' }}>Why Join</p>
                    <h2 style={{ fontSize: 'var(--text-heading-xl)', fontWeight: 700, color: 'var(--color-neutral-900)', textAlign: 'center', marginBottom: 'var(--space-10)' }}>Benefits of Being a Jigisha Approved Vendor</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: 'var(--space-5)' }}>
                        {benefits.map(({ Icon, title, desc }) => (
                            <div key={title} style={{ background: '#ffffff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', display: 'flex', gap: 'var(--space-5)', alignItems: 'flex-start' }}>
                                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--color-primary-050)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-600)', flexShrink: 0 }}>
                                    <Icon size={24} weight="duotone" />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: 'var(--text-heading-sm)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-2)' }}>{title}</h3>
                                    <p style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-neutral-700)', lineHeight: 1.6, margin: 0 }}>{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Registration steps */}
            <section style={{ padding: 'var(--space-16) 0', background: 'var(--color-neutral-050)' }}>
                <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--gutter-mobile)' }}>
                    <p style={{ fontSize: 'var(--text-label-sm)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-accent-500)', marginBottom: 'var(--space-3)', textAlign: 'center' }}>How to Register</p>
                    <h2 style={{ fontSize: 'var(--text-heading-xl)', fontWeight: 700, color: 'var(--color-neutral-900)', textAlign: 'center', marginBottom: 'var(--space-10)' }}>5-Step Vendor Empanelment Process</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxWidth: 720, margin: '0 auto' }}>
                        {steps.map(step => (
                            <div key={step.num} style={{ display: 'flex', gap: 'var(--space-5)', alignItems: 'flex-start', background: '#ffffff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)' }}>
                                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-full)', background: 'var(--color-primary-800)', color: 'var(--color-accent-300)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 'var(--text-heading-sm)', flexShrink: 0 }}>
                                    {step.num}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: 'var(--text-heading-sm)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-1)' }}>{step.title}</h3>
                                    <p style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-neutral-700)', lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: 'var(--space-10)' }}>
                        <a
                            href="https://www.jigisha.store"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', padding: '16px 40px', background: 'var(--color-accent-500)', color: 'var(--color-primary-900)', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: 'var(--text-heading-sm)', textDecoration: 'none' }}
                        >
                            <CheckCircle size={24} weight="fill" aria-hidden="true" />
                            Register on jigisha.store
                            <ArrowRight size={20} weight="bold" aria-hidden="true" />
                        </a>
                        <p style={{ marginTop: 'var(--space-4)', fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)' }}>
                            Questions? Email <a href="mailto:vendors@jigisha.co.in" style={{ color: 'var(--color-primary-600)', fontWeight: 600 }}>vendors@jigisha.co.in</a>
                        </p>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Already a vendor? Access your portal"
                body="Log in to jigisha.store to manage your listings, view purchase orders, and track payments."
                primaryHref="https://www.jigisha.store"
                primaryLabel="Login to jigisha.store"
                secondaryHref="/contact"
                secondaryLabel="Contact Vendor Desk"
            />
        </div>
    );
}
