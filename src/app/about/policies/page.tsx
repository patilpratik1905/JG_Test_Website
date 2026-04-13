import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';

export const metadata: Metadata = {
    title: 'Corporate Policies | About Jigisha Group',
    description: 'Jigisha Group\'s corporate governance, quality policies, RDSO compliance, and environmental standards spanning 19 subsidiaries.',
};

export default function PoliciesPage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Governance"
                heading="Corporate Policies & Compliance"
                subtitle="As a key supplier to Indian Railways, Defence, and major PSUs, Jigisha Group operates under the strictest standards of quality, transparency, and regulatory compliance."
                breadcrumbs={[{ label: 'About Us', href: '/about' }, { label: 'Policies' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <div className={styles.splitGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>Quality Assurance</span>
                            <h2 className={styles.sectionHeading}>Zero Defect, Zero Default</h2>
                            <p className={styles.sectionBody}>Our quality policy is anchored in the "Zero Defect, Zero Default" philosophy. When supplying to critical infrastructure like Indian Railways or Metro systems, there is no margin for error.</p>
                            <p className={styles.sectionBody}>Every one of the 3 million+ products listed in our industrial supermarket undergoes multi-tier vetting. For railway components, we strictly adhere to rigorous RDSO (Research Designs & Standards Organisation) and CORE specifications.</p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">📋</div>
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Core Policies</span>
                    <h2 className={styles.sectionHeading}>Corporate Governance Framework</h2>
                    <div className={styles.policyGrid}>
                        {[
                            { emoji: '🛡️', title: 'Anti-Bribery & Corruption Policy', desc: 'Strict zero-tolerance policy against any form of kickbacks, bribery, or unethical practices during vendor onboarding, government procurement (GeM/IREPS), or private contracts.' },
                            { emoji: '🔒', title: 'Data Privacy & Security', desc: 'Governing the Jigisha Infotech digital ecosystem (28+ properties). Strict compliance with the DPDP Act, ensuring all buyer and vendor data is encrypted and secure.' },
                            { emoji: '🌿', title: 'Environmental Health & Safety (EHS)', desc: 'Mandating safe working environments across our Bhanpur manufacturing facility, 200+ warehouses, and EPC project sites, adhering to ISO 14001:2015 standards.' },
                            { emoji: '⚖️', title: 'Vendor Code of Conduct', desc: 'All 7,500+ vendors must comply with fair labour practices, anti-child-labour laws, and environmental standards to remain active on the jigisha.store network.' },
                            { emoji: '🚂', title: 'Railway Compliance Protocol', desc: 'Specialised internal policy governing the procurement, inspection, and supply of RDSO-critical items to ensure zero instances of substandard supply to national infrastructure.' },
                            { emoji: '💼', title: 'Diversity & Equal Opportunity', desc: 'A commitment to meritocracy across all 19 group companies, promoting equal hiring across all 12 career streams irrespective of gender, religion, or background.' },
                        ].map((policy) => (
                            <div key={policy.title} className={styles.policyCard}>
                                <div className={styles.policyIcon} aria-hidden="true">{policy.emoji}</div>
                                <div>
                                    <h3 className={styles.policyTitle}>{policy.title}</h3>
                                    <p className={styles.policyDesc}>{policy.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip variant="navy" heading="Need detailed policy documents?" body="For vendor onboarding compliance or client empanelment documents, please contact our administrative desk." primaryHref="/contact" primaryLabel="Contact Admin" secondaryHref="https://www.jigisha.store" secondaryLabel="Vendor Portal" />
        </div>
    );
}
