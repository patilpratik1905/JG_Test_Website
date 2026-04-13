'use client';

import React, { useState } from 'react';
import { Input, Select, Textarea } from '@/components/ui/FormField';
import styles from '@/components/forms/forms.module.css';

const streamOptions = [
    { value: 'engineering-technology', label: 'Engineering & Technology' },
    { value: 'railways-metro', label: 'Railways & Metro' },
    { value: 'installation-services', label: 'Installation & Services' },
    { value: 'supply-chain-procurement', label: 'Supply Chain & Procurement' },
    { value: 'industrial-sales-marketing', label: 'Industrial Sales & Marketing' },
    { value: 'operations-admin', label: 'Operations & Admin' },
    { value: 'technology-innovation', label: 'Technology & Innovation' },
    { value: 'defence-aerospace', label: 'Defence & Aerospace' },
    { value: 'agro-pharma', label: 'Agro & Pharma' },
    { value: 'media-communications', label: 'Media & Communications' },
    { value: 'finance-legal', label: 'Finance & Legal' },
    { value: 'internships-trainees', label: 'Internships & Trainees' },
];

const expOptions = [
    { value: 'Fresher', label: 'Fresher (0 years)' },
    { value: '0-2 yrs', label: '0–2 Years' },
    { value: '2-5 yrs', label: '2–5 Years' },
    { value: '5-10 yrs', label: '5–10 Years' },
    { value: '10-15 yrs', label: '10–15 Years' },
    { value: '15+ yrs', label: '15+ Years' },
];

const locationOptions = [
    { value: 'Bhopal HQ', label: 'Bhopal HQ' },
    { value: 'Ahmedabad RO', label: 'Ahmedabad RO' },
    { value: 'Delhi NCR', label: 'Delhi NCR' },
    { value: 'Mumbai', label: 'Mumbai' },
    { value: 'Chennai', label: 'Chennai' },
    { value: 'Hyderabad', label: 'Hyderabad' },
    { value: 'Kolkata', label: 'Kolkata' },
    { value: 'Pan-India', label: 'Pan-India (Open to Relocation)' },
    { value: 'Remote', label: 'Remote' },
];

export default function ApplyForm() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(r => setTimeout(r, 1200));
        setSuccess(true);
        setLoading(false);
    };

    if (success) {
        return (
            <div className={styles.successState} role="status" aria-live="polite">
                <div className={styles.successIcon} aria-hidden="true">✓</div>
                <h3 className={styles.successHeading}>Application Submitted!</h3>
                <p className={styles.successBody}>
                    Thank you for applying to Jigisha Group. Our HR team will review your application and contact you within 5 business days. For urgent queries, email <a href="mailto:careers@jigisha.co.in">careers@jigisha.co.in</a>.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className={styles.formGrid} noValidate>
            <Input label="Full Name" id="apply-name" type="text" required placeholder="Your full name" autoComplete="name" />
            <Input label="Email Address" id="apply-email" type="email" required placeholder="you@email.com" autoComplete="email" />
            <Input label="Phone / WhatsApp" id="apply-phone" type="tel" required placeholder="+91 XXXXX XXXXX" autoComplete="tel" />
            <Input label="Current City" id="apply-city" type="text" required placeholder="City you are based in" />
            <Select label="Career Stream" id="apply-stream" required fullWidth options={streamOptions} placeholder="Select your domain..." />
            <Select label="Experience Level" id="apply-exp" required options={expOptions} placeholder="Select experience..." />
            <Select label="Preferred Location" id="apply-location" required options={locationOptions} placeholder="Select location..." />
            <Input label="Current / Last Employer" id="apply-employer" type="text" placeholder="Company name (or 'Fresher')" />
            <Textarea
                label="Why Jigisha Group?"
                id="apply-why"
                required
                fullWidth
                rows={4}
                placeholder="Tell us why you want to join Jigisha Group and what you bring to the team..."
            />
            <Textarea
                label="LinkedIn / Portfolio URL"
                id="apply-links"
                fullWidth
                rows={2}
                placeholder="https://linkedin.com/in/yourprofile"
                helper="Optional — paste your LinkedIn, GitHub, or portfolio link."
            />
            <div className={styles.submitRow}>
                <button type="submit" disabled={loading} className={styles.submitBtn} aria-busy={loading}>
                    {loading ? 'Submitting Application…' : 'Submit Application'}
                </button>
            </div>
        </form>
    );
}
