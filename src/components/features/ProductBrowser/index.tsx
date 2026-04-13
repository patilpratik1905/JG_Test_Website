'use client';

import React, { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { MagnifyingGlass, FunnelSimple, X, ArrowRight, CheckCircle } from '@phosphor-icons/react/dist/ssr';
import Badge from '@/components/ui/Badge';
import styles from './ProductBrowser.module.css';

/* ─── Types ─── */
export interface Product {
    id: string;
    name: string;
    category: string;
    subCategory: string;
    sector: string;
    subsidiarySlug: string;
    description: string;
    unit: string;
    rdsoRef: string | null;
    gemListed: boolean;
    irepsListed: boolean;
    status: string;
    tags: string[];
}

interface ProductBrowserProps {
    products: Product[];
    /** Pre-filter by sector slug */
    defaultSector?: string;
    /** Pre-filter by subsidiary slug */
    defaultSubsidiary?: string;
    /** Pre-filter by category */
    defaultCategory?: string;
    /** Show only GeM/IREPS listed */
    gemOnly?: boolean;
}

/* ─── Helpers ─── */
function unique<T>(arr: T[]): T[] {
    return Array.from(new Set(arr));
}

function slugToLabel(slug: string): string {
    return slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

/* ─── Product Card ─── */
function ProductCard({ product }: { product: Product }) {
    return (
        <article className={styles.productCard}>
            <div className={styles.cardHeader}>
                <span className={styles.productId}>{product.id}</span>
                <div className={styles.cardBadges}>
                    {product.gemListed && <Badge variant="success" size="sm">GeM</Badge>}
                    {product.irepsListed && <Badge variant="railway" size="sm">IREPS</Badge>}
                    {product.rdsoRef && <Badge variant="default" size="sm">RDSO</Badge>}
                </div>
            </div>

            <h3 className={styles.productName}>{product.name}</h3>
            <p className={styles.productDesc}>{product.description}</p>

            <div className={styles.productMeta}>
                <span className={styles.metaItem}>
                    <span className={styles.metaLabel}>Category</span>
                    <span className={styles.metaValue}>{product.subCategory}</span>
                </span>
                <span className={styles.metaItem}>
                    <span className={styles.metaLabel}>Unit</span>
                    <span className={styles.metaValue}>{product.unit}</span>
                </span>
            </div>

            {product.rdsoRef && (
                <p className={styles.rdsoRef}>
                    RDSO Ref: <code>{product.rdsoRef}</code>
                </p>
            )}

            <div className={styles.cardFooter}>
                <div className={styles.tagRow}>
                    {product.tags.slice(0, 3).map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                </div>
                <Link
                    href={`/products/rfq?product=${product.id}`}
                    className={styles.enquireBtn}
                    aria-label={`Enquire about ${product.name}`}
                >
                    Enquire <ArrowRight size={12} weight="bold" aria-hidden="true" />
                </Link>
            </div>
        </article>
    );
}

/* ─── Main Component ─── */
export default function ProductBrowser({
    products,
    defaultSector,
    defaultSubsidiary,
    defaultCategory,
    gemOnly = false,
}: ProductBrowserProps) {
    const [search, setSearch] = useState('');
    const [sector, setSector] = useState(defaultSector ?? '');
    const [subsidiary, setSubsidiary] = useState(defaultSubsidiary ?? '');
    const [category, setCategory] = useState(defaultCategory ?? '');
    const [gemFilter, setGemFilter] = useState(gemOnly);
    const [filtersOpen, setFiltersOpen] = useState(false);

    /* Derive filter options from data */
    const sectors = useMemo(() => unique(products.map(p => p.sector)).sort(), [products]);
    const subsidiaries = useMemo(() => unique(products.map(p => p.subsidiarySlug)).sort(), [products]);
    const categories = useMemo(() => unique(products.map(p => p.category)).sort(), [products]);

    /* Active filter count */
    const activeFilters = [sector, subsidiary, category, gemFilter ? 'gem' : ''].filter(Boolean).length;

    const clearFilters = useCallback(() => {
        setSector(defaultSector ?? '');
        setSubsidiary(defaultSubsidiary ?? '');
        setCategory(defaultCategory ?? '');
        setGemFilter(gemOnly);
        setSearch('');
    }, [defaultSector, defaultSubsidiary, defaultCategory, gemOnly]);

    /* Filtered results */
    const filtered = useMemo(() => {
        const q = search.toLowerCase().trim();
        return products.filter(p => {
            if (sector && p.sector !== sector) return false;
            if (subsidiary && p.subsidiarySlug !== subsidiary) return false;
            if (category && p.category !== category) return false;
            if (gemFilter && !p.gemListed && !p.irepsListed) return false;
            if (q && !p.name.toLowerCase().includes(q) &&
                !p.description.toLowerCase().includes(q) &&
                !p.tags.some(t => t.toLowerCase().includes(q)) &&
                !p.id.toLowerCase().includes(q)) return false;
            return true;
        });
    }, [products, search, sector, subsidiary, category, gemFilter]);

    return (
        <div className={styles.browser}>
            {/* ── Search + Filter bar ── */}
            <div className={styles.toolbar}>
                <div className={styles.searchBox}>
                    <MagnifyingGlass size={18} className={styles.searchIcon} aria-hidden="true" />
                    <input
                        type="search"
                        className={styles.searchInput}
                        placeholder="Search products, codes, tags…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        aria-label="Search products"
                    />
                    {search && (
                        <button
                            className={styles.clearSearch}
                            onClick={() => setSearch('')}
                            aria-label="Clear search"
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>

                <button
                    className={`${styles.filterToggle} ${filtersOpen ? styles.filterToggleActive : ''}`}
                    onClick={() => setFiltersOpen(v => !v)}
                    aria-expanded={filtersOpen}
                    aria-label="Toggle filters"
                >
                    <FunnelSimple size={16} aria-hidden="true" />
                    Filters
                    {activeFilters > 0 && (
                        <span className={styles.filterCount}>{activeFilters}</span>
                    )}
                </button>

                {activeFilters > 0 && (
                    <button className={styles.clearAll} onClick={clearFilters}>
                        <X size={14} aria-hidden="true" /> Clear all
                    </button>
                )}
            </div>

            {/* ── Filter panel ── */}
            {filtersOpen && (
                <div className={styles.filterPanel} role="region" aria-label="Product filters">
                    <div className={styles.filterGroup}>
                        <label className={styles.filterLabel} htmlFor="filter-sector">Sector</label>
                        <select
                            id="filter-sector"
                            className={styles.filterSelect}
                            value={sector}
                            onChange={e => setSector(e.target.value)}
                        >
                            <option value="">All Sectors</option>
                            {sectors.map(s => (
                                <option key={s} value={s}>{slugToLabel(s)}</option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label className={styles.filterLabel} htmlFor="filter-category">Category</label>
                        <select
                            id="filter-category"
                            className={styles.filterSelect}
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                        >
                            <option value="">All Categories</option>
                            {categories.map(c => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label className={styles.filterLabel} htmlFor="filter-subsidiary">Subsidiary</label>
                        <select
                            id="filter-subsidiary"
                            className={styles.filterSelect}
                            value={subsidiary}
                            onChange={e => setSubsidiary(e.target.value)}
                        >
                            <option value="">All Companies</option>
                            {subsidiaries.map(s => (
                                <option key={s} value={s}>{slugToLabel(s.replace('jigisha-', ''))}</option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label className={styles.filterLabel}>Compliance</label>
                        <label className={styles.checkLabel}>
                            <input
                                type="checkbox"
                                checked={gemFilter}
                                onChange={e => setGemFilter(e.target.checked)}
                                className={styles.checkbox}
                            />
                            GeM / IREPS Listed Only
                        </label>
                    </div>
                </div>
            )}

            {/* ── Results summary ── */}
            <div className={styles.resultsMeta}>
                <p className={styles.resultsCount}>
                    Showing <strong>{filtered.length}</strong> of {products.length} products
                    {search && <> matching &ldquo;<em>{search}</em>&rdquo;</>}
                </p>
                {filtered.length === 0 && (
                    <p className={styles.noResults}>
                        No products match your filters.{' '}
                        <button className={styles.clearAllInline} onClick={clearFilters}>Clear filters</button>
                    </p>
                )}
            </div>

            {/* ── Product grid ── */}
            {filtered.length > 0 && (
                <div className={styles.productGrid} role="list" aria-label="Product listings">
                    {filtered.map(product => (
                        <div key={product.id} role="listitem">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            )}

            {/* ── Full catalogue CTA ── */}
            <div className={styles.catalogueCTA}>
                <CheckCircle size={20} weight="fill" className={styles.ctaIcon} aria-hidden="true" />
                <p className={styles.ctaText}>
                    Showing sample catalogue. Full 3M+ product database available on{' '}
                    <a href="https://www.jigisha.store" target="_blank" rel="noopener noreferrer">
                        jigisha.store
                    </a>
                </p>
                <Link href="/products/rfq" className={styles.ctaBtn}>
                    Submit RFQ <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
            </div>
        </div>
    );
}
