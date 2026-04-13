import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import {
    ArrowRight,
    CheckCircle,
    Globe,
    Envelope,
    ArrowSquareOut,
} from '@phosphor-icons/react/dist/ssr';
import styles from './subsidiary.module.css';
import subsidiariesData from '@/lib/data/subsidiaries.json';

/* ─── Type ─── */
interface Subsidiary {
    id: string;
    number: string;
    name: string;
    slug: string;
    tagline: string;
    sector: string;
    categoryColor: string;
    description: string;
    scopeOfWork?: string[];
    keyProducts?: string[];
    certifications?: string[];
    websites?: { url: string; status: string }[];
    email?: string;
    relatedIndustries?: string[];
}

/* ─── Sector → Badge variant map ─── */
function sectorVariant(sector: string) {
    const s = sector.toLowerCase();
    if (s.includes('railway') || s.includes('metro')) return 'railway' as const;
    if (s.includes('defence') || s.includes('aerospace')) return 'defence' as const;
    if (s.includes('energy') || s.includes('green')) return 'energy' as const;
    if (s.includes('tech') || s.includes('it') || s.includes('digital') || s.includes('infotech')) return 'technology' as const;
    if (s.includes('agro') || s.includes('agriculture')) return 'agro' as const;
    if (s.includes('pharma') || s.includes('health')) return 'healthcare' as const;
    if (s.includes('engineering') || s.includes('epc') || s.includes('industrial')) return 'engineering' as const;
    if (s.includes('logistics') || s.includes('finance')) return 'logistics' as const;
    return 'default' as const;
}

/* ─── Static params ─── */
export async function generateStaticParams() {
    return subsidiariesData.map((sub: Subsidiary) => ({ slug: sub.slug }));
}

/* ─── Metadata ─── */
export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const sub = subsidiariesData.find((s: Subsidiary) => s.slug === slug);
    if (!sub) return { title: 'Not Found | Jigisha Group' };
    return {
        title: `${sub.name} | Jigisha Group`,
        description: `${sub.tagline} — ${sub.description.slice(0, 140)}`,
        openGraph: {
            title: `${sub.name} | Jigisha Group`,
            description: sub.description,
            url: `https://www.jigisha.co.in/group/subsidiaries/${sub.slug}`,
        },
    };
}

