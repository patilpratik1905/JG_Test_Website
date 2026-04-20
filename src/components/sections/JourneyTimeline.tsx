'use client';

import { useEffect, useRef, useState } from 'react';
import {
    Buildings, Train, GitBranch, Storefront,
    MapPin, Robot, Globe,
} from '@phosphor-icons/react/dist/ssr';
import styles from './JourneyTimeline.module.css';

const milestones = [
    { year: '2020', title: 'Foundation', desc: "Jigisha Enterprises established in Bhopal, Madhya Pradesh with a vision to become India's Industrial Universe.", Icon: Buildings },
    { year: '2021', title: 'First Railway Contract', desc: 'Secured first RDSO-approved supply contract with Indian Railways. Enrolled on IREPS & GeM platforms.', Icon: Train },
    { year: '2022', title: 'Subsidiary Expansion', desc: 'Incorporated Jigisha Railtech, Jigisha International, and Jigisha Infotech. Established Ahmedabad registered office.', Icon: GitBranch },
    { year: '2023', title: 'Industrial Supermarket', desc: 'Launched jigisha.store vendor portal and jigisha.online buyer portal. Crossed 1M+ product listings.', Icon: Storefront },
    { year: '2024', title: 'Pan-India Network', desc: 'Opened 5 regional hubs across India. Crossed 7,500+ approved vendors across 500+ product categories.', Icon: MapPin },
    { year: '2025', title: 'KAWACH & JiSHAbot', desc: 'Railtech commences KAWACH system deliveries. JiSHAbot AI assistant goes live across all platforms.', Icon: Robot },
    { year: '2026', title: 'The Industrial Universe', desc: '19 Group Companies. 3M+ Products. 28+ Digital Properties. Expanding internationally to 15 target nations.', Icon: Globe },
];

interface ParallaxOffset { x: number; y: number }

export default function JourneyTimeline() {
    const [activeStep, setActiveStep] = useState<number | null>(null);
    const [visible, setVisible] = useState(false);
    const [lineWidth, setLineWidth] = useState(0);
    // per-card mouse parallax offsets
    const [parallax, setParallax] = useState<ParallaxOffset[]>(
        milestones.map(() => ({ x: 0, y: 0 }))
    );
    const wrapperRef = useRef<HTMLDivElement>(null);

    /* ── Entrance on scroll into view ── */
    useEffect(() => {
        const el = wrapperRef.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
            { threshold: 0.1 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    /* ── Animate progress line after entrance ── */
    useEffect(() => {
        if (!visible) return;
        const t = setTimeout(() => setLineWidth(100), milestones.length * 60 + 100);
        return () => clearTimeout(t);
    }, [visible]);

    /* ── Per-card mouse parallax ── */
    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>, i: number) {
        const rect = e.currentTarget.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        // normalise to [-1, 1]
        const nx = (e.clientX - cx) / (rect.width / 2);
        const ny = (e.clientY - cy) / (rect.height / 2);
        setParallax(prev => {
            const next = [...prev];
            next[i] = { x: nx * 5, y: ny * 4 }; // max 5px / 4px shift
            return next;
        });
    }

    function handleMouseLeave(i: number) {
        setActiveStep(null);
        setParallax(prev => {
            const next = [...prev];
            next[i] = { x: 0, y: 0 };
            return next;
        });
    }

    return (
        <div className={styles.wrapper} ref={wrapperRef}>

            {/* ════════════════════════════════
                DESKTOP — horizontal lens layout
            ════════════════════════════════ */}
            <div className={styles.scrollArea}>
                <div className={styles.track}>

                    {/* Timeline line */}
                    <div className={styles.lineTrack} aria-hidden="true">
                        <div className={styles.lineFill} style={{ width: `${lineWidth}%` }} />
                    </div>

                    {/* Cards */}
                    <div className={styles.cardsRow} role="list">
                        {milestones.map(({ year, title, desc, Icon }, i) => {
                            const isActive = activeStep === i;
                            const px = parallax[i];

                            return (
                                <div
                                    key={year}
                                    role="listitem"
                                    tabIndex={0}
                                    aria-label={`${year}: ${title}`}
                                    className={[
                                        styles.card,
                                        visible ? styles.cardVisible : '',
                                        isActive ? styles.cardActive : '',
                                    ].join(' ')}
                                    style={{ transitionDelay: visible ? `${i * 55}ms` : '0ms' }}
                                    onMouseEnter={() => setActiveStep(i)}
                                    onMouseMove={e => handleMouseMove(e, i)}
                                    onMouseLeave={() => handleMouseLeave(i)}
                                    onFocus={() => setActiveStep(i)}
                                    onBlur={() => { setActiveStep(null); }}
                                >
                                    {/* Node dot on the line */}
                                    <div
                                        className={`${styles.nodeDot} ${isActive ? styles.nodeDotActive : ''}`}
                                        aria-hidden="true"
                                    />

                                    {/* Icon — parallax layer A (moves +) */}
                                    <div
                                        className={`${styles.iconWrap} ${isActive ? styles.iconActive : ''}`}
                                        aria-hidden="true"
                                        style={isActive ? {
                                            transform: `translate(${px.x * 0.6}px, ${px.y * 0.6}px) scale(1.12)`,
                                        } : undefined}
                                    >
                                        <Icon size={20} weight="duotone" />
                                    </div>

                                    {/* Year — parallax layer B (moves opposite) */}
                                    <span
                                        className={styles.year}
                                        style={isActive ? {
                                            transform: `translate(${-px.x * 0.4}px, ${-px.y * 0.4}px)`,
                                        } : undefined}
                                    >
                                        {year}
                                    </span>

                                    {/* Title */}
                                    <h3 className={styles.title}>{title}</h3>

                                    {/* Description — fades in, no layout shift */}
                                    <p className={`${styles.desc} ${isActive ? styles.descVisible : ''}`}>
                                        {desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* ════════════════════════════════
                MOBILE — vertical layout
            ════════════════════════════════ */}
            <div className={styles.mobileList} aria-label="Company journey">
                {milestones.map(({ year, title, desc, Icon }, i) => (
                    <div
                        key={`m-${year}`}
                        className={`${styles.mobileItem} ${visible ? styles.mobileItemVisible : ''}`}
                        style={{ transitionDelay: visible ? `${i * 60}ms` : '0ms' }}
                    >
                        <div className={styles.mobileNode} aria-hidden="true">
                            <div className={styles.mobileNodeInner} />
                        </div>
                        <div className={styles.mobileCard}>
                            <div className={styles.mobileCardTop}>
                                <div className={styles.mobileIconWrap} aria-hidden="true">
                                    <Icon size={16} weight="duotone" />
                                </div>
                                <span className={styles.mobileYear}>{year}</span>
                            </div>
                            <h3 className={styles.mobileTitle}>{title}</h3>
                            <p className={styles.mobileDesc}>{desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
