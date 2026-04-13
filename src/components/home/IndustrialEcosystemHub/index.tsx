'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './IndustrialEcosystemHub.module.css';

export interface EcosystemNode {
    id: string;
    name: string;
    slug: string;
}

interface IndustrialEcosystemHubProps {
    nodes: EcosystemNode[];
}

export default function IndustrialEcosystemHub({ nodes }: IndustrialEcosystemHubProps) {
    const [hoveredNode, setHoveredNode] = useState<string | null>(null);
    const [isHoveringCenter, setIsHoveringCenter] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const radius = 260; // Spread radius in px for desktop

    if (!mounted) return null; // Avoid hydration mismatch on animated/positioned elements

    return (
        <div className={styles.ecosystemWrapper}>
            <div className={styles.desktopRadial}>
                {/* SVG Connection Lines */}
                <svg className={styles.connectionsSvg}>
                    {nodes.map((node, index) => {
                        const angle = (index / nodes.length) * 2 * Math.PI;
                        // Target is a point slightly short of the radius so the line stops clean at the node
                        const targetRadius = radius - 55;
                        const endX = 300 + targetRadius * Math.cos(angle);
                        const endY = 300 + targetRadius * Math.sin(angle);

                        // Generate a subtle S-curve
                        const ctrl1X = 300 + (targetRadius * 0.4) * Math.cos(angle - 0.2);
                        const ctrl1Y = 300 + (targetRadius * 0.4) * Math.sin(angle - 0.2);
                        const ctrl2X = 300 + (targetRadius * 0.6) * Math.cos(angle + 0.2);
                        const ctrl2Y = 300 + (targetRadius * 0.6) * Math.sin(angle + 0.2);

                        const isHighlighted = isHoveringCenter || hoveredNode === node.id;
                        const isFaded = !isHoveringCenter && hoveredNode !== null && hoveredNode !== node.id;

                        return (
                            <path
                                key={`line-${node.id}`}
                                d={`M 300 300 C ${ctrl1X} ${ctrl1Y}, ${ctrl2X} ${ctrl2Y}, ${endX} ${endY}`}
                                className={`
                  ${styles.connectionLine} 
                  ${isHighlighted ? styles.lineHighlighted : ''} 
                  ${isFaded ? styles.lineFaded : ''}
                `}
                            />
                        );
                    })}
                </svg>

                {/* Central Hub */}
                <div
                    className={styles.centralHub}
                    onMouseEnter={() => setIsHoveringCenter(true)}
                    onMouseLeave={() => setIsHoveringCenter(false)}
                >
                    <div className={styles.hubInner}>
                        <span className={styles.hubTitle}>Jigisha<br />Ecosystem</span>
                        <div className={styles.pulseRing}></div>
                    </div>
                </div>

                {/* Orbiting Nodes */}
                {nodes.map((node, index) => {
                    const angle = (index / nodes.length) * 360;
                    const isHighlighted = isHoveringCenter || hoveredNode === node.id;
                    const isFaded = !isHoveringCenter && hoveredNode !== null && hoveredNode !== node.id;

                    const formattedName = node.name.replace(' Pvt Ltd', '').replace('Jigisha ', '');

                    return (
                        <div
                            key={node.id}
                            className={styles.orbitNodeWrapper}
                            style={{
                                transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`,
                                zIndex: isHighlighted ? 30 : 10
                            }}
                        >
                            <Link
                                href={`/group/subsidiaries/${node.slug}`}
                                className={`
                  ${styles.orbitNodeInner} 
                  ${isHighlighted ? styles.nodeHighlighted : ''} 
                  ${isFaded ? styles.nodeFaded : ''}
                `}
                                style={{ animationDelay: `${index * 0.08}s` }}
                                onMouseEnter={() => setHoveredNode(node.id)}
                                onMouseLeave={() => setHoveredNode(null)}
                            >
                                <div className={styles.nodeIconWrapper}></div>
                                <div className={styles.nodeLabel}>{formattedName}</div>
                            </Link>
                        </div>
                    );
                })}
            </div>

            {/* Mobile Vertical List Fallback */}
            <div className={styles.mobileList}>
                <div className={styles.mobileHub}>Jigisha Group Ecosystem</div>
                <div className={styles.mobileGrid}>
                    {nodes.map((node) => (
                        <Link
                            key={`mob-${node.id}`}
                            href={`/group/subsidiaries/${node.slug}`}
                            className={styles.mobileNode}
                        >
                            {node.name.replace(' Pvt Ltd', '').replace('Jigisha ', '')}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
