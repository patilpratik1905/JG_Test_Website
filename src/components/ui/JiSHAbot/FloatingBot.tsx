'use client';

import React, { useState, useEffect } from 'react';
import { Robot } from '@phosphor-icons/react/dist/ssr';
import JiSHAbot from './index';

export default function FloatingBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [showFab, setShowFab] = useState(false);

    useEffect(() => {
        // Delay showing the FAB slightly so it doesn't distract immediately on load
        const timer = setTimeout(() => setShowFab(true), 2000);
        return () => clearTimeout(timer);
    }, []);

    // Listen for custom event to open from anywhere (e.g., home page CTA)
    useEffect(() => {
        const handleOpenBot = () => setIsOpen(true);
        window.addEventListener('openJiSHAbot', handleOpenBot);
        return () => window.removeEventListener('openJiSHAbot', handleOpenBot);
    }, []);

    return (
        <>
            <JiSHAbot isOpen={isOpen} onClose={() => setIsOpen(false)} />

            {showFab && !isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    aria-label="Open JiSHAbot Assistant"
                    style={{
                        position: 'fixed',
                        bottom: 'var(--space-6)',
                        right: 'var(--space-6)',
                        zIndex: 999,
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        background: 'var(--color-primary-900)',
                        color: 'var(--color-accent-500)',
                        border: '2px solid var(--color-accent-400)',
                        boxShadow: 'var(--shadow-xl)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'transform var(--duration-fast)',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <Robot size={32} weight="duotone" />
                </button>
            )}
        </>
    );
}
