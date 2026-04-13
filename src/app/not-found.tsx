import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: '404 — Page Not Found | Jigisha Group',
    description: 'The page you are looking for could not be found. Return to Jigisha Group\'s Industrial Universe.',
};

const quickLinks = [
    { href: '/products', label: 'Browse 3M+ Products' },
    { href: '/services', label: 'Our Services' },
    { href: '/group/subsidiaries', label: '19 Group Companies' },
    { href: '/careers/openings', label: 'Current Openings' },
    { href: '/products/rfq', label: 'Submit RFQ' },
    { href: '/contact', label: 'Contact Us' },
];

export default function NotFound() {
    return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-neutral-050)', padding: 'var(--space-8)' }}>
            <div style={{ width: '100%', maxWidth: 640, textAlign: 'center' }}>
                {/* 404 visual */}
                <div style={{ fontSize: 120, fontWeight: 800, color: 'var(--color-primary-100)', lineHeight: 1, marginBottom: 'var(--space-4)', fontFamily: 'var(--font-display)' }} aria-hidden="true">
                    404
                </div>

                <h1 style={{ fontSize: 'var(--text-heading-xl)', fontWeight: 700, color: 'var(--color-neutral-900)', marginBottom: 'var(--space-4)' }}>
                    Page Not Found
                </h1>

                <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-neutral-600)', lineHeight: 1.7, marginBottom: 'var(--space-8)', maxWidth: 480, margin: '0 auto var(--space-8)' }}>
                    The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back to the Industrial Universe.
                </p>

                {/* Primary actions */}
                <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap', marginBottom: 'var(--space-10)' }}>
                    <Link
                        href="/"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: '14px 32px', background: 'var(--color-primary-800)', color: '#ffffff', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: 'var(--text-label-lg)', textDecoration: 'none' }}
                    >
                        Back to Home <ArrowRight size={16} weight="bold" aria-hidden="true" />
                    </Link>
                    <Link
                        href="/products/rfq"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: '12px 28px', background: 'var(--color-accent-500)', color: 'var(--color-primary-900)', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: 'var(--text-label-lg)', textDecoration: 'none' }}
                    >
                        Submit RFQ
                    </Link>
                </div>

                {/* Quick links */}
                <div style={{ background: '#ffffff', border: '1px solid var(--color-neutral-200)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)' }}>
                    <p style={{ fontSize: 'var(--text-label-sm)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-neutral-500)', marginBottom: 'var(--space-4)' }}>
                        Quick Navigation
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-2)' }}>
                        {quickLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-body-sm)', fontWeight: 600, color: 'var(--color-primary-600)', textDecoration: 'none', background: 'var(--color-primary-050)', transition: 'background-color var(--duration-fast)' }}
                            >
                                <ArrowRight size={12} weight="bold" aria-hidden="true" />
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* JiSHAbot suggestion */}
                <div style={{ marginTop: 'var(--space-6)', padding: 'var(--space-4)', background: 'var(--color-primary-800)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-4)', textAlign: 'left' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-full)', background: 'var(--color-accent-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16, color: 'var(--color-primary-900)', flexShrink: 0 }}>Ji</div>
                    <div>
                        <p style={{ fontSize: 'var(--text-body-sm)', color: '#ffffff', fontWeight: 600, margin: 0 }}>Can&apos;t find what you need?</p>
                        <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-primary-200)', margin: 0 }}>Ask JiSHAbot — our 24×7 industrial AI assistant can help you find products, services, or contacts.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
