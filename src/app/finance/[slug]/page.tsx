import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr';
import styles from '../../services/services.module.css';
import financeData from '@/lib/data/finance.json';

interface FinanceItem {
    slug: string;
    title: string;
    eyebrow: string;
    icon: string;
    description: string;
    offerings: string[];
}

export async function generateStaticParams() {
    return (financeData as FinanceItem[]).map(f => ({ slug: f.slug }));
}

export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const item = (financeData as FinanceItem[]).find(f => f.slug === slug);
    if (!item) return { title: 'Not Found | Jigisha Group' };
    return {
        title: `${item.title} | Finance | Jigisha Group`,
        description: item.description,
    };
}

export default async function FinanceDetailPage(
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const item = (financeData as FinanceItem[]).find(f => f.slug === slug);
    if (!item) notFound();

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow={item.eyebrow}
                heading={`${item.icon} ${item.title}`}
                subtitle={item.description}
                breadcrumbs={[
                    { label: 'Finance', href: '/finance' },
                    { label: item.title },
                ]}
            />
            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>What We Offer</span>
                            <h2 className={styles.sectionHeading}>{item.title} Services</h2>
                            <ul className={styles.offeringList}>
                                {item.offerings.map((o, i) => (
                                    <li key={i} className={styles.offeringItem}>
                                        <ShieldCheck size={20} weight="duotone" className={styles.offeringIcon} />
                                        <span>{o}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.imageBlock} aria-hidden="true">{item.icon}</div>
                    </div>
                </div>
            </section>
            <CTAStrip variant="navy" heading={`Need ${item.title} support?`} body="Contact Jigisha Infin for a consultation." primaryHref="/contact" primaryLabel="Contact Jigisha Infin" secondaryHref="/finance" secondaryLabel="All Finance Services" />
        </div>
    );
}
