'use client';

import React, { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { CaretDown, MagnifyingGlass, X, Phone, WhatsappLogo } from '@phosphor-icons/react/dist/ssr';
import navData from '@/lib/data/navigation.json';
import GlobalSearch from '@/components/ui/GlobalSearch';
import styles from './GlobalHeader.module.css';

/* ─── Types ─── */
interface NavItem {
    id: string;
    label: string;
    type: 'link' | 'dropdown' | 'external' | 'split';
    href: string;
    target?: string;
    dropdown: DropdownItem[] | null;
}

interface DropdownItem {
    label: string;
    href: string;
    description?: string;
    target?: string;
    categoryColor?: string;
}

/* ─── Announcement Bar ─── */
function AnnouncementBar({ onDismiss }: { onDismiss?: () => void }) {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    const handleClose = () => {
        setVisible(false);
        onDismiss?.();
    };

    return (
        <div className={styles.announcementBar} role="banner" aria-label="Announcement">
            <p className={styles.announcementText}>
                🚀 New: Jigisha Railtech now operational — KAWACH systems delivery started &nbsp;
                <Link href="/media/news">Learn More →</Link>
            </p>
            <button
                className={styles.announcementClose}
                onClick={handleClose}
                aria-label="Close announcement"
            >
                <X size={16} weight="bold" />
            </button>
        </div>
    );
}

/* ─── Mega Menu ─── */
interface MegaMenuProps {
    items: DropdownItem[];
    visible: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

function MegaMenu({ items, visible, onMouseEnter, onMouseLeave }: MegaMenuProps) {
    return (
        <div
            className={styles.megaMenuWrapper}
            data-visible={visible}
            role="region"
            aria-label="Navigation submenu"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <div className={styles.megaMenuInner}>
                <div className={styles.megaMenuGrid}>
                    {items.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            target={item.target}
                            rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
                            className={styles.megaMenuLink}
                        >
                            <div>
                                <div className={styles.megaMenuLinkLabel}>{item.label}</div>
                                {item.description && (
                                    <div className={styles.megaMenuLinkDesc}>{item.description}</div>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* ─── Mobile Nav Drawer ─── */
interface MobileNavProps {
    isOpen: boolean;
    onClose: () => void;
    navItems: NavItem[];
}

function MobileNavDrawer({ isOpen, onClose, navItems }: MobileNavProps) {
    const [openItem, setOpenItem] = useState<string | null>(null);

    const toggleItem = (id: string) => {
        setOpenItem((prev) => (prev === id ? null : id));
    };

    return (
        <>
            {/* Overlay */}
            <div
                className={styles.mobileNavOverlay}
                data-visible={isOpen}
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Drawer */}
            <nav
                className={styles.mobileNavDrawer}
                data-open={isOpen}
                aria-label="Mobile navigation"
                aria-hidden={!isOpen}
            >
                {/* Header */}
                <div className={styles.mobileNavHeader}>
                    <Link href="/" onClick={onClose} className={styles.logo} aria-label="Jigisha Group Home">
                        <span className={styles.logoText}>JIGISHA GROUP</span>
                    </Link>
                    <button
                        className={styles.mobileNavClose}
                        onClick={onClose}
                        aria-label="Close navigation menu"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Nav List */}
                <ul className={styles.mobileNavList} role="list">
                    {navItems.map((item) => (
                        <li key={item.id} className={styles.mobileNavItem}>
                            {item.dropdown ? (
                                <>
                                    <button
                                        className={styles.mobileNavLink}
                                        onClick={() => toggleItem(item.id)}
                                        aria-expanded={openItem === item.id}
                                    >
                                        {item.label}
                                        <CaretDown
                                            size={16}
                                            weight="bold"
                                            style={{
                                                transform: openItem === item.id ? 'rotate(180deg)' : 'none',
                                                transition: `transform var(--duration-standard)`,
                                            }}
                                        />
                                    </button>
                                    <ul
                                        className={styles.mobileSubMenu}
                                        data-open={openItem === item.id}
                                        role="list"
                                    >
                                        {item.dropdown.map((sub) => (
                                            <li key={sub.href}>
                                                <Link
                                                    href={sub.href}
                                                    target={sub.target}
                                                    rel={sub.target === '_blank' ? 'noopener noreferrer' : undefined}
                                                    className={styles.mobileSubLink}
                                                    onClick={onClose}
                                                >
                                                    {sub.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            ) : (
                                <Link
                                    href={item.href}
                                    target={item.target}
                                    rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
                                    className={styles.mobileNavLink}
                                    onClick={onClose}
                                >
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                {/* Footer */}
                <div className={styles.mobileNavFooter}>
                    <div className={styles.mobileContactBar}>
                        <a href="tel:+918989167888" className={styles.mobileContactLink}>
                            <Phone size={14} /> +91 8989167888
                        </a>
                        <a href="https://wa.me/918989167888" className={styles.mobileContactLink} target="_blank" rel="noopener noreferrer">
                            <WhatsappLogo size={14} /> WhatsApp Us
                        </a>
                    </div>
                </div>
            </nav>
        </>
    );
}

/* ─── Main Global Header ─── */
export default function GlobalHeader() {
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const menuTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const navItems = navData.primary as NavItem[];

    const handleMenuEnter = useCallback((id: string) => {
        if (menuTimer.current) clearTimeout(menuTimer.current);
        setActiveMenu(id);
    }, []);

    const handleMenuLeave = useCallback(() => {
        menuTimer.current = setTimeout(() => {
            setActiveMenu(null);
        }, 300);
    }, []);

    const handleMenuKeyDown = useCallback(
        (e: React.KeyboardEvent, id: string) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveMenu((prev) => (prev === id ? null : id));
            }
            if (e.key === 'Escape') {
                setActiveMenu(null);
            }
        },
        []
    );

    // Close mega menu on Escape globally
    React.useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setActiveMenu(null);
                setMobileOpen(false);
            }
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, []);

    // Prevent body scroll when mobile nav open
    React.useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const activeNavItem = navItems.find((item) => item.id === activeMenu);

    // Calculate mega menu top position dynamically
    const updateMegaMenuTop = useCallback(() => {
        const announcementBar = document.querySelector('[role="banner"][aria-label="Announcement"]');
        const header = document.querySelector('header[role="banner"]');
        if (header) {
            const announcementHeight = announcementBar ? announcementBar.getBoundingClientRect().height : 0;
            const headerHeight = header.getBoundingClientRect().height;
            const totalTop = announcementHeight + headerHeight;
            document.documentElement.style.setProperty('--mega-menu-top', `${totalTop}px`);
        }
    }, []);

    React.useEffect(() => {
        updateMegaMenuTop();
        window.addEventListener('resize', updateMegaMenuTop);
        return () => window.removeEventListener('resize', updateMegaMenuTop);
    }, [updateMegaMenuTop]);

    return (
        <>
            <AnnouncementBar />

            <header className={styles.header} role="banner">
                <div className={styles.headerInner}>
                    {/* Logo */}
                    <Link href="/" className={styles.logo} aria-label="Jigisha Group — Home">
                        <div
                            style={{
                                width: '40px',
                                height: '40px',
                                background: 'var(--color-accent-500)',
                                borderRadius: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 700,
                                fontSize: '18px',
                                color: 'var(--color-primary-900)',
                                fontFamily: 'var(--font-display)',
                                flexShrink: 0,
                            }}
                            aria-hidden="true"
                        >
                            JG
                        </div>
                        <span className={styles.logoText}>JIGISHA GROUP</span>
                    </Link>

                    {/* Desktop Primary Navigation */}
                    <nav aria-label="Primary navigation">
                        <ul className={styles.primaryNav} role="list">
                            {navItems.map((item) => (
                                <li
                                    key={item.id}
                                    className={styles.navItem}
                                    onMouseEnter={() => item.dropdown && handleMenuEnter(item.id)}
                                    onMouseLeave={handleMenuLeave}
                                >
                                    {item.type === 'external' ? (
                                        <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.navLink}
                                        >
                                            {item.label}
                                        </a>
                                    ) : item.dropdown ? (
                                        <button
                                            className={styles.navLink}
                                            aria-haspopup="true"
                                            aria-expanded={activeMenu === item.id}
                                            onClick={() => setActiveMenu(prev => prev === item.id ? null : item.id)}
                                            onKeyDown={(e) => handleMenuKeyDown(e, item.id)}
                                        >
                                            {item.label}
                                            <CaretDown size={12} weight="bold" className={styles.navChevron} aria-hidden="true" />
                                        </button>
                                    ) : (
                                        <Link href={item.href} className={styles.navLink}>
                                            {item.label}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Utility Cluster */}
                    <div className={styles.utilityCluster}>
                        <button className={styles.langTrigger} aria-label="Select language">
                            🇮🇳 EN <CaretDown size={10} weight="bold" />
                        </button>

                        <button
                            className={styles.iconBtn}
                            onClick={() => setSearchOpen(true)}
                            aria-label="Search products, services, and more"
                        >
                            <MagnifyingGlass size={20} />
                        </button>

                        <Link
                            href="/products/rfq"
                            className={`${styles.headerCTA} btn btn-primary btn-sm`}
                            style={{
                                background: 'var(--color-accent-500)',
                                color: 'var(--color-primary-900)',
                                padding: '8px 20px',
                                borderRadius: '4px',
                                fontWeight: 600,
                                fontSize: '13px',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                            }}
                        >
                            Enquire Now
                        </Link>

                        <button
                            className={`${styles.hamburger} ${mobileOpen ? styles.isOpen : ''}`}
                            data-open={mobileOpen}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-nav"
                        >
                            <span className={styles.hamburgerLine} />
                            <span className={styles.hamburgerLine} />
                            <span className={styles.hamburgerLine} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mega Menu — rendered at root level, outside header */}
            {activeNavItem && activeNavItem.dropdown && (
                <MegaMenu
                    items={activeNavItem.dropdown}
                    visible={activeMenu === activeNavItem.id}
                    onMouseEnter={() => { if (menuTimer.current) clearTimeout(menuTimer.current); }}
                    onMouseLeave={handleMenuLeave}
                />
            )}

            <GlobalSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

            <MobileNavDrawer
                isOpen={mobileOpen}
                onClose={() => setMobileOpen(false)}
                navItems={navItems}
            />

            <a href="#main-content" className="skip-to-main">
                Skip to main content
            </a>
        </>
    );
}
