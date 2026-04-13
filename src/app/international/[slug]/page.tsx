import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr';
import styles from '../international.module.css';
import internationalData from '@/lib/data/international.json';

interface IntlItem {
    slug: string;
    title: string;
    eyebrow: string;
    icon: string;
    description: string;
    offerings: string[];
    highlights: { label: string; value: string }[];
}

export async function generateStaticParams() {
    return (internationalData as IntlItem[]).map(i => ({ slug: i.slug }));
}

export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const item = (internationalData as IntlItem[]).find(i => i.slug === slug);
    if (!item) return { title: 'Not Found | Jigisha Group' };
    return {
        title: `${item.title} | International Business | Jigisha Group`,
        description: item.description,
    };
}

export default async function InternationalDetailPage(
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const item = (internationalData as IntlItem[]).find(i => i.slug === slug);
    if (!item) notFound();

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow={item.eyebrow}
                heading={`${item.icon} ${item.title}`}
                subtitle={item.description}
                breadcrumbs={[
                    { label: 'International', href: '/international' },
                    { label: item.title },
                ]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.mainGrid}>
                        <div>
                            <span className={styles.eyebrow}>What We Offer</span>
                            <h2 className={styles.blockHeading}>Our {item.title} Capabilities</h2>
                            <ul className={styles.offeringList}>
                                {item.offerings.map((o, i) => (
                                    <li key={i} className={styles.offeringItem}>
                                        <ShieldCheck size={18} weight="fill" className={styles.offeringIcon} aria-hidden="true" />
                                        <span>{o}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <aside className={styles.sidebar}>
                            <div className={styles.highlightBox}>
                                <h3 className={styles.highlightHeading}>Key Facts</h3>
                                <dl className={styles.highlightList}>
                                    {item.highlights.map(h => (
                                        <div key={h.label} className={styles.highlightItem}>
                                            <dt className={styles.highlightLabel}>{h.label}</dt>
                                            <dd className={styles.highlightValue}>{h.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>

                            <div className={styles.navBox}>
                                <h3 className={styles.navBoxHeading}>Other International Services</h3>
                                <ul className={styles.navList}>
                                    {(internationalData as IntlItem[])
                                        .filter(i => i.slug !== slug)
                                        .slice(0, 6)
                                        .map(i => (
                                            <li key={i.slug}>
                                                <a href={`/international/${i.slug}`} className={styles.navLink}>
                                                    {i.icon} {i.title}
                                                </a>
                                            </li>
                                        ))}
                                </ul>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Interested in our international services?"
                body="Contact Jigisha International for enquiries, partnerships, or trade discussions."
                primaryHref="/contact"
                primaryLabel="Contact International Desk"
                secondaryHref="/international"
                secondaryLabel="All International Services"
            />
        </div>
    );
}
