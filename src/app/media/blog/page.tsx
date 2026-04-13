import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../media.module.css';

export const metadata: Metadata = {
    title: 'Blog | Media | Jigisha Group',
    description: 'Industry insights, thought leadership, and technical articles from Jigisha Group — covering railways, industrial procurement, green energy, and more.',
};

const posts = [
    {
        slug: 'kawach-india-railway-safety',
        category: 'Railways',
        date: 'April 8, 2026',
        title: 'KAWACH: How India is Building the World\'s Largest Automatic Train Protection Network',
        excerpt: 'India\'s KAWACH programme is one of the most ambitious railway safety initiatives in the world. We break down how it works, what components are involved, and Jigisha Railtech\'s role in the rollout.',
        readTime: '8 min read',
    },
    {
        slug: 'gem-ireps-guide-industrial-buyers',
        category: 'Procurement',
        date: 'April 2, 2026',
        title: 'GeM & IREPS: A Complete Guide for Industrial Buyers and Suppliers',
        excerpt: 'Government e-Marketplace (GeM) and IREPS are transforming how India procures industrial goods. This guide explains how to navigate both platforms as a buyer or supplier.',
        readTime: '12 min read',
    },
    {
        slug: 'jishabot-industrial-ai-procurement',
        category: 'Technology',
        date: 'March 25, 2026',
        title: 'How JiSHAbot is Changing Industrial Procurement in India',
        excerpt: 'JiSHAbot has processed over 10,000 industrial RFQs since launch. We share the data, the use cases, and what AI-powered procurement means for India\'s industrial buyers.',
        readTime: '6 min read',
    },
    {
        slug: 'solar-railways-india',
        category: 'Green Energy',
        date: 'March 18, 2026',
        title: 'Solar Power for Indian Railways: Opportunities, Challenges, and the Road Ahead',
        excerpt: 'Indian Railways has set ambitious solar targets. We analyse the opportunity, the technical requirements, and how Jigisha Green is positioned to support the transition.',
        readTime: '10 min read',
    },
    {
        slug: 'msme-industrial-supply-chain',
        category: 'Industry',
        date: 'March 10, 2026',
        title: 'How MSMEs Can Access India\'s Largest Industrial Supply Chain',
        excerpt: 'Jigisha Group\'s vendor network is open to MSMEs. This article explains the empanelment process, quality requirements, and how small manufacturers can become approved Jigisha vendors.',
        readTime: '7 min read',
    },
    {
        slug: 'fpo-agro-industrial-inputs',
        category: 'Agriculture',
        date: 'March 3, 2026',
        title: 'FPOs and the Agro-Industrial Supply Chain: What\'s Changing in 2026',
        excerpt: 'Farmer Producer Organisations are increasingly professionalising their procurement. We look at how Jigisha Agro Industries is supporting FPOs with inputs, machinery, and AMC services.',
        readTime: '9 min read',
    },
];

const categoryVariant = (cat: string) => {
    if (cat === 'Railways') return 'railway' as const;
    if (cat === 'Green Energy') return 'energy' as const;
    if (cat === 'Agriculture') return 'agro' as const;
    if (cat === 'Technology') return 'technology' as const;
    return 'default' as const;
};

export default function BlogPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Thought Leadership"
                heading="Blog"
                subtitle="Industry insights, technical guides, and thought leadership from Jigisha Group — covering railways, industrial procurement, green energy, and India's industrial economy."
                breadcrumbs={[{ label: 'Media', href: '/media' }, { label: 'Blog' }]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.newsGrid}>
                        {posts.map(post => (
                            <article key={post.slug} className={styles.newsCard}>
                                <div className={styles.newsCardTop}>
                                    <Badge variant={categoryVariant(post.category)} size="sm">{post.category}</Badge>
                                    <span className={styles.newsDate}>{post.date}</span>
                                </div>
                                <h3 className={styles.newsHeadline}>{post.title}</h3>
                                <p className={styles.newsSummary}>{post.excerpt}</p>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                                    <span style={{ fontSize: 'var(--text-label-sm)', color: 'var(--color-neutral-500)' }}>{post.readTime}</span>
                                    <Link href={`/media/blog/${post.slug}`} className={styles.newsReadMore}>
                                        Read More →
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Stay updated with Jigisha Group"
                body="Follow us on LinkedIn for the latest articles, news, and industry insights."
                primaryHref="https://www.linkedin.com/in/jigisha-enterprices-81446b395"
                primaryLabel="Follow on LinkedIn"
                secondaryHref="/media/news"
                secondaryLabel="Latest News"
            />
        </div>
    );
}
