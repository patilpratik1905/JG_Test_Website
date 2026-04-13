import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../media.module.css';

export const metadata: Metadata = {
    title: 'Video Library | Media | Jigisha Group',
    description: 'Corporate and product videos from Jigisha Group — facility tours, product demonstrations, and thought leadership content.',
};

const videos = [
    { title: 'Jigisha Group — The Industrial Universe', category: 'Corporate', duration: '4:32', thumb: '🏭', desc: 'An overview of Jigisha Group\'s 19 subsidiaries, pan-India operations, and vision for India\'s industrial future.' },
    { title: 'KAWACH System — How It Works', category: 'Product', duration: '6:15', thumb: '🚂', desc: 'A technical walkthrough of the KAWACH Automatic Train Protection system and Jigisha Railtech\'s role in its deployment.' },
    { title: 'JiSHAbot Demo — Industrial AI in Action', category: 'Technology', duration: '3:48', thumb: '🤖', desc: 'Live demonstration of JiSHAbot processing an industrial RFQ, answering technical queries, and routing to the right subsidiary.' },
    { title: 'Jigisha Green — Solar SITC Project Walkthrough', category: 'Project', duration: '5:20', thumb: '☀️', desc: 'Site walkthrough of a 500kW solar rooftop installation executed by Jigisha Green for an industrial client in Pune.' },
    { title: 'Life at Jigisha — Employee Stories', category: 'Culture', duration: '7:10', thumb: '👥', desc: 'Jigisha Group employees share their experiences, career growth stories, and what it means to build India\'s industrial future.' },
    { title: 'OHE SITC — Railway Electrification in Action', category: 'Project', duration: '4:55', thumb: '⚡', desc: 'Time-lapse and walkthrough of an OHE SITC project executed by Jigisha Railtech on the Central Railway Zone.' },
];

export default function VideosPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Video Library"
                heading="Corporate & Product Videos"
                subtitle="Watch Jigisha Group in action — facility tours, product demonstrations, project walkthroughs, and thought leadership content from India's Industrial Universe."
                breadcrumbs={[{ label: 'Media', href: '/media' }, { label: 'Video Library' }]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.newsGrid}>
                        {videos.map(video => (
                            <article key={video.title} className={styles.newsCard}>
                                <div style={{ height: 160, background: 'linear-gradient(135deg, var(--color-primary-800), var(--color-primary-700))', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, marginBottom: 'var(--space-4)', position: 'relative' }} aria-hidden="true">
                                    {video.thumb}
                                    <div style={{ position: 'absolute', bottom: 'var(--space-3)', right: 'var(--space-3)', background: 'rgba(0,0,0,0.7)', color: '#ffffff', fontSize: 'var(--text-label-sm)', fontWeight: 600, padding: '2px 8px', borderRadius: 'var(--radius-sm)' }}>
                                        {video.duration}
                                    </div>
                                </div>
                                <div className={styles.newsCardTop}>
                                    <Badge variant="default" size="sm">{video.category}</Badge>
                                </div>
                                <h3 className={styles.newsHeadline}>{video.title}</h3>
                                <p className={styles.newsSummary}>{video.desc}</p>
                                <a href="mailto:info@jigisha.media?subject=Video Request" className={styles.newsReadMore}>
                                    Request Access →
                                </a>
                            </article>
                        ))}
                    </div>

                    <div style={{ marginTop: 'var(--space-10)', padding: 'var(--space-6)', background: 'var(--color-neutral-050)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-neutral-200)', textAlign: 'center' }}>
                        <p style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-neutral-600)', margin: 0 }}>
                            Videos are available on request. Contact <a href="mailto:info@jigisha.media" style={{ color: 'var(--color-primary-600)', fontWeight: 600 }}>info@jigisha.media</a> or follow us on{' '}
                            <a href="https://www.linkedin.com/in/jigisha-enterprices-81446b395" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary-600)', fontWeight: 600 }}>LinkedIn</a> for the latest video content.
                        </p>
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Want to feature Jigisha Group?" body="Contact Jigisha Media Vision for media partnerships, interviews, and content collaborations." primaryHref="/contact" primaryLabel="Media Contact" secondaryHref="/group/subsidiaries/jigisha-media-vision" secondaryLabel="About Media Vision" />
        </div>
    );
}
