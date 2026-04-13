'use client';

import React, { useState } from 'react';
import { Input, Select, Textarea } from '@/components/ui/FormField';
import styles from './forms.module.css';

const industryOptions = [
    { value: 'Railways', label: 'Indian Railways' },
    { value: 'Metro', label: 'Metro Rail (MRTS)' },
    { value: 'Defence', label: 'Defence & Aerospace' },
    { value: 'Energy', label: 'Energy & Power' },
    { value: 'Healthcare', label: 'Healthcare & Pharma' },
    { value: 'Agriculture', label: 'Agriculture / FPO' },
    { value: 'Manufacturing', label: 'Heavy Manufacturing' },
    { value: 'Construction', label: 'Construction / EPC' },
    { value: 'Logistics', label: 'Logistics & Warehousing' },
    { value: 'Other', label: 'Other' },
];

export default function RFQForm() {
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
                <h3 className={styles.successHeading}>RFQ Submitted Successfully</h3>
                <p className={styles.successBody}>
                    Our procurement team will review your requirements and respond within 24 hours.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className={styles.formGrid} noValidate>
            <Input
                label="Full Name"
                id="rfq-name"
                type="text"
                required
                placeholder="Your full name"
                autoComplete="name"
            />
            <Input
                label="Company Name"
                id="rfq-company"
                type="text"
                required
                placeholder="Organisation / Company"
                autoComplete="organization"
            />
            <Input
                label="Email Address"
                id="rfq-email"
                type="email"
                required
                placeholder="you@company.com"
                autoComplete="email"
            />
            <Input
                label="Phone / WhatsApp"
                id="rfq-phone"
                type="tel"
                required
                placeholder="+91 XXXXX XXXXX"
                autoComplete="tel"
            />
            <Select
                label="Primary Industry"
                id="rfq-industry"
                required
                fullWidth
                options={industryOptions}
                placeholder="Select your industry..."
            />
            <Textarea
                label="Requirement Details / Bill of Materials"
                id="rfq-details"
                required
                fullWidth
                rows={5}
                placeholder="Paste your item list, specifications, quantities, or link to BOQ / tender document..."
                helper="Attach a spec sheet or drawing? Email it to rfq@jigisha.co.in with your reference number."
            />
            <div className={styles.submitRow}>
                <button
                    type="submit"
                    disabled={loading}
                    className={styles.submitBtn}
                    aria-busy={loading}
                >
                    {loading ? 'Submitting RFQ…' : 'Submit Request for Quote'}
                </button>
            </div>
        </form>
    );
}
