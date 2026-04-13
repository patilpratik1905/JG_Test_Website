import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import CTAStrip from '@/components/sections/CTAStrip';
import styles from '../about.module.css';
import { Buildings, Truck, Wrench, ShieldCheck, Factory, Warehouse } from '@phosphor-icons/react/dist/ssr';

export const metadata: Metadata = {
    title: 'Infrastructure & Hubs | About Jigisha Group',
    description: 'Explore Jigisha Group\'s pan-India infrastructure — HQ in Bhopal, registered office in Ahmedabad, manufacturing in Bhanpur, and 5 regional hubs.',
};

const regionalHubs = [
    { region: 'Central Hub', cities: 'Bhopal · Indore · Jabalpur · Raipur' },
    { region: 'West Hub', cities: 'Ahmedabad · Surat · Mumbai · Pune' },
    { region: 'North Hub', cities: 'Delhi NCR · Jaipur · Lucknow · Chandigarh' },
    { region: 'East Hub', cities: 'Kolkata · Bhubaneswar · Patna · Guwahati' },
    { region: 'South Hub', cities: 'Chennai · Bengaluru · Hyderabad · Kochi' },
];

export default function InfrastructurePage() {
    return (
        <div className={styles.pageWrapper}>
            <PageHero
                eyebrow="Our Backbone"
                heading="Pan-India Infrastructure & Regional Hub Network"
                subtitle="Jigisha Group's operational backbone supports 7,500+ vendors, 3M+ products, and uninterrupted service delivery across every state in India."
                breadcrumbs={[{ label: 'About Us', href: '/about' }, { label: 'Infrastructure & Hubs' }]}
            />

            <section className={`${styles.contentSection} ${styles.light}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Corporate Infrastructure</span>
                    <h2 className={styles.sectionHeading}>Headquarters & Manufacturing</h2>
                    <div className={styles.splitGrid}>
                        <div>
                            <h3 className={styles.cardHeading}>Group Headquarters (Bhopal)</h3>
                            <p className={styles.sectionBody}>Located at Rachna Tower, Bhopal, the Group HQ serves as the strategic nervous center for all 19 subsidiaries. It houses the central procurement intelligence team, Jigisha Infotech's data centre, and the national customer support operations for the 3M+ product supermarket.</p>

                            <h3 className={styles.cardHeading} style={{ marginTop: 'var(--space-6)' }}>Registered Office (Ahmedabad)</h3>
                            <p className={styles.sectionBody}>Our corporate finance, international trade compliance, and legal operations are managed from I Square Corporate Park, Science City Road, Ahmedabad, positioning us perfectly for port-based global logistics.</p>

                            <h3 className={styles.cardHeading} style={{ marginTop: 'var(--space-6)' }}>Manufacturing Works (Bhanpur)</h3>
                            <p className={styles.sectionBody}>The primary manufacturing and fabrication facility at Radhe Dham, Bhanpur (Bhopal) handles precision CNC machining, custom fabrication, and MRO operations for industrial and railway clients.</p>
                        </div>
                        <div className={styles.imagePlaceholder} aria-hidden="true">🏢</div>
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.tinted}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow}>Logistics & Warehousing</span>
                    <h2 className={styles.sectionHeading}>200+ Specialised Warehouses</h2>
                    <p className={styles.sectionBody} style={{ maxWidth: '800px', marginBottom: 'var(--space-8)' }}>
                        To manage India's largest industrial supermarket, Jigisha Group operates a distributed warehousing network, ensuring just-in-time delivery for critical industrial, railway, and defence projects.
                    </p>
                    <div className={styles.cardGrid}>
                        {[
                            { Icon: Warehouse, title: 'Dedicated Storage', desc: 'Climate-controlled storage for aerospace, electronic (S&T), and pharmaceutical components.' },
                            { Icon: Factory, title: 'Heavy Industrial Yards', desc: 'Open yards and heavy-duty warehouses for rails, sleepers, OHE masts, and raw materials.' },
                            { Icon: Truck, title: 'Last-Mile Logistics', desc: 'Integrated fleet operations ensuring timely delivery directly to railway yards and factory floors.' },
                            { Icon: Wrench, title: 'ICBMRO Centres', desc: 'Regional workshops equipped for Inspection, Condition-Based Monitoring, Repair, and Overhaul.' },
                        ].map(({ Icon, title, desc }) => (
                            <div key={title} className={styles.card}>
                                <div className={styles.cardIcon}><Icon size={24} weight="duotone" /></div>
                                <h3 className={styles.cardHeading}>{title}</h3>
                                <p className={styles.cardBody}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`${styles.contentSection} ${styles.dark}`}>
                <div className={styles.inner}>
                    <span className={styles.sectionEyebrow} style={{ color: 'var(--color-accent-300)' }}>National Network</span>
                    <h2 className={styles.sectionHeading} style={{ color: '#ffffff' }}>5 Regional Hubs</h2>
                    <p className={styles.sectionBody} style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 'var(--space-8)' }}>
                        Our operations are decentralised across 5 regional hubs to ensure rapid response times, local vendor management, and close proximity to railway zones and industrial corridors.
                    </p>
                    <div className={styles.hubGrid}>
                        {regionalHubs.map((hub) => (
                            <div key={hub.region} className={styles.hubCard}>
                                <h3 className={styles.hubRegion}>{hub.region}</h3>
                                <p className={styles.hubCities}>{hub.cities}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTAStrip variant="white" heading="Want to supply to our network?" body="Join 7,500+ approved vendors supplying to Indian Railways and industry." primaryHref="https://www.jigisha.store" primaryLabel="Vendor Portal" secondaryHref="/contact" secondaryLabel="Contact Operations" />
        </div>
    );
}
