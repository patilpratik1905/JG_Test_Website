import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../media.module.css';

export const metadata: Metadata = {
    title: 'Events | Media | Jigisha Group',
    description: 'Jigisha Group participation in industry events, trade exhibitions, and conferences across India and internationally.',
};

const events = [
    {
        name: 'InnoRail 2026',
        type: 'Exhibition',
        date: 'June 2026',
        location: 'New Delhi, India',
        status: 'upcoming' as const,
        desc: 'India\'s premier railway technology exhibition. Jigisha Railtech will showcase KAWACH components, OHE systems, and rolling stock ICBMRO capabilities.',
    },
    {
        name: 'India International Trade Fair (IITF)',
        type: 'Trade Fair',
        date: 'November 2026',
        location: 'Pragati Maidan, New Delhi',
        status: 'upcoming' as const,
        desc: 'Jigisha Group will present its full industrial portfolio — from railway components to green energy solutions — at India\'s largest trade fair.',
    },
    {
        name: 'Renewable Energy India Expo',
        type: 'Exhibition',
        date: 'September 2026',
        location: 'Greater Noida, India',
        status: 'upcoming' as const,
        desc: 'Jigisha Green will exhibit solar SITC capabilities, Bio-CNG solutions, and MNRE-approved solar pump systems.',
    },
    {
        name: 'DefExpo India 2026',
        type: 'Defence Exhibition',
        date: 'October 2026',
        location: 'Lucknow, India',
        status: 'upcoming' as const,
        desc: 'Jigisha Defense Technologies will showcase precision machined components and Make in India defence manufacturing capabilities.',
    },
    {
        name: 'Agri India Expo 2026',
        type: 'Agriculture Exhibition',
        date: 'August 2026',
        location: 'Bhopal, Madhya Pradesh',
        status: 'upcoming' as const,
        desc: 'Jigisha Agro Industries will present agro inputs, irrigation systems, and FPO procurement solutions at this regional agriculture expo.',
    },
    {
        name: 'Smart Cities India Expo',
        type: 'Conference',
        date: 'May 2026',
        location: 'Mumbai, India',
        status: 'past' as const,
        desc: 'Jigisha Group presented its smart station electrification, IoT solutions, and JiSHAbot AI platform at this urban infrastructure conference.',
    },
];

export default function EventsPage() {
    const upcoming = events.filter(e => e.status === 'upcoming');
    const past = events.filter(e => e.status === 'past');

    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Events & Exhibitions"
                heading="Industry Events"
                subtitle="Jigisha Group participates in India's leading industrial trade fairs, exhibitions, and conferences — showcasing our capabilities and connecting with clients, vendors, and partners."
                breadcrumbs={[{ label: 'Media', href: '/media' }, { label: 'Events' }]}
            />

            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <span className={styles.eyebrow}>Upcoming Events</span>
                    <h2 className={styles.sectionHeading}>Where to Find Us in 2026</h2>
                    <div className={styles.newsGrid}>
                        {upcoming.map(event => (
                            <article key={event.name} className={styles.newsCard}>
                                <div className={styles.newsCardTop}>
                                    <Badge variant="success" size="sm" dot>Upcoming</Badge>
                                    <span className={styles.newsDate}>{event.date}</span>
                                </div>
                                <h3 className={styles.newsHeadline}>{event.name}</h3>
                                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-2)' }}>
                                    <Badge variant="default" size="sm">{event.type}</Badge>
                                    <Badge variant="neutral" size="sm">📍 {event.location}</Badge>
                                </div>
                                <p className={styles.newsSummary}>{event.desc}</p>
                            </article>
                        ))}
                    </div>

                    {past.length > 0 && (
                        <>
                            <h2 className={styles.sectionHeading} style={{ marginTop: 'var(--space-12)' }}>Past Events</h2>
                            <div className={styles.newsGrid}>
                                {past.map(event => (
                                    <article key={event.name} className={styles.newsCard} style={{ opacity: 0.8 }}>
                                        <div className={styles.newsCardTop}>
                                            <Badge variant="neutral" size="sm">Past</Badge>
                                            <span className={styles.newsDate}>{event.date}</span>
                                        </div>
                                        <h3 className={styles.newsHeadline}>{event.name}</h3>
                                        <Badge variant="default" size="sm">{event.type}</Badge>
                                        <p className={styles.newsSummary}>{event.desc}</p>
                                    </article>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>

            <CTAStrip
                variant="navy"
                heading="Meet us at an event"
                body="Contact our team to schedule a meeting at any upcoming exhibition or conference."
                primaryHref="/contact"
                primaryLabel="Schedule a Meeting"
            />
        </div>
    );
}
