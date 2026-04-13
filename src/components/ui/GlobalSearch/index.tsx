'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Fuse from 'fuse.js';
import { MagnifyingGlass, X, Package, Wrench, Buildings, Factory, Briefcase, ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from './GlobalSearch.module.css';

/* ─── Data imports ─── */
import productsData from '@/lib/data/products.json';
import servicesData from '@/lib/data/services.json';
import subsidiariesData from '@/lib/data/subsidiaries.json';
import industriesData from '@/lib/data/industries.json';
import careersData from '@/lib/data/careers.json';

/* ─── Search index item ─── */
interface SearchItem {
    id: string;
    title: string;
    subtitle: string;
    category: 'Product' | 'Service' | 'Company' | 'Industry' | 'Career' | 'Page';
    href: string;
    keywords: string;
}

/* ─── Build flat search index from all data ─── */
function buildIndex(): SearchItem[] {
    const items: SearchItem[] = [];

    /* Products */
    (productsData as { id: string; name: string; category: string; subCategory: string; sector: string; subsidiarySlug: string; tags: string[]; rdsoRef: string | null }[]).forEach(p => {
        items.push({
            id: `product-${p.id}`,
            title: p.name,
            subtitle: `${p.category} · ${p.subCategory}`,
            category: 'Product',
            href: `/products/rfq?product=${p.id}`,
            keywords: [p.name, p.category, p.subCategory, p.sector, ...(p.tags ?? []), p.rdsoRef ?? ''].join(' '),
        });
    });

    /* Services */
    (servicesData as { id: string; title: string; description: string; slug: string; subServices?: { slug: string; title: string; description: string }[] }[]).forEach(s => {
        items.push({
            id: `service-${s.id}`,
            title: s.title,
            subtitle: `Service · ${s.description.slice(0, 60)}…`,
            category: 'Service',
            href: `/services/${s.slug}`,
            keywords: [s.title, s.description].join(' '),
        });
        (s.subServices ?? []).forEach(sub => {
            items.push({
                id: `service-sub-${s.slug}-${sub.slug}`,
                title: sub.title,
                subtitle: `${s.title} · Sub-service`,
                category: 'Service',
                href: `/services/${s.slug}/${sub.slug}`,
                keywords: [sub.title, sub.description, s.title].join(' '),
            });
        });
    });

    /* Subsidiaries */
    (subsidiariesData as { id: string; name: string; slug: string; sector: string; tagline: string; description: string }[]).forEach(sub => {
        items.push({
            id: `sub-${sub.id}`,
            title: sub.name,
            subtitle: `Group Company · ${sub.sector}`,
            category: 'Company',
            href: `/group/subsidiaries/${sub.slug}`,
            keywords: [sub.name, sub.sector, sub.tagline, sub.description].join(' '),
        });
    });

    /* Industries */
    (industriesData as { id: string; name: string; slug: string; description: string; key_offerings: string[] }[]).forEach(ind => {
        items.push({
            id: `ind-${ind.id}`,
            title: ind.name,
            subtitle: `Industry · ${ind.description.slice(0, 60)}…`,
            category: 'Industry',
            href: `/industries/${ind.slug}`,
            keywords: [ind.name, ind.description, ...(ind.key_offerings ?? [])].join(' '),
        });
    });

    /* Careers */
    (careersData as { id: string; title: string; company: string; department: string; location: string; active: boolean }[])
        .filter(j => j.active)
        .forEach(job => {
            items.push({
                id: `job-${job.id}`,
                title: job.title,
                subtitle: `Career · ${job.company} · ${job.location}`,
                category: 'Career',
                href: `/careers/apply?job=${job.id}`,
                keywords: [job.title, job.company, job.department, job.location].join(' '),
            });
        });

    /* Static pages */
    const pages = [
        { title: 'Submit RFQ', subtitle: 'Request for Quotation form', href: '/products/rfq', keywords: 'rfq request quote enquiry procurement' },
        { title: 'GeM / IREPS Products', subtitle: 'Government procurement listed products', href: '/products/gem-ireps', keywords: 'gem ireps government railway procurement' },
        { title: 'Vendor Portal', subtitle: 'Become an approved Jigisha vendor', href: '/vendor-portal', keywords: 'vendor register empanelment supplier' },
        { title: 'About Jigisha Group', subtitle: 'Our story, scale, and mission', href: '/about/our-group', keywords: 'about jigisha group history overview' },
        { title: 'Contact Us', subtitle: 'Reach our team 24×7', href: '/contact', keywords: 'contact phone email address helpdesk' },
        { title: 'Careers at Jigisha', subtitle: 'Open roles across 19 subsidiaries', href: '/careers/openings', keywords: 'jobs careers hiring openings' },
        { title: 'Group Structure', subtitle: '19 subsidiaries under Jigisha Enterprises', href: '/group/structure', keywords: 'group structure subsidiaries holding' },
        { title: 'International Business', subtitle: 'Import, export, JV, contract manufacturing', href: '/international', keywords: 'international export import jv global' },
    ];
    pages.forEach((p, i) => {
        items.push({ id: `page-${i}`, title: p.title, subtitle: p.subtitle, category: 'Page', href: p.href, keywords: p.keywords });
    });

    return items;
}

/* ─── Category icon ─── */
function CategoryIcon({ category }: { category: SearchItem['category'] }) {
    const props = { size: 14, weight: 'duotone' as const, 'aria-hidden': true };
    switch (category) {
        case 'Product': return <Package {...props} />;
        case 'Service': return <Wrench {...props} />;
        case 'Company': return <Buildings {...props} />;
        case 'Industry': return <Factory {...props} />;
        case 'Career': return <Briefcase {...props} />;
        default: return <MagnifyingGlass {...props} />;
    }
}

/* ─── Category colour ─── */
const categoryColor: Record<SearchItem['category'], string> = {
    Product: 'var(--color-cat-railway)',
    Service: 'var(--color-cat-engineering)',
    Company: 'var(--color-primary-600)',
    Industry: 'var(--color-cat-energy)',
    Career: 'var(--color-cat-healthcare)',
    Page: 'var(--color-neutral-500)',
};

/* ─── Props ─── */
interface GlobalSearchProps {
    isOpen: boolean;
    onClose: () => void;
}

const TRENDING = [
    { label: 'OHE Components', href: '/products/rfq?product=PRD-RLW-001' },
    { label: 'KAWACH Systems', href: '/services/railways/kawach-gati-shakti' },
    { label: 'Railway ICBMRO', href: '/services/icbmro' },
    { label: 'Submit RFQ', href: '/products/rfq' },
    { label: 'Jigisha Railtech', href: '/group/subsidiaries/jigisha-railtech' },
    { label: 'Careers', href: '/careers/openings' },
];

export default function GlobalSearch({ isOpen, onClose }: GlobalSearchProps) {
    const [query, setQuery] = useState('');
    const [activeIdx, setActiveIdx] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    /* Build Fuse index once */
    const fuse = useMemo(() => {
        const index = buildIndex();
        return new Fuse(index, {
            keys: [
                { name: 'title', weight: 0.6 },
                { name: 'keywords', weight: 0.4 },
            ],
            threshold: 0.35,
            includeScore: true,
            minMatchCharLength: 2,
        });
    }, []);

    /* Search results — grouped by category, max 12 total */
    const results = useMemo(() => {
        if (query.trim().length < 2) return [];
        return fuse.search(query.trim(), { limit: 12 }).map(r => r.item);
    }, [query, fuse]);

    /* Group results by category */
    const grouped = useMemo(() => {
        const map = new Map<string, SearchItem[]>();
        results.forEach(item => {
            const existing = map.get(item.category) ?? [];
            map.set(item.category, [...existing, item]);
        });
        return map;
    }, [results]);

    /* Keyboard navigation */
    useEffect(() => { setActiveIdx(0); }, [results]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            setTimeout(() => inputRef.current?.focus(), 80);
        } else {
            document.body.style.overflow = '';
            setQuery('');
        }
    }, [isOpen]);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (!isOpen) return;
            if (e.key === 'Escape') { onClose(); return; }
            if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, results.length - 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, 0)); }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [isOpen, onClose, results.length]);

    return (
        <div
            className={`${styles.overlay} ${isOpen ? styles.open : ''}`}
            aria-hidden={!isOpen}
            onClick={e => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Site Search">

                {/* Search input */}
                <div className={styles.header}>
                    <MagnifyingGlass size={22} className={styles.searchIcon} aria-hidden="true" />
                    <input
                        ref={inputRef}
                        type="search"
                        className={styles.input}
                        placeholder="Search products, services, companies, careers…"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        aria-label="Search Jigisha Group"
                        autoComplete="off"
                    />
                    {query && (
                        <button className={styles.clearBtn} onClick={() => setQuery('')} aria-label="Clear search">
                            <X size={14} weight="bold" />
                        </button>
                    )}
                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close search">
                        <X size={18} weight="bold" />
                    </button>
                </div>

                <div className={styles.content}>
                    {query.length < 2 ? (
                        /* Trending / empty state */
                        <div>
                            <p className={styles.sectionLabel}>Trending Searches</p>
                            <div className={styles.trendingRow}>
                                {TRENDING.map(t => (
                                    <Link key={t.href} href={t.href} className={styles.tag} onClick={onClose}>
                                        {t.label}
                                    </Link>
                                ))}
                            </div>
                            <p className={styles.hint}>Type at least 2 characters to search across products, services, companies, and careers.</p>
                        </div>
                    ) : results.length === 0 ? (
                        /* No results */
                        <div className={styles.noResults}>
                            <p>No results for &ldquo;<strong>{query}</strong>&rdquo;</p>
                            <Link href="/products/rfq" className={styles.rfqFallback} onClick={onClose}>
                                Submit an RFQ for this requirement <ArrowRight size={14} weight="bold" aria-hidden="true" />
                            </Link>
                        </div>
                    ) : (
                        /* Grouped results */
                        <div>
                            <p className={styles.sectionLabel}>
                                {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
                            </p>
                            {Array.from(grouped.entries()).map(([category, items]) => (
                                <div key={category} className={styles.resultGroup}>
                                    <p className={styles.groupLabel}>{category}s</p>
                                    {items.map((item, i) => {
                                        const globalIdx = results.indexOf(item);
                                        return (
                                            <Link
                                                key={item.id}
                                                href={item.href}
                                                className={`${styles.resultItem} ${globalIdx === activeIdx ? styles.resultItemActive : ''}`}
                                                onClick={onClose}
                                                onMouseEnter={() => setActiveIdx(globalIdx)}
                                            >
                                                <span
                                                    className={styles.resultIcon}
                                                    style={{ color: categoryColor[item.category as SearchItem['category']] }}
                                                >
                                                    <CategoryIcon category={item.category as SearchItem['category']} />
                                                </span>
                                                <span className={styles.resultText}>
                                                    <span className={styles.resultTitle}>{item.title}</span>
                                                    <span className={styles.resultSubtitle}>{item.subtitle}</span>
                                                </span>
                                                <ArrowRight size={12} className={styles.resultArrow} aria-hidden="true" />
                                            </Link>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className={styles.footer}>
                    <span className={styles.footerHint}>↑↓ navigate · Enter select · Esc close</span>
                    <Link href="/products/rfq" className={styles.footerRfq} onClick={onClose}>
                        Submit RFQ <ArrowRight size={12} weight="bold" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