/* ─── Page ─── */
export default async function SubsidiaryDetailPage(
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const sub = subsidiariesData.find((s: Subsidiary) => s.slug === slug) as Subsidiary | undefined;

    if (!sub) notFound();

    const primaryWebsite = sub.websites?.find(w => w.status === 'LIVE') ?? sub.websites?.[0];

    return (
        <div className={styles.pageWrapper}>

            {/* ── Hero ── */}
            <PageHero
                eyebrow={`Company #${sub.number} of 19`}
                heading={sub.name}
                subtitle={sub.tagline}
                breadcrumbs={[
                    { label: 'The Group', href: '/group/subsidiaries' },
                    { label: 'All Companies', href: '/group/subsidiaries' },
                    { label: sub.name },
                ]}
                cta={
                    <Badge variant={sectorVariant(sub.sector)} size="md">
                        {sub.sector}
                    </Badge>
                }
            />

            {/* ── Stat bar ── */}
            <div className={styles.statBar} style={{ borderTopColor: sub.categoryColor }}>
                <div className={styles.statBarInner}>
                    {sub.scopeOfWork && (
                        <div className={styles.statItem}>
                            <span className={styles.statNum}>{sub.scopeOfWork.length}</span>
                            <span className={styles.statLabel}>Service Areas</span>
                        </div>
                    )}
                    {sub.keyProducts && (
                        <div className={styles.statItem}>
                            <span className={styles.statNum}>{sub.keyProducts.length}</span>
                            <span className={styles.statLabel}>Product Lines</span>
                        </div>
                    )}
                    {sub.certifications && sub.certifications.length > 0 && (
                        <div className={styles.statItem}>
                            <span className={styles.statNum}>{sub.certifications.length}</span>
                            <span className={styles.statLabel}>Certifications</span>
                        </div>
                    )}
                    {sub.websites && sub.websites.length > 0 && (
                        <div className={styles.statItem}>
                            <span className={styles.statNum}>{sub.websites.length}</span>
                            <span className={styles.statLabel}>Web Portals</span>
                        </div>
                    )}
                    {primaryWebsite && (
                        <a
                            href={`https://${primaryWebsite.url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.statWebsite}
                        >
                            <Globe size={16} aria-hidden="true" />
                            {primaryWebsite.url}
                            <ArrowSquareOut size={14} aria-hidden="true" />
                        </a>
                    )}
                </div>
            </div>

            {/* ── Main content ── */}
            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.detailGrid}>

                        {/* ── Left: Main ── */}
                        <div className={styles.mainCol}>

                            {/* Overview */}
                            <div className={styles.block}>
                                <h2 className={styles.blockHeading}>Company Overview</h2>
                                <p className={styles.blockBody}>{sub.description}</p>
                            </div>

                            {/* Scope of Work */}
                            {sub.scopeOfWork && sub.scopeOfWork.length > 0 && (
                                <div className={styles.block}>
                                    <h2 className={styles.blockHeading}>Scope of Work</h2>
                                    <ul className={styles.scopeList}>
                                        {sub.scopeOfWork.map((item, i) => (
                                            <li key={i} className={styles.scopeItem}>
                                                <CheckCircle
                                                    size={18}
                                                    weight="fill"
                                                    className={styles.scopeIcon}
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Related Industries */}
                            {sub.relatedIndustries && sub.relatedIndustries.length > 0 && (
                                <div className={styles.block}>
                                    <h2 className={styles.blockHeading}>Industries Served</h2>
                                    <div className={styles.industryLinks}>
                                        {sub.relatedIndustries.map((ind) => (
                                            <Link
                                                key={ind}
                                                href={`/industries/${ind}`}
                                                className={styles.industryChip}
                                            >
                                                {ind.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                                                <ArrowRight size={12} weight="bold" aria-hidden="true" />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* ── Right: Sidebar ── */}
                        <aside className={styles.sidebar}>

                            {/* Key Products */}
                            {sub.keyProducts && sub.keyProducts.length > 0 && (
                                <div className={styles.sideBlock}>
                                    <h3 className={styles.sideHeading}>Key Portfolio</h3>
                                    <ul className={styles.sideList}>
                                        {sub.keyProducts.map((product, i) => (
                                            <li key={i} className={styles.sideItem}>
                                                <span className={styles.sideArrow} aria-hidden="true">→</span>
                                                {product}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Certifications */}
                            {sub.certifications && sub.certifications.length > 0 && (
                                <div className={styles.sideBlock}>
                                    <h3 className={styles.sideHeading}>Certifications</h3>
                                    <div className={styles.certGrid}>
                                        {sub.certifications.map((cert, i) => (
                                            <Badge key={i} variant="success" size="sm" dot>
                                                {cert}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Web Portals */}
                            {sub.websites && sub.websites.length > 0 && (
                                <div className={styles.sideBlock}>
                                    <h3 className={styles.sideHeading}>Web Portals</h3>
                                    <ul className={styles.portalList}>
                                        {sub.websites.map((site, i) => (
                                            <li key={i} className={styles.portalItem}>
                                                <a
                                                    href={`https://${site.url}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={styles.portalLink}
                                                >
                                                    <Globe size={14} aria-hidden="true" />
                                                    {site.url}
                                                    <ArrowSquareOut size={12} aria-hidden="true" />
                                                </a>
                                                <span
                                                    className={
                                                        site.status === 'LIVE'
                                                            ? styles.statusLive
                                                            : styles.statusActive
                                                    }
                                                >
                                                    ● {site.status}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Contact */}
                            {sub.email && (
                                <div className={styles.sideBlock}>
                                    <h3 className={styles.sideHeading}>Contact</h3>
                                    <a
                                        href={`mailto:${sub.email}`}
                                        className={styles.emailLink}
                                    >
                                        <Envelope size={16} aria-hidden="true" />
                                        {sub.email}
                                    </a>
                                </div>
                            )}

                            {/* Quick RFQ */}
                            <div className={styles.rfqBox}>
                                <p className={styles.rfqLabel}>Source from this company</p>
                                <Link href={`/products/rfq?subsidiary=${sub.slug}`} className={styles.rfqBtn}>
                                    Submit RFQ <ArrowRight size={14} weight="bold" aria-hidden="true" />
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* ── CTA Strip ── */}
            <CTAStrip
                variant="navy"
                eyebrow="Jigisha Group"
                heading={`Explore all 19 Group Companies`}
                body="Each subsidiary brings deep domain expertise. Together they form India's most comprehensive industrial ecosystem."
                primaryHref="/group/subsidiaries"
                primaryLabel="View All Companies"
                secondaryHref="/products/rfq"
                secondaryLabel="Submit RFQ"
            />
        </div>
    );
}
