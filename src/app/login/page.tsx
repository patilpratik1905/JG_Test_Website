import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, StorefrontSimple, ShoppingCart } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Login | Jigisha Group',
    description: 'Login to Jigisha Group portals — vendor login on jigisha.store, buyer login on jigisha.online.',
};

export default function LoginPage() {
    return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-neutral-050)', padding: 'var(--space-8)' }}>
            <div style={{ width: '100%', maxWidth: 560 }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
                    <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', textDecoration: 'none', marginBottom: 'var(--space-6)' }}>
                        <div style={{ width: 48, height: 48, background: 'var(--color-accent-500)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, color: 'var(--color-primary-900)' }} aria-hidden="true">JG</div>
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-heading-sm)', fontWeight: 700, color: 'var(--color-primary-800)', letterSpacing: '0.1em' }}>JIGISHA GROUP</span>
                    </Link>
                    <h1 style={{ fontSize: 'var(--text-heading-xl)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-3)' }}>Select Your Portal</h1>
                    <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-600)' }}>Choose the portal that matches your role</p>
                </div>

                {/* Portal cards */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-5)' }}>
                    {/* Vendor */}
                    <a
                        href="https://www.jigisha.store"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)', padding: 'var(--space-6)', background: '#ffffff', border: '2px solid var(--color-neutral-200)', borderRadius: 'var(--radius-xl)', textDecoration: 'none', transition: 'border-color var(--duration-standard), box-shadow var(--duration-standard)', boxShadow: 'var(--shadow-sm)' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent-400)'; (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-neutral-200)'; (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-sm)'; }}
                    >
                        <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: 'var(--color-primary-050)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-600)', flexShrink: 0 }}>
                            <StorefrontSimple size={28} weight="duotone" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 'var(--text-heading-sm)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-1)' }}>Vendor Login</div>
                            <div style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)' }}>Manage listings, orders & payments on jigisha.store</div>
                        </div>
                        <ArrowRight size={20} weight="bold" style={{ color: 'var(--color-accent-500)', flexShrink: 0 }} aria-hidden="true" />
                    </a>

                    {/* Buyer */}
                    <a
                        href="https://www.jigisha.online"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)', padding: 'var(--space-6)', background: '#ffffff', border: '2px solid var(--color-neutral-200)', borderRadius: 'var(--radius-xl)', textDecoration: 'none', transition: 'border-color var(--duration-standard), box-shadow var(--duration-standard)', boxShadow: 'var(--shadow-sm)' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent-400)'; (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-neutral-200)'; (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-sm)'; }}
                    >
                        <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: 'var(--color-primary-050)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-600)', flexShrink: 0 }}>
                            <ShoppingCart size={28} weight="duotone" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 'var(--text-heading-sm)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-1)' }}>Buyer Login</div>
                            <div style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)' }}>Browse catalogue, track orders & manage RFQs on jigisha.online</div>
                        </div>
                        <ArrowRight size={20} weight="bold" style={{ color: 'var(--color-accent-500)', flexShrink: 0 }} aria-hidden="true" />
                    </a>
                </div>

                {/* Footer links */}
                <div style={{ marginTop: 'var(--space-8)', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                    <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-600)', margin: 0 }}>
                        Not registered yet?{' '}
                        <Link href="/vendor-portal" style={{ color: 'var(--color-primary-600)', fontWeight: 600 }}>Become a Vendor</Link>
                        {' '}or{' '}
                        <Link href="/products/rfq" style={{ color: 'var(--color-primary-600)', fontWeight: 600 }}>Submit an RFQ</Link>
                    </p>
                    <Link href="/" style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)', textDecoration: 'none' }}>
                        ← Back to Jigisha Group
                    </Link>
                </div>
            </div>
        </div>
    );
}
