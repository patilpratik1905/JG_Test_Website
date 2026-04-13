import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import JobFilter from '@/components/features/JobFilter';
import styles from '../careers.module.css';
import careersData from '@/lib/data/careers.json';
import type { Job } from '@/components/features/JobFilter';

export const metadata: Metadata = {
    title: 'Current Openings | Careers | Jigisha Group',
    description: 'Apply for roles in Procurement, Engineering, Sales, and Technology at Jigisha Group of Companies.',
};

const activeJobs = (careersData as Job[]).filter(j => j.active);

export default function OpeningsPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Join The Team"
                heading="Current Openings"
                subtitle={`${activeJobs.length} active roles across our 19 subsidiaries. Hiring across all 5 regional hubs and Bhopal HQ.`}
                breadcrumbs={[
                    { label: 'Careers', href: '/careers/life-at-jigisha' },
                    { label: 'Openings' },
                ]}
            />
            <section className={styles.contentSection}>
                <div className={styles.inner}>
                    <JobFilter jobs={activeJobs} />
                </div>
            </section>
            <CTAStrip
                variant="navy"
                heading="Learn more about our culture"
                body="See why top industrial talent chooses Jigisha Group."
                primaryHref="/careers/life-at-jigisha"
                primaryLabel="Life at Jigisha"
                secondaryHref="/careers/academy"
                secondaryLabel="Jigisha Academy"
            />
        </div>
    );
}
