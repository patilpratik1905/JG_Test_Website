'use client';

import React, { useEffect, useState, useRef } from 'react';

interface AnimatedCounterProps {
    end: number;
    duration?: number;
    suffix?: string;
    className?: string;
}

export default function AnimatedCounter({
    end,
    duration = 2000,
    suffix = '',
    className = '',
}: AnimatedCounterProps) {
    const [count, setCount] = useState(0);
    const counterRef = useRef<HTMLSpanElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    let startTimestamp: number | null = null;
                    const step = (timestamp: number) => {
                        if (!startTimestamp) startTimestamp = timestamp;
                        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

                        // easeOutExpo for smoother ending
                        const easeOutProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

                        setCount(Math.floor(easeOutProgress * end));

                        if (progress < 1) {
                            window.requestAnimationFrame(step);
                        } else {
                            setCount(end); // ensure we hit the exact target
                        }
                    };
                    window.requestAnimationFrame(step);
                }
            },
            { threshold: 0.5 }
        );

        const currentRef = counterRef.current;
        if (currentRef) observer.observe(currentRef);

        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, [end, duration, hasAnimated]);

    // Format with commas, e.g. 7500 -> "7,500"
    const formattedCount = count.toLocaleString('en-US');

    return (
        <span ref={counterRef} className={className}>
            {hasAnimated ? formattedCount : '0'}
            {suffix}
        </span>
    );
}
