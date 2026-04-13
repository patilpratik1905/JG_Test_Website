import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from './media.module.css';

export const metadata: Metadata = {
    title: 'Media | Jigisha Group',
    description: 'News, press releases, events, portfolio, magazine, catalogue, videos, and blog from Jigisha Group.',
};

const mediaLinks = [
    { href: '/media/news', icon: '📰', title: 'News (In-News)', desc: 'Latest news from Jigisha Group and the industrial sector.' },
    { href: '/media/press-releases', icon: '📢', title: 'Press Releases', desc: 'Official announcements from Jigisha Group.' },
    { href: '/media/events', icon: '🎪', title: 'Events', desc: 'Industry events, exhibitions, and Jigisha Group participation.' },
    { href: '/media/portfolio', icon: '🏆', title: 'Portfolio', desc: 'Project showcases and delivery highlights.' },
    { href: '/media/magazine', icon: '📖', title: 'Magazine', desc: 'Industrial trade publication by Jigisha Media Vision.' },
    { href: '/media/catalogue', icon: '📄', title: 'Catalogue', desc: 'Group product and services catalogue downloads.' },
    { href: '/media/videos', icon: '🎬', title: 'Video Library', desc: 'Corporate and product videos.' },
    { href: '/media/blog', icon: '✍️', title: 'Blog', desc: 'Industry insights and thought leadership.' },
];

export default function MediaPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Media Centre"
                heading="Media & Communications"
                subtitle="News, press releases, events, portfolio, and thought leadership from Jigisha Group — powered by Jigisha Media Vision and In-News."
                breadcrumbs={[{ label: 'Media' }]}
            />
            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.mediaGrid}>
                        {mediaLinks.map(link => (
                            <Link key={link.href} href={link.href} className={styles.mediaCard}>
                                <div className={styles.mediaCardTop} aria-hidden="true">{link.icon}</div>
                                <div className={styles.mediaCardBody}>
                                    <h3 className={styles.mediaCardTitle}>{link.title}</h3>
                                    <p className={styles.mediaCardDesc}>{link.desc}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <CTAStrip variant="navy" heading="Media enquiries?" body="Contact Jigisha Media Vision for press releases, interviews, and media partnerships." primaryHref="/contact" primaryLabel="Media Contact" secondaryHref="https://www.innews.org" secondaryLabel="Visit In-News" />
        </div>
    );
}
