'use client';

import { useEffect, useRef, useState } from 'react';
import {
    ClipboardText, MagnifyingGlass, FileText,
    ShieldCheck, Truck, Headset,
} from '@phosphor-icons/react/dist/ssr';
import styles from './ProcessTimeline.module.css';

const steps = [
    { step: '01', title: 'Requirement Capture', desc: 'Client submits RFQ via portal, JiSHAbot, email, or direct contact. Requirement is logged, categorised, and routed to the relevant subsidiary.', Icon: ClipboardText },
    { step: '02', title: 'Sourcing & Matching', desc: 'Our procurement AI matches the requirement against 7,500+ approved vendors. RDSO compliance, quality certifications, and delivery timelines are verified.', Icon: MagnifyingGlass },
    { step: '03', title: 'Quotation & Approval', desc: 'Competitive quotation submitted within 24 hours. Client approves. Purchase order raised against the approved vendor network.', Icon: FileText },
    { step: '04', title: 'Quality Assurance', desc: 'Pre-dispatch inspection at vendor facility or Jigisha warehouse. RDSO-grade quality checks for railway and defence items.', Icon: ShieldCheck },
    { step: '05', title: 'Logistics & Delivery', desc: 'Jigisha Logistics coordinates multimodal freight, customs (for imports), and last-mile delivery to site, depot, or plant.', Icon: Truck },
    { step: '06', title: 'Post-Delivery Support', desc: 'AMC, ICBMRO, and BMRO teams provide ongoing maintenance, repair, and overhaul support. JiSHAbot handles post-sales queries 24×7.', Icon: Headset },
];

export default function ProcessTimeline() {
    const [activeStep, setActiveStep] = useState<number | null>(null);
    const [visible, setVisible] = useState(false);
    const [lineWidth, setLineWidth] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    /* ── Entrance: trigger when scrolled into view ── */
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
            { threshold: 0.1 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    /* ── Animate connector line after cards appear ── */
    useEffect(() => {
        if (!visible) return;
        const t = setTimeout(() => setLineWidth(100), steps.length * 70 + 150);
        return () => clearTimeout(t);
    }, [visible]);

    return (
        <div className={styles.wrapper} ref={containerRef} aria-label="Process steps">

            {/* ── Connector line (desktop) ── */}
            <div className={styles.connectorTrack} aria-hidden="true">
                <div className={styles.connectorFill} style={{ width: `${lineWidth}%` }} />
            </div>

            {/* ── Vertical line (mobile) ── */}
            <div className={styles.verticalTrack} aria-hidden="true" />

            <div className={styles.stepsRow} role="list">
                {steps.map(({ step, title, desc, Icon }, i) => {
                    const isActive = activeStep === i;
                    const isShrunk = activeStep !== null && !isActive;

                    return (
                        <div
                            key={step}
                            role="listitem"
                            tabIndex={0}
                            aria-label={`Step ${step}: ${title}`}
                            aria-expanded={isActive}
                            className={[
                                styles.stepCard,
                                visible ? styles.stepVisible : '',
                                isActive ? styles.stepActive : '',
                                isShrunk ? styles.stepShrunk : '',
                            ].join(' ')}
                            style={{ transitionDelay: visible ? `${i * 70}ms` : '0ms' }}
                            onMouseEnter={() => setActiveStep(i)}
                            onMouseLeave={() => setActiveStep(null)}
                            onFocus={() => setActiveStep(i)}
                            onBlur={() => setActiveStep(null)}
                        >
                            {/* Node dot on connector line */}
                            <div className={`${styles.nodeDot} ${isActive ? styles.nodeDotActive : ''}`} aria-hidden="true" />

                            {/* Top row: icon + step number (always visible) */}
                            <div className={styles.cardTop}>
                                <div className={`${styles.iconWrap} ${isActive ? styles.iconActive : ''}`} aria-hidden="true">
                                    <Icon size={22} weight="duotone" />
                                </div>
                                <span className={styles.stepNum}>{step}</span>
                            </div>

                            {/* Title (always visible) */}
                            <h3 className={styles.stepTitle}>{title}</h3>

                            {/* Description — fades + slides in on expand */}
                            <p className={`${styles.stepDesc} ${isActive ? styles.stepDescVisible : ''}`}>
                                {desc}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
