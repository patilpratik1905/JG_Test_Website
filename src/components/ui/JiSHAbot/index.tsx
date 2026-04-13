'use client';

import React, { useState } from 'react';
import { X, PaperPlaneRight, Robot } from '@phosphor-icons/react/dist/ssr';
import styles from './JiSHAbot.module.css';

interface JiSHAbotProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function JiSHAbot({ isOpen, onClose }: JiSHAbotProps) {
    const [messages, setMessages] = useState([
        { role: 'bot', text: "Hello! I am JiSHAbot, Jigisha Group's intelligent assistant. I can help you find products, view subisidiaries, or submit an RFQ. How can I assist you today?" }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (text: string) => {
        if (!text.trim()) return;
        setMessages([...messages, { role: 'user', text }]);
        setInput('');

        // Simulate reply
        setTimeout(() => {
            setMessages(prev => [
                ...prev,
                { role: 'bot', text: 'Thank you for your message. Currently, I am operating in demonstration mode. Please use the main navigation or contact page for direct support.' }
            ]);
        }, 1000);
    };

    if (!isOpen) return null;

    return (
        <div className={`${styles.overlay} ${isOpen ? styles.open : ''}`} aria-hidden={!isOpen}>
            <div className={styles.botWindow} role="dialog" aria-label="JiSHAbot AI Assistant">

                <div className={styles.header}>
                    <div className={styles.headerLeft}>
                        <div className={styles.botIcon} aria-hidden="true">
                            <Robot size={24} weight="duotone" />
                        </div>
                        <div>
                            <div className={styles.botTitle}>JiSHAbot</div>
                            <div className={styles.botStatus}><span className={styles.statusDot} /> Online</div>
                        </div>
                    </div>
                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close assistant">
                        <X size={16} weight="bold" />
                    </button>
                </div>

                <div className={styles.chatArea}>
                    {messages.map((msg, i) => (
                        <div key={i} className={`${styles.message} ${styles[msg.role]}`}>
                            {msg.text}
                        </div>
                    ))}

                    {messages.length === 1 && (
                        <div className={styles.quickReplies}>
                            <button className={styles.quickBtn} onClick={() => handleSend('I want to submit an RFQ')}>I want to submit an RFQ</button>
                            <button className={styles.quickBtn} onClick={() => handleSend('What services do you provide for Railways?')}>What services do you provide for Railways?</button>
                            <button className={styles.quickBtn} onClick={() => handleSend('Where are your warehouses located?')}>Where are your warehouses located?</button>
                        </div>
                    )}
                </div>

                <div className={styles.inputArea}>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="Type your message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                    />
                    <button className={styles.sendBtn} onClick={() => handleSend(input)} aria-label="Send message">
                        <PaperPlaneRight size={20} weight="fill" />
                    </button>
                </div>

            </div>
        </div>
    );
}
