import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from './login.module.css';

export const metadata: Metadata = {
    title: 'Login | Jigisha Group',
    description: 'Login to Jigisha Group portals — vendor login on jigisha.store, buyer login on jigisha.online.',
};

export default function LoginPage() {
    return (
        <div className={styles.page}>
            <div className={styles.card}>
                {/* Logo */}
                <Link href="/" className={styles.logoRow} aria-label="Jigisha Group Home">
                    <div className={styles.logoMark} aria-hidden="true">JG</div>
                    <span className={styles.logoText}>JIGISHA GROUP</span>
                </Link>

                <h1 className={styles.heading}>Select Your Portal</h1>
                <p className={styles.subheading}>Choose the portal that matches your role</p>

                {/* Portal cards */}
                <div className={styles.portals}>
                    <a
                        href="https://www.jigisha.store"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.portalCard}
                    >
                        <div className={styles.portalIcon} aria-hidden="true">🏪</div>
                        <div className={styles.portalInfo}>
                            <span className={styles.portalName}>Vendor Login</span>
                            <span className={styles.portalDesc}>Manage listings, orders &amp; payments on jigisha.store</span>
                        </div>
                        <ArrowRight size={20} weight="bold" className={styles.portalArrow} aria-hidden="true" />
                    </a>

                    <a
                        href="https://www.jigisha.online"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.portalCard}
                    >
                        <div className={styles.portalIcon} aria-hidden="true">🛒</div>
                        <div className={styles.portalInfo}>
                            <span className={styles.portalName}>Buyer Login</span>
                            <span className={styles.portalDesc}>Browse catalogue, track orders &amp; manage RFQs on jigisha.online</span>
                        </div>
                        <ArrowRight size={20} weight="bold" className={styles.portalArrow} aria-hidden="true" />
                    </a>
                </div>

                {/* Footer links */}
                <div className={styles.footer}>
                    <p className={styles.footerText}>
                        Not registered yet?{' '}
                        <Link href="/vendor-portal" className={styles.footerLink}>Become a Vendor</Link>
                        {' '}or{' '}
                        <Link href="/products/rfq" className={styles.footerLink}>Submit an RFQ</Link>
                    </p>
                    <Link href="/" className={styles.backLink}>← Back to Jigisha Group</Link>
                </div>
            </div>
        </div>
    );
}
