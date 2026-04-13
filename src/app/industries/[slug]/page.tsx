import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import { CheckCircle, ArrowRight } from '@phosphor-icons/react/dist/ssr';
import styles from './industry.module.css';
import industriesData from '@/lib/data/industries.json';
import subsidiariesData from '@/lib/data/subsidiaries.json';

/* ─── Types ─── */
interface IndustryStat { num: string; label: string; }
interface Industry {
    id: string;
    slug: string;
    name: string;
    icon: string;
    categoryColor: string;
    description: string;
    key_offerings: string[];
    stats?: IndustryStat[];
    subsidiaries?: string[];
    relatedServices?: string[];
    whyJigisha?: string;
}

interface SubsidiaryRef {
    id: string;
    slug: string;
    name: string;
    tagline: string;
    sector: string;
}

/* ─── Static params ─── */
export async function generateStaticParams() {
    return (industriesData as Industry[]).map(ind => ({ slug: ind.slug }));
}

/* ─── Metadata ─── */
export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const industry = (industriesData as Industry[]).find(i => i.slug === slug);
    if (!industry) return { title: 'Not Found | Jigisha Group' };
    return {
        title: `${industry.name} Industry Solutions | Jigisha Group`,
        description: industry.description,
        openGraph: {
            title: `${industry.name} | Jigisha Group`,
            description: industry.description,
            url: `https://www.jigisha.co.in/industries/${industry.slug}`,
        },
    };
}

/* ─── Page ─── */
export default async function IndustryDetailPage(
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const industry = (industriesData as Industry[]).find(i => i.slug === slug);
    if (!industry) notFound();

    /* Resolve related subsidiaries from slugs */
    const relatedSubs = (industry.subsidiaries ?? [])
        .map(subSlug => (subsidiariesData as SubsidiaryRef[]).find(s => s.slug === subSlug))
        .filter(Boolean) as SubsidiaryRef[];

    /* Other industries for bottom nav */
    const otherIndustries = (industriesData as Industry[])
        .filter(i => i.slug !== slug)
        .slice(0, 6);

    return (
        <div className={styles.pageWrapper}>

            {/* ── 1. Hero ── */}
            <PageHero
                eyebrow="Industry Focus"
                heading={`${industry.icon} ${industry.name}`}
                subtitle={industry.description}
                breadcrumbs={[
                    { label: 'Industries', href: '/industries' },
                    { label: industry.name },
                ]}
            />

            {/* ── 2. Stat bar ── */}
            {industry.stats && (
                <div className={styles.statBar} style={{ borderTopColor: industry.categoryColor }}>
                    <div className={styles.statBarInner}>
                        {industry.stats.map((stat) => (
                            <div key={stat.label} className={styles.statItem}>
                                <span className={styles.statNum}>{stat.num}</span>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ── 3. Overview + Key Offerings ── */}
            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.mainGrid}>

                        {/* Left: overview */}
                        <div className={styles.mainCol}>
                            <span className={styles.eyebrow}>Jigisha Group in {industry.name}</span>
                            <h2 className={styles.blockHeading}>
                                Complete Industrial Solutions for {industry.name}
                            </h2>
                            <p className={styles.blockBody}>
                                Jigisha Group&apos;s 19 subsidiaries collaborate to provide unparalleled supply chain depth and technical expertise to the {industry.name} sector. From standard consumables to engineered-to-order projects, our integrated ecosystem acts as a single-source industrial partner.
                            </p>
                            {industry.whyJigisha && (
                                <p className={styles.blockBody}>{industry.whyJigisha}</p>
                            )}
                            <p className={styles.blockBody}>
                                Our pan-India network of 5 regional hubs and 200+ specialised warehouses ensures just-in-time delivery of critical resources directly to your site, depot, or factory floor — with 24×7 operations support.
                            </p>
                        </div>

                        {/* Right: key offerings */}
                        <aside className={styles.sidebar}>
                            <h3 className={styles.sideHeading}>Key Supply &amp; Services</h3>
                            <ul className={styles.offeringList}>
                                {industry.key_offerings.map((item, i) => (
                                    <li key={i} className={styles.offeringItem}>
                                        <CheckCircle
                                            size={16}
                                            weight="fill"
                                            className={styles.offeringIcon}
                                            aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Quick RFQ */}
                            <div className={styles.rfqBox}>
                                <p className={styles.rfqLabel}>Need procurement support?</p>
                                <Link
                                    href={`/products/rfq?sector=${industry.slug}`}
                                    className={styles.rfqBtn}
                                >
                                    Submit RFQ
                                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* ── 4. Related Subsidiaries ── */}
            {relatedSubs.length > 0 && (
                <section className={styles.contentSectionTinted}>
                    <div className={styles.inner}>
                        <span className={styles.eyebrow}>Jigisha Group Companies</span>
                        <h2 className={styles.sectionHeading}>
                            Subsidiaries Serving {industry.name}
                        </h2>
                        <div className={styles.subGrid}>
                            {relatedSubs.map((sub) => (
                                <Link
                                    key={sub.slug}
                                    href={`/group/subsidiaries/${sub.slug}`}
                                    className={styles.subCard}
                                >
                                    <div className={styles.subCardTop}>
                                        <div className={styles.subLogo} aria-hidden="true">
                                            {sub.name.split(' ')[1]?.[0] ?? 'J'}
                                        </div>
                                        <Badge variant="default" size="sm">
                                            {sub.sector}
                                        </Badge>
                                    </div>
                                    <h3 className={styles.subName}>{sub.name}</h3>
                                    <p className={styles.subTagline}>{sub.tagline}</p>
                                    <span className={styles.subCta}>
                                        View Profile
                                        <ArrowRight size={12} weight="bold" aria-hidden="true" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── 5. Related Services ── */}
            {industry.relatedServices && industry.relatedServices.length > 0 && (
                <section className={styles.contentSection}>
                    <div className={styles.inner}>
                        <span className={styles.eyebrow}>Services</span>
                        <h2 className={styles.sectionHeading}>
                            Services We Provide for {industry.name}
                        </h2>
                        <div className={styles.serviceLinks}>
                            {industry.relatedServices.map((href) => {
                                const label = href.split('/').pop()?.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) ?? '';
                                return (
                                    <Link key={href} href={href} className={styles.serviceChip}>
                                        {label}
                                        <ArrowRight size={12} weight="bold" aria-hidden="true" />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* ── 6. CTA ── */}
            <CTAStrip
                variant="gold"
                heading={`Need procurement support for ${industry.name}?`}
                body="Our industry specialists are available to review your BOM, tender, or project requirements."
                primaryHref={`/products/rfq?sector=${industry.slug}`}
                primaryLabel="Submit RFQ"
                secondaryHref="/contact"
                secondaryLabel="Contact Specialist"
            />

            {/* ── 7. Other Industries ── */}
            <section className={styles.contentSectionTinted}>
                <div className={styles.inner}>
                    <span className={styles.eyebrow}>Explore More</span>
                    <h2 className={styles.sectionHeading}>Other Industries We Serve</h2>
                    <div className={styles.otherGrid}>
                        {otherIndustries.map((ind) => (
                            <Link
                                key={ind.slug}
                                href={`/industries/${ind.slug}`}
                                className={styles.otherCard}
                                style={{ borderTopColor: ind.categoryColor }}
                            >
                                <span className={styles.otherIcon} aria-hidden="true">{ind.icon}</span>
                                <span className={styles.otherName}>{ind.name}</span>
                            </Link>
                        ))}
                        <Link href="/industries" className={styles.otherCardAll}>
                            View All Industries
                            <ArrowRight size={14} weight="bold" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
