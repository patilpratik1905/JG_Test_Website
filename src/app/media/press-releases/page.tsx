import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import Badge from '@/components/ui/Badge';
import styles from '../media.module.css';

export const metadata: Metadata = {
    title: 'Press Releases | Media | Jigisha Group',
    description: 'Official press releases and announcements from Jigisha Group of Companies.',
};

const releases = [
    { date: 'April 2026', title: 'Jigisha Group Announces Expansion to 5 New States', summary: 'Jigisha Group of Companies announces the establishment of new operational hubs in Rajasthan, Odisha, Assam, Telangana, and Kerala, strengthening its pan-India industrial supply network.' },
    { date: 'March 2026', title: 'Jigisha Railtech Receives RDSO Approval for KAWACH Components', summary: 'Jigisha Railtech Pvt Ltd has received RDSO approval for its range of KAWACH Automatic Train Protection system components, enabling supply to Indian Railways\' national KAWACH rollout programme.' },
    { date: 'March 2026', title: 'Jigisha International Signs MOU with UAE Industrial Partner', summary: 'Jigisha International Pvt Ltd has signed a Memorandum of Understanding with a leading UAE industrial distributor for the export of Indian railway and electrical components to the Middle East market.' },
    { date: 'February 2026', title: 'JiSHAbot AI Platform Processes 10,000th Industrial RFQ', summary: 'Jigisha Infotech\'s JiSHAbot AI assistant has processed its 10,000th industrial Request for Quotation, demonstrating the platform\'s growing adoption across India\'s industrial procurement ecosystem.' },
    { date: 'January 2026', title: 'Jigisha Green Receives MNRE Approval for Solar Pump Programme', summary: 'Jigisha Green Pvt Ltd has received approval from the Ministry of New and Renewable Energy (MNRE) for its solar pump programme, enabling participation in government-subsidised agricultural solar schemes.' },
];

export default function PressReleasesPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Official Announcements"
                heading="Press Releases"
                subtitle="Official announcements and press releases from Jigisha Group of Companies."
                breadcrumbs={[{ label: 'Media', href: '/media' }, { label: 'Press Releases' }]}
            />
            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <div className={styles.prList}>
                        {releases.map(r => (
                            <div key={r.title} className={styles.prItem}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                    <Badge variant="default" size="sm">Press Release</Badge>
                                    <span className={styles.prDate}>{r.date}</span>
                                </div>
                                <h3 className={styles.prTitle}>{r.title}</h3>
                                <p className={styles.prSummary}>{r.summary}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <CTAStrip variant="navy" heading="Media enquiries?" body="Contact our communications team for interviews, press kits, and media partnerships." primaryHref="/contact" primaryLabel="Media Contact" />
        </div>
    );
}
