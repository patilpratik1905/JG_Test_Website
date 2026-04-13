import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../media.module.css';

export const metadata: Metadata = {
    title: 'News | Media | Jigisha Group',
    description: 'Latest news from Jigisha Group and the industrial sector — powered by In-News (innews.org).',
};

const newsItems = [
    { id: 'railtech-kawach-delivery', category: 'Group News', date: 'April 10, 2026', headline: 'Jigisha Railtech Commences KAWACH System Deliveries to Indian Railways', summary: 'Jigisha Railtech Pvt Ltd has commenced delivery of KAWACH Automatic Train Protection system components to Indian Railways, marking a significant milestone in the group\'s railway technology portfolio.' },
    { id: 'regional-expansion', category: 'Operations', date: 'April 5, 2026', headline: 'Jigisha Group Expands Operations to 5 New States, Strengthens Regional Hub Network', summary: 'The group has established new operational presence in Rajasthan, Odisha, Assam, Telangana, and Kerala — bringing its regional hub network to full pan-India coverage.' },
    { id: 'infotech-digitisation', category: 'Technology', date: 'March 28, 2026', headline: 'In-News: Industrial Procurement Digitisation — The Jigisha Infotech Story', summary: 'Jigisha Infotech\'s JiSHAbot AI platform has processed over 10,000 RFQs since launch, demonstrating the power of AI in industrial procurement.' },
    { id: 'gem-milestone', category: 'Government', date: 'March 20, 2026', headline: 'Jigisha Enterprises Crosses ₹50 Crore in GeM Transactions', summary: 'Jigisha Enterprises has crossed the ₹50 crore milestone in Government e-Marketplace (GeM) transactions, cementing its position as a leading GeM supplier.' },
    { id: 'green-mnre', category: 'Green Energy', date: 'March 15, 2026', headline: 'Jigisha Green Receives MNRE Approval for Solar Pump Programme', summary: 'Jigisha Green Pvt Ltd has received MNRE approval for its solar pump programme, enabling supply to government-subsidised agricultural solar pump schemes.' },
    { id: 'international-uae', category: 'International', date: 'March 8, 2026', headline: 'Jigisha International Signs MOU with UAE Industrial Partner', summary: 'Jigisha International Pvt Ltd has signed a Memorandum of Understanding with a leading UAE industrial distributor for export of Indian railway and electrical components.' },
];

export default function NewsPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="In-News"
                heading="Latest News"
                subtitle="News from Jigisha Group and the industrial sector — powered by In-News (innews.org / innews.world)."
                breadcrumbs={[{ label: 'Media' }, { label: 'News' }]}
            />
            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.newsGrid}>
                        {newsItems.map(article => (
                            <article key={article.id} className={styles.newsCard}>
                                <div className={styles.newsCardTop}>
                                    <Badge variant="default" size="sm">{article.category}</Badge>
                                    <span className={styles.newsDate}>{article.date}</span>
                                </div>
                                <h3 className={styles.newsHeadline}>{article.headline}</h3>
                                <p className={styles.newsSummary}>{article.summary}</p>
                                <Link href={`/media/news/${article.id}`} className={styles.newsReadMore}>
                                    Read More →
                                </Link>
                            </article>
                        ))}
                    </div>

                    <div className={styles.inNewsCredit}>
                        <p>News content powered by <a href="https://www.innews.org" target="_blank" rel="noopener noreferrer">innews.org</a> and <a href="https://www.innews.world" target="_blank" rel="noopener noreferrer">innews.world</a> — Jigisha Media Vision Pvt Ltd</p>
                    </div>
                </div>
            </section>
            <CTAStrip variant="navy" heading="Stay updated with Jigisha Group" body="Follow us on LinkedIn and social media for the latest news and updates." primaryHref="https://www.linkedin.com/in/jigisha-enterprices-81446b395" primaryLabel="Follow on LinkedIn" />
        </div>
    );
}
