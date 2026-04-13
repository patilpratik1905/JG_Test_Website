import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import RFQForm from '@/components/forms/RFQForm';
import styles from '../products.module.css';

export const metadata: Metadata = {
    title: 'Request for Quote (RFQ) | Jigisha Group',
    description: 'Submit your industrial procurement requirements, Bill of Materials, or tenders to Jigisha Group for immediate quotation.',
};

export default function RFQPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Procurement"
                heading="Submit Request for Quote"
                subtitle="Share your Bill of Materials (BOM) or requirements. Our intelligent sourcing network will match your needs with our 7,500+ approved vendors across India."
                breadcrumbs={[{ label: 'Products', href: '/products' }, { label: 'Submit RFQ' }]}
            />

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <div className={styles.formWrapper}>
                        <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
                            <h2 style={{ fontSize: 'var(--text-heading-lg)', color: 'var(--color-primary-800)', marginBottom: 'var(--space-2)' }}>Requirement Form</h2>
                            <p style={{ color: 'var(--color-neutral-600)' }}>All fields marked with an asterisk (*) are required.</p>
                        </div>

                        <RFQForm />

                    </div>
                </div>
            </section>
        </div>
    );
}
