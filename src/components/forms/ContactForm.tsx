'use client';

import React, { useState } from 'react';
import { Input, Select, Textarea } from '@/components/ui/FormField';
import styles from './forms.module.css';

const subjectOptions = [
    { value: 'General Inquiry', label: 'General Inquiry' },
    { value: 'Sales', label: 'Sales & Procurement' },
    { value: 'Vendor', label: 'Vendor Registration' },
    { value: 'Careers', label: 'Careers / HR' },
    { value: 'Support', label: 'Post-Sales Support' },
    { value: 'Media', label: 'Media & Press' },
];

export default function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((res) => setTimeout(res, 1200));
        setSuccess(true);
        setLoading(false);
    };

    if (success) {
        return (
            <div className={styles.successState} role="status" aria-live="polite">
                <div className={styles.successIcon} aria-hidden="true">✓</div>
                <h3 className={styles.successHeading}>Message Sent Successfully</h3>
                <p className={styles.successBody}>
                    Thank you for reaching out. A representative will contact you shortly.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className={styles.formGrid} noValidate>
            <Input
                label="Full Name"
                id="contact-name"
                type="text"
                required
                placeholder="Your name"
                autoComplete="name"
            />
            <Input
                label="Email Address"
                id="contact-email"
                type="email"
                required
                placeholder="you@company.com"
                autoComplete="email"
            />
            <Input
                label="Phone Number"
                id="contact-phone"
                type="tel"
                required
                placeholder="+91 XXXXX XXXXX"
                autoComplete="tel"
            />
            <Select
                label="Subject"
                id="contact-subject"
                required
                options={subjectOptions}
                placeholder="Select subject..."
            />
            <Textarea
                label="Message"
                id="contact-message"
                required
                fullWidth
                rows={4}
                placeholder="How can we help you?"
            />
            <div className={styles.submitRow}>
                <button
                    type="submit"
                    disabled={loading}
                    className={styles.submitBtn}
                    aria-busy={loading}
                >
                    {loading ? 'Sending…' : 'Send Message'}
                </button>
            </div>
        </form>
    );
}
