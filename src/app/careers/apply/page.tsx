import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import ApplyForm from './ApplyForm';
import styles from '../careers.module.css';

export const metadata: Metadata = {
    title: 'Apply Now | Careers | Jigisha Group',
    description: 'Submit your application to join Jigisha Group of Companies. Roles across engineering, procurement, technology, and more.',
};

export default function ApplyPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Join The Industrial Universe"
                heading="Apply Now"
                subtitle="Submit your application and our HR team will review it within 5 business days. For urgent applications, email careers@jigisha.co.in."
                breadcrumbs={[
                    { label: 'Careers', href: '/careers/life-at-jigisha' },
                    { label: 'Apply Now' },
                ]}
            />
            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div style={{ maxWidth: '720px', margin: '0 auto' }}>
                        <ApplyForm />
                    </div>
                </div>
            </section>
            <CTAStrip
                variant="navy"
                heading="View all open roles"
                body="Browse our current openings before applying."
                primaryHref="/careers/openings"
                primaryLabel="View Openings"
            />
        </div>
    );
}
