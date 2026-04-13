'use client';

import React, { useState } from 'react';
import { Input, Textarea } from '@/components/ui/FormField';
import styles from './QuickEnquiryForm.module.css';

export default function QuickEnquiryForm() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((r) => setTimeout(r, 800));
        setSubmitted(true);
        setLoading(false);
    };

    if (submitted) {
        return (
            <div className={styles.successState} role="status" aria-live="polite">
                <div className={styles.successIcon} aria-hidden="true">✓</div>
                <h3 className={styles.successHeading}>Enquiry Received!</h3>
                <p className={styles.successBody}>
                    Our team will contact you within 2 business hours.
                    For urgent support, call{' '}
                    <a href="tel:+918989167888">+91 8989167888</a>.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} aria-label="Quick enquiry form" noValidate>
            <Input
                label="Your Name"
                id="quick-name"
                name="name"
                type="text"
                required
                placeholder="Full name"
                autoComplete="name"
            />
            <Input
                label="Phone / WhatsApp"
                id="quick-phone"
                name="phone"
                type="tel"
                required
                placeholder="+91 XXXXX XXXXX"
                autoComplete="tel"
            />
            <Textarea
                label="Requirement"
                id="quick-message"
                name="message"
                required
                rows={3}
                placeholder="Briefly describe your requirement..."
            />
            <button
                type="submit"
                className={styles.submitBtn}
                disabled={loading}
                aria-busy={loading}
            >
                {loading ? 'Submitting…' : 'Submit Enquiry'}
            </button>
        </form>
    );
}
