'use client';

import { useEffect, useState } from 'react';
import styles from './about.module.css';

const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'vision', label: 'Vision & Mission' },
    { id: 'values', label: 'Values' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'how-we-work', label: 'How We Work' },
    { id: 'strategy', label: 'Strategy' },
    { id: 'infrastructure', label: 'Infrastructure' },
    { id: 'policies', label: 'Policies' },
    { id: 'csr', label: 'CSR' },
];

export default function AboutInPageNav() {
    const [activeId, setActiveId] = useState<string>('overview');

    useEffect(() => {
        const observers: IntersectionObserver[] = [];

        sections.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (!el) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setActiveId(id);
                    }
                },
                // Trigger when section crosses the top 30% of the viewport
                { rootMargin: '-10% 0px -60% 0px', threshold: 0 }
            );

            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, []);

    return (
        <nav className={styles.inPageNav} aria-label="Page sections">
            <div className={styles.inPageNavInner}>
                {sections.map((s) => (
                    <a
                        key={s.id}
                        href={`#${s.id}`}
                        className={`${styles.inPageNavLink} ${activeId === s.id ? styles.inPageNavLinkActive : ''}`}
                        aria-current={activeId === s.id ? 'true' : undefined}
                    >
                        {s.label}
                    </a>
                ))}
            </div>
        </nav>
    );
}
