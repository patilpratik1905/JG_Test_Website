import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';
import styles from '../../media.module.css';

const posts: Record<string, { title: string; category: string; date: string; readTime: string; content: string[] }> = {
    'kawach-india-railway-safety': {
        title: 'KAWACH: How India is Building the World\'s Largest Automatic Train Protection Network',
        category: 'Railways',
        date: 'April 8, 2026',
        readTime: '8 min read',
        content: [
            'India\'s KAWACH (Kavach) Automatic Train Protection (ATP) system is one of the most ambitious railway safety programmes in the world. Developed indigenously by RDSO in collaboration with Indian industry, KAWACH is designed to prevent train collisions by automatically applying brakes when a signal is passed at danger or when two trains are on a collision course.',
            'The system works through a combination of trackside Radio Frequency Identification (RFID) tags, onboard equipment, and a continuous radio communication link between the loco pilot\'s cab and the trackside infrastructure. When the system detects a potential collision scenario, it automatically applies the brakes — overriding the driver if necessary.',
            'Jigisha Railtech Pvt Ltd is a certified supplier of KAWACH system components, including trackside antenna units, RFID balises, and onboard equipment. Our components are manufactured to RDSO specification RDSO/SPN/TC/0001 and have been deployed across multiple Railway Zones.',
            'The Indian Railways has set an ambitious target of deploying KAWACH across the entire network — over 60,000 route kilometres. This represents one of the largest railway safety infrastructure programmes in the world, and Jigisha Railtech is proud to be a part of it.',
            'For procurement officers and EPC contractors working on KAWACH projects, Jigisha Railtech offers a complete supply solution — from individual components to full system integration support. Contact our railway operations desk for specifications and quotations.',
        ],
    },
    'gem-ireps-guide-industrial-buyers': {
        title: 'GeM & IREPS: A Complete Guide for Industrial Buyers and Suppliers',
        category: 'Procurement',
        date: 'April 2, 2026',
        readTime: '12 min read',
        content: [
            'Government e-Marketplace (GeM) and the Indian Railways e-Procurement System (IREPS) are two of the most important digital procurement platforms in India. Together, they handle hundreds of thousands of crores in annual procurement — and Jigisha Group is registered on both.',
            'GeM was launched by the Government of India to facilitate online procurement of goods and services by government ministries, departments, and PSUs. For suppliers, GeM registration opens access to a massive buyer base — from central government departments to state PSUs and defence establishments.',
            'IREPS is the dedicated e-procurement platform for Indian Railways. It handles tenders, quotations, and purchase orders for all Railway Zones, Production Units, and Maintenance Depots. IREPS registration is mandatory for any supplier wishing to participate in Indian Railways procurement.',
            'Jigisha Enterprises is registered on both GeM and IREPS, with a catalogue of RDSO-approved products listed on IREPS and a growing range of industrial products on GeM. Our procurement team can assist buyers in navigating both platforms and matching their requirements to our listed products.',
            'For suppliers looking to register on GeM or IREPS, Jigisha Group\'s vendor development team can provide guidance on the registration process, documentation requirements, and quality certification standards. Contact our vendor empanelment desk for support.',
        ],
    },
};

export async function generateStaticParams() {
    return Object.keys(posts).map(slug => ({ slug }));
}

export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const post = posts[slug];
    if (!post) return { title: 'Not Found | Jigisha Group' };
    return {
        title: `${post.title} | Blog | Jigisha Group`,
        description: post.content[0].slice(0, 160),
    };
}

export default async function BlogPostPage(
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const post = posts[slug];
    if (!post) notFound();

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow={post.category}
                heading={post.title}
                subtitle={`${post.date} · ${post.readTime}`}
                breadcrumbs={[
                    { label: 'Media', href: '/media' },
                    { label: 'Blog', href: '/media/blog' },
                    { label: post.category },
                ]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div style={{ maxWidth: 'var(--narrow-max)', margin: '0 auto' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-8)' }}>
                            <Badge variant="default" size="md">{post.category}</Badge>
                            <span style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)' }}>{post.date}</span>
                            <span style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)' }}>·</span>
                            <span style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-neutral-500)' }}>{post.readTime}</span>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
                            {post.content.map((para, i) => (
                                <p key={i} style={{ fontSize: 'var(--text-body-xl)', color: 'var(--color-neutral-700)', lineHeight: 1.8, maxWidth: 'none' }}>
                                    {para}
                                </p>
                            ))}
                        </div>

                        <div style={{ marginTop: 'var(--space-10)', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--color-neutral-200)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
                            <Link href="/media/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-label-md)', fontWeight: 600, color: 'var(--color-primary-600)', textDecoration: 'none' }}>
                                <ArrowLeft size={14} weight="bold" aria-hidden="true" /> Back to Blog
                            </Link>
                            <Link href="/products/rfq" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: '10px 22px', background: 'var(--color-accent-500)', color: 'var(--color-primary-900)', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: 'var(--text-label-md)', textDecoration: 'none' }}>
                                Submit RFQ
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="More from Jigisha Group" body="Explore our latest news, press releases, and industry insights." primaryHref="/media/news" primaryLabel="Latest News" secondaryHref="/media/blog" secondaryLabel="More Articles" />
        </div>
    );
}
