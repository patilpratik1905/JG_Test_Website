import React from 'react';
import Link from 'next/link';
import {
    Phone,
    WhatsappLogo,
    Envelope,
    LinkedinLogo,
    FacebookLogo,
    InstagramLogo,
    TwitterLogo,
} from '@phosphor-icons/react/dist/ssr';
import styles from './GlobalFooter.module.css';

const groupLinks = [
    { label: 'About Us', href: '/about/our-group' },
    { label: 'Our Vision', href: '/about/vision-mission' },
    { label: '19 Companies', href: '/group/subsidiaries' },
    { label: 'Infrastructure', href: '/about/infrastructure' },
    { label: 'Policies', href: '/about/policies' },
    { label: 'CSR', href: '/about/csr' },
];

const serviceLinks = [
    { label: 'Railway Services', href: '/services/railways' },
    { label: 'Metro Services', href: '/services/metro' },
    { label: 'Industrial Services', href: '/services/industrial' },
    { label: 'ICBMRO', href: '/services/icbmro' },
    { label: 'BMRO', href: '/services/bmro' },
    { label: 'AMC Contracts', href: '/services/amc' },
];

const quickLinks = [
    { label: 'Products (3M+)', href: '/products' },
    { label: 'Vendor Portal', href: 'https://www.jigisha.store', target: '_blank' },
    { label: 'Careers', href: '/careers' },
    { label: 'International Business', href: '/international' },
    { label: 'GeM / IREPS', href: '/products/gem-ireps' },
    { label: 'Contact Us', href: '/contact' },
];

export default function GlobalFooter() {
    return (
        <footer className={styles.footer} role="contentinfo" aria-label="Site footer">
            <div className={styles.footerInner}>
                <div className={styles.footerGrid}>

                    {/* ─── Col 1: Brand Block ─── */}
                    <div className={styles.brandBlock}>
                        <Link href="/" className={styles.footerLogo} aria-label="Jigisha Group Home">
                            <div className={styles.footerLogoMark} aria-hidden="true">JG</div>
                            <span className={styles.footerBrandName}>Jigisha Group</span>
                        </Link>

                        <p className={styles.footerTagline}>
                            Serving Industries With Honesty, Pride &amp; Honour
                        </p>

                        <p className={styles.footerIdentity}>THE INDUSTRIAL UNIVERSE</p>

                        <div className={styles.footerContactBlock}>
                            <a href="tel:+918989167888" className={styles.footerContactItem}>
                                <Phone size={14} aria-hidden="true" />
                                +91 8989167888
                            </a>
                            <a
                                href="https://wa.me/918989167888"
                                className={styles.footerContactItem}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <WhatsappLogo size={14} aria-hidden="true" />
                                WhatsApp Us
                            </a>
                            <a href="mailto:info@jigisha.co.in" className={styles.footerContactItem}>
                                <Envelope size={14} aria-hidden="true" />
                                info@jigisha.co.in
                            </a>
                            <span className={styles.footerHoursBadge}>
                                ● 24×7 Available
                            </span>
                        </div>

                        <div className={styles.socialRow} aria-label="Social media links">
                            <a
                                href="https://www.linkedin.com/in/jigisha-enterprices-81446b395"
                                className={styles.socialIcon}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Jigisha Group on LinkedIn"
                            >
                                <LinkedinLogo size={16} />
                            </a>
                            <a
                                href="https://www.facebook.com/JigishaGroupOfCompanies"
                                className={styles.socialIcon}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Jigisha Group on Facebook"
                            >
                                <FacebookLogo size={16} />
                            </a>
                            <a
                                href="https://www.instagram.com/jigisha_industrial_universe"
                                className={styles.socialIcon}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Jigisha Group on Instagram"
                            >
                                <InstagramLogo size={16} />
                            </a>
                            <a
                                href="https://www.twitter.com/JigishaGroup"
                                className={styles.socialIcon}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Jigisha Group on Twitter/X"
                            >
                                <TwitterLogo size={16} />
                            </a>
                        </div>
                    </div>

                    {/* ─── Col 2: The Group ─── */}
                    <div className={styles.footerCol}>
                        <h3 className={styles.footerColHeading}>The Group</h3>
                        {groupLinks.map((link) => (
                            <Link key={link.href} href={link.href} className={styles.footerLink}>
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* ─── Col 3: Services ─── */}
                    <div className={styles.footerCol}>
                        <h3 className={styles.footerColHeading}>Services</h3>
                        {serviceLinks.map((link) => (
                            <Link key={link.href} href={link.href} className={styles.footerLink}>
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* ─── Col 4: Quick Access ─── */}
                    <div className={styles.footerCol}>
                        <h3 className={styles.footerColHeading}>Quick Access</h3>
                        {quickLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                target={link.target}
                                rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                                className={styles.footerLink}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* ─── Col 5: Locations ─── */}
                    <div className={styles.footerCol}>
                        <h3 className={styles.footerColHeading}>Our Offices</h3>

                        <div className={styles.footerLocationBlock}>
                            <p className={styles.footerLocationName}>Group HQ — Bhopal</p>
                            <address className={styles.footerLocationAddress} style={{ fontStyle: 'normal' }}>
                                F 904, 10th Floor, Rachna Tower,<br />
                                Rachna Nagar, Bhopal, MP — 462023
                            </address>
                        </div>

                        <div className={styles.footerLocationBlock}>
                            <p className={styles.footerLocationName}>Registered Office — Ahmedabad</p>
                            <address className={styles.footerLocationAddress} style={{ fontStyle: 'normal' }}>
                                923, 9th Floor, I Square Corporate Park,<br />
                                Science City Road, Ahmedabad — 380060
                            </address>
                        </div>

                        <div className={styles.footerLocationBlock}>
                            <p className={styles.footerLocationName}>Works — Bhanpur, Bhopal</p>
                            <address className={styles.footerLocationAddress} style={{ fontStyle: 'normal' }}>
                                Plot 2 &amp; 3, Radhe Dham, Bhanpur,<br />
                                Bhopal, MP — 462023
                            </address>
                        </div>

                        <Link href="/contact/regional" className={styles.footerLink}>
                            View All Offices →
                        </Link>
                    </div>
                </div>

                {/* Divider */}
                <hr className={styles.footerDivider} />

                {/* Bottom Bar */}
                <div className={styles.footerBottomBar}>
                    <p className={styles.footerCopyright}>
                        © 2026 Jigisha Enterprises. All rights reserved.
                    </p>

                    <p className={styles.footerStats} aria-label="Group statistics">
                        19 Group Companies &nbsp;|&nbsp; 28+ Websites &nbsp;|&nbsp; 3M+ Products
                    </p>

                    <nav className={styles.footerLegalLinks} aria-label="Legal navigation">
                        <Link href="/about/policies" className={styles.footerLegalLink}>Privacy Policy</Link>
                        <Link href="/about/policies" className={styles.footerLegalLink}>Terms of Use</Link>
                        <Link href="/sitemap.xml" className={styles.footerLegalLink}>Sitemap</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
