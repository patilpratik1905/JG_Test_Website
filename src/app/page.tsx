import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import IndustrialEcosystemHub from '@/components/home/IndustrialEcosystemHub';
import {
  Train,
  Subway,
  ShieldCheck,
  Lightning,
  Factory,
  BuildingOffice,
  Wrench,
  Package,
  MapPin,
  Phone,
  Envelope,
  ArrowRight,
  Robot,
} from '@phosphor-icons/react/dist/ssr';
import styles from './page.module.css';
import subsidiariesData from '@/lib/data/subsidiaries.json';
import QuickEnquiryForm from '@/components/sections/QuickEnquiryForm';
import Card from '@/components/ui/Card';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export const metadata: Metadata = {
  title: 'Jigisha Group — India\'s Largest Industrial Supermarket | The Industrial Universe',
  description:
    '19 Group Companies · 3 Million+ Products · 7,500+ Vendors. Jigisha Group serves Indian Railways, Metro Rail, Defence, PSUs and 28+ industries with complete industrial supply, ICBMRO, EPC, and AMC services across India.',
  openGraph: {
    title: 'Jigisha Group — India\'s Largest Industrial Supermarket',
    description: '19 Group Companies · 3M+ Products · 7,500+ Vendors. Serving Indian Railways, Defence, and Industry with Honesty, Pride & Honour.',
    url: 'https://www.jigisha.co.in',
    type: 'website',
  },
};

/* ─── Data ─── */
const statsData = [
  { num: 19, label: 'Group Companies', suffix: '+' },
  { num: 3, label: 'Million+ Products', suffix: 'M+' },
  { num: 7500, label: 'Approved Vendors', suffix: '+' },
  { num: 28, label: 'Digital Properties', suffix: '+' },
  { num: 200, label: 'Specialised Warehouses', suffix: '+' },
  { num: 5, label: 'Regional Hub Network', suffix: '' },
];

const servicesData = [
  {
    href: '/services/railways',
    eyebrow: 'FlagShip Service',
    heading: 'Services for Indian Railways',
    body: 'Complete railway infrastructure solutions including ICBMRO for coaches, wagons & locos, OHE SITC, KAWACH, S&T, Gati Shakti smart systems, and PMU support.',
    Icon: Train,
    image: '/railway.jpg',
  },
  {
    href: '/services/metro',
    eyebrow: 'Metro Rail',
    heading: 'Metro Rail Services',
    body: 'End-to-end metro rail service suite — rolling stock ICBMRO, E&M systems, fare collection, AFC, CBTC, and station electrification.',
    Icon: Subway,
    image: '/metro.jpg',
  },
  {
    href: '/services/industrial',
    eyebrow: 'Industrial',
    heading: 'Industrial Services',
    body: 'CNC machining, precision fabrication, MRO, industrial automation, and manufacturing support for OEMs, EPCs, and MSMEs.',
    Icon: Factory,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop',
  },
  {
    href: '/services/icbmro',
    eyebrow: 'Specialist Service',
    heading: 'ICBMRO Operations',
    body: 'Inspection, Condition-Based Monitoring, Repair & Overhaul — reducing unplanned downtime for critical industrial assets.',
    Icon: Wrench,
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    href: '/services/epc',
    eyebrow: 'Projects',
    heading: 'EPC Projects',
    body: 'Full Engineering, Procurement & Construction for railway stations, metro depots, industrial plants, and commercial building projects.',
    Icon: BuildingOffice,
    image: '/epc.jpg',
  },
  {
    href: '/services/amc',
    eyebrow: 'Long-Term Contracts',
    heading: 'AMC Contracts',
    body: 'Annual Maintenance Contracts for continuous, uninterrupted performance of railway, metro, and industrial plant operations.',
    Icon: ShieldCheck,
    image: 'https://images.pexels.com/photos/1238864/pexels-photo-1238864.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const industriesData = [
  { label: 'Railways', href: '/industries/railways', color: 'var(--color-cat-railway)', image: '/railway.jpg' },
  { label: 'Metro Rail', href: '/industries/metro-rail', color: 'var(--color-cat-railway)', image: '/metro.jpg' },
  { label: 'Aerospace & Defence', href: '/industries/aerospace-defence', color: 'var(--color-cat-defence)', image: 'https://images.pexels.com/photos/319409/pexels-photo-319409.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { label: 'Energy', href: '/industries/energy', color: 'var(--color-cat-energy)', image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=800&auto=format&fit=crop' },
  { label: 'Healthcare', href: '/industries/healthcare', color: 'var(--color-cat-healthcare)', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop' },
  { label: 'Agriculture', href: '/industries/agriculture', color: 'var(--color-cat-agro)', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop' },
  { label: 'Construction', href: '/industries/construction', color: 'var(--color-cat-engineering)', image: 'https://images.pexels.com/photos/159358/construction-site-build-construction-work-159358.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { label: 'Manufacturing', href: '/industries/manufacturing', color: 'var(--color-cat-technology)', image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?q=80&w=800&auto=format&fit=crop' },
  { label: 'Logistics', href: '/industries/logistics', color: 'var(--color-cat-logistics)', image: 'https://images.pexels.com/photos/1095814/pexels-photo-1095814.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { label: 'Infotech', href: '/industries/infotech', color: 'var(--color-cat-technology)', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop' },
  { label: 'Green Energy', href: '/industries/green-energy', color: 'var(--color-cat-energy)', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800&auto=format&fit=crop' },
  { label: 'Others', href: '/industries/others', color: 'var(--color-cat-railway)', image: 'https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?q=80&w=800&auto=format&fit=crop' },
];

const newsData = [
  {
    category: 'India Business',
    headline: 'Jigisha Railtech Commences KAWACH System Deliveries to Indian Railways',
    date: 'April 2026',
    href: '/media/news/railtech-kawach-delivery',
    image: '/railway_news.jpg',
  },
  {
    category: 'Group News',
    headline: 'Jigisha Group Expands Operations to 5 New States, Strengthens Regional Hub Network',
    date: 'April 2026',
    href: '/media/news/regional-expansion',
    image: 'https://images.pexels.com/photos/159358/construction-site-build-construction-work-159358.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    category: 'Industry',
    headline: 'In-News: Industrial Procurement Digitisation — The Jigisha Infotech Story',
    date: 'March 2026',
    href: '/media/news/infotech-digitisation',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
  },
];

const marqueeItems = [
  { text: 'RDSO Compliant' },
  { text: 'GeM Registered Supplier' },
  { text: 'IREPS Registered' },
  { text: '24×7 Industrial Support' },
  { text: '19 Group Companies' },
  { text: 'Pan-India Operations' },
  { text: '5 Regional Hubs' },
  { text: '7,500+ Approved Vendors' },
  { text: '3 Million+ Products' },
  { text: 'Make in India' },
];

/* ─── Home Page Component ─── */
export default function HomePage() {
  return (
    <>
      {/* ─── SECTION 1: HERO ─── */}
      <section
        className={styles.hero}
        aria-label="Jigisha Group hero"
      >
        <div className={styles.heroBg} aria-hidden="true" />

        <div className={styles.heroInner}>
          {/* Left: Content */}
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>
              India&apos;s Largest Industrial Supermarket
            </p>

            <h1 className={styles.heroH1}>
              The{' '}
              <span className="goldAccent" style={{ color: 'var(--color-accent-300)' }}>
                Industrial
              </span>
              <br />
              Universe
            </h1>

            <p className={styles.heroSubheading}>
              19 Group Companies. 3 Million+ Products.
              <br />
              Serving India with Honesty, Pride &amp; Honour.
            </p>

            <p className={styles.heroBody}>
              From Indian Railways to Metro Rail, Defence, Energy,
              Healthcare, and 12+ industries — Jigisha Group is India&apos;s
              most comprehensive industrial partner.
            </p>

            <div className={styles.heroCTARow}>
              <Link
                href="/products/rfq"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  padding: '14px 32px',
                  background: 'var(--color-accent-500)',
                  color: 'var(--color-primary-900)',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 700,
                  fontSize: 'var(--text-label-lg)',
                  textDecoration: 'none',
                  transition: 'background-color var(--duration-standard)',
                }}
              >
                Enquire Now
                <ArrowRight size={16} weight="bold" />
              </Link>

              <Link
                href="/products"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  padding: '12px 24px',
                  background: 'transparent',
                  color: '#ffffff',
                  border: '2px solid rgba(255,255,255,0.4)',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: 'var(--text-label-lg)',
                  textDecoration: 'none',
                  transition: 'border-color var(--duration-standard)',
                }}
              >
                Browse 3M+ Products
              </Link>
            </div>

            <div className={styles.heroTrustRow} aria-label="Trust signals">
              <span className={styles.trustSignal}>
                <span className={styles.trustDot} />
                GeM Registered
              </span>
              <span className={styles.trustSignal}>
                <span className={styles.trustDot} />
                RDSO Compliant
              </span>
              <span className={styles.trustSignal}>
                <span className={styles.trustDot} />
                IREPS Listed
              </span>
            </div>
          </div>

          {/* Right: Stat Cards */}
          <div className={styles.heroStatCluster} aria-label="Group statistics">
            <div className={styles.heroStatCard}>
              <div className={styles.heroStatNum}>3M+</div>
              <div className={styles.heroStatLabel}>Industrial Products</div>
            </div>
            <div className={styles.heroStatCard}>
              <div className={styles.heroStatNum}>19</div>
              <div className={styles.heroStatLabel}>Group Companies</div>
            </div>
            <div className={styles.heroStatCard}>
              <div className={styles.heroStatNum}>7,500+</div>
              <div className={styles.heroStatLabel}>Approved Vendors</div>
            </div>
            <div className={styles.heroStatCard}>
              <div className={styles.heroStatNum}>28+</div>
              <div className={styles.heroStatLabel}>Digital Portals</div>
            </div>
            <div className={styles.heroStatCard}>
              <div className={styles.heroStatNum}>24×7</div>
              <div className={styles.heroStatLabel}>Operations Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 2: MARQUEE TRUST BAR ─── */}
      <section className={styles.marqueeSection} aria-label="Trust signals" aria-hidden="true">
        <div
          className={styles.marqueeTrack}
          role="presentation"
        >
          {/* Duplicate items for continuous loop */}
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className={styles.marqueeItem}>
              {item.text}
            </span>
          ))}
        </div>
      </section>

      {/* ─── SECTION 3: GROUP IDENTITY ─── */}
      <section className={styles.identitySection}>
        <div className={styles.identityInner}>
          <div className={styles.identityTextBlock}>
            <p
              style={{
                fontSize: 'var(--text-label-sm)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-accent-500)',
              }}
            >
              Who We Are
            </p>
            <h2 className={styles.identityHeading}>
              India&apos;s Most Comprehensive Industrial Partner
            </h2>
            <p className={styles.identityBody}>
              Jigisha Group of Companies is headquartered in Bhopal, India, with 19 vertically
              integrated subsidiaries spanning railway technology, defence, pharmaceuticals,
              agro-industry, electrical systems, infotech, media, engineering, and more.
            </p>
            <p className={styles.identityBody}>
              We operate with one mission: to deliver complete, technology-driven industrial
              solutions backed by honesty, national pride, and deep domain expertise.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', marginTop: 'var(--space-2)' }}>
              <Link
                href="/about/our-group"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  padding: '12px 28px',
                  background: 'var(--color-primary-800)',
                  color: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: 'var(--text-label-lg)',
                  textDecoration: 'none',
                }}
              >
                About Us <ArrowRight size={16} weight="bold" />
              </Link>
              <Link
                href="/group/subsidiaries"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  padding: '10px 24px',
                  background: 'transparent',
                  color: 'var(--color-primary-600)',
                  border: '2px solid var(--color-primary-600)',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: 'var(--text-label-lg)',
                  textDecoration: 'none',
                }}
              >
                Our 19 Companies
              </Link>
            </div>
          </div>

          <div className={styles.identityImageBlock} aria-hidden="true">
            <img
              src="/company.jpg"
              alt="Jigisha Group — Industrial Operations"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                borderRadius: 'var(--radius-lg)',
                display: 'block',
              }}
            />
            <div className={styles.identityBadge}>
              Bhopal · Ahmedabad · Pan-India Operations · 5 Regional Hubs
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: STATISTICS ─── */}
      <section className={styles.statsSection} aria-label="Jigisha Group key statistics">
        <div className={styles.statsInner}>
          <div
            className="section-header dark"
            style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}
          >
            <p
              className="section-eyebrow light"
              style={{
                display: 'inline-block',
                fontSize: 'var(--text-label-sm)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-accent-300)',
                marginBottom: 'var(--space-3)',
              }}
            >
              Scale
            </p>
            <h2 style={{ fontSize: 'var(--text-heading-xl)', color: '#ffffff', font: 'var(--font-display)', fontWeight: 700 }}>
              The Numbers Behind The Industrial Universe
            </h2>
          </div>
          <dl className={styles.statsGrid}>
            {statsData.map((stat) => (
              <div key={stat.label} className={styles.statCard}>
                <dt className={styles.statNum}>
                  <AnimatedCounter end={stat.num} suffix={stat.suffix} />
                </dt>
                <div className={styles.statDivider} aria-hidden="true" />
                <dd className={styles.statLabel}>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ─── SECTION 5: SERVICES OVERVIEW ─── */}
      <section className={styles.servicesSection}>
        <div className={styles.servicesInner}>
          <div
            style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}
          >
            <p
              style={{
                display: 'inline-block',
                fontSize: 'var(--text-label-sm)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-accent-500)',
                marginBottom: 'var(--space-3)',
              }}
            >
              Our Services
            </p>
            <h2
              style={{
                fontSize: 'var(--text-heading-xl)',
                color: 'var(--color-neutral-900)',
                fontWeight: 700,
                marginBottom: 'var(--space-4)',
              }}
            >
              Complete Industrial Service Portfolio
            </h2>
            <p
              style={{
                fontSize: 'var(--text-body-lg)',
                color: 'var(--color-neutral-600)',
                maxWidth: '600px',
                margin: '0 auto',
              }}
            >
              From inspection and maintenance to turnkey EPC projects —
              Jigisha Group delivers end-to-end industrial services across every lifecycle stage.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {servicesData.map((service) => {
              const Icon = service.Icon;
              return (
                <Link
                  key={service.href}
                  href={service.href}
                  className={styles.serviceBentoBox}
                  style={{ '--bento-bg': `url(${service.image})` } as React.CSSProperties}
                >
                  <div className={styles.serviceIconZone} style={{ marginBottom: 'auto' }}>
                    <Icon size={28} weight="duotone" />
                  </div>
                  <div style={{ marginTop: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', position: 'relative', zIndex: 2 }}>
                    <p className={styles.serviceEyebrow}>{service.eyebrow}</p>
                    <h3 className={styles.serviceHeading}>{service.heading}</h3>
                    <p className={styles.serviceBody}>{service.body}</p>
                    <div style={{ marginTop: 'var(--space-2)' }}>
                      <span className={styles.serviceLearnMore}>Learn More →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link
              href="/services"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: '12px 28px',
                background: 'var(--color-primary-800)',
                color: '#ffffff',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                fontSize: 'var(--text-label-lg)',
                textDecoration: 'none',
              }}
            >
              View All Services <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SECTION 6: INDUSTRIES ─── */}
      <section className={styles.industriesSection}>
        <div className={styles.industriesInner}>
          <div
            style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}
          >
            <p
              style={{
                display: 'inline-block',
                fontSize: 'var(--text-label-sm)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-accent-300)',
                marginBottom: 'var(--space-3)',
              }}
            >
              Industries We Serve
            </p>
            <h2
              style={{
                fontSize: 'var(--text-heading-xl)',
                color: '#ffffff',
                fontWeight: 700,
                marginBottom: 'var(--space-4)',
              }}
            >
              28+ Domains. One Industrial Universe.
            </h2>
          </div>

          <div className={styles.industriesGrid}>
            {industriesData.map((industry) => (
              <Link
                key={industry.href}
                href={industry.href}
                className={styles.industryTile}
                style={{ borderTopColor: industry.color, '--industry-bg': `url(${industry.image})` } as React.CSSProperties}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 2,
                    background: `linear-gradient(135deg, ${industry.color}66 0%, transparent 100%)`,
                  }}
                  aria-hidden="true"
                />
                <div className={styles.industryTileContent}>
                  <h3 className={styles.industryTileLabel}>{industry.label}</h3>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4)' }}>
            <Link
              href="/industries"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: '12px 28px',
                background: 'transparent',
                color: '#ffffff',
                border: '2px solid rgba(255,255,255,0.3)',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                fontSize: 'var(--text-label-lg)',
                textDecoration: 'none',
              }}
            >
              Explore All Industries <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SECTION 7: THE GROUP STRIP ─── */}
      <section className={styles.groupSection}>
        <div className={styles.groupInner}>
          <h2 className={styles.groupHeading}>The Jigisha Group of Companies</h2>
          <p
            style={{
              fontSize: 'var(--text-body-lg)',
              color: 'var(--color-neutral-600)',
              maxWidth: '640px',
              margin: '0 auto var(--space-8)',
            }}
          >
            19 specialised companies. One integrated industrial ecosystem.
          </p>

          <IndustrialEcosystemHub nodes={subsidiariesData.slice(0, 10)} />

          <Link
            href="/group/subsidiaries"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: '12px 28px',
              background: 'var(--color-primary-800)',
              color: '#ffffff',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: 'var(--text-label-lg)',
              textDecoration: 'none',
            }}
          >
            Explore All 19 Companies <ArrowRight size={16} weight="bold" />
          </Link>
        </div>
      </section>

      {/* ─── SECTION 8: JISHABOT FEATURE STRIP ─── */}
      <section className={styles.jishabotSection}>
        <div className={styles.jishabotInner}>
          <div className={styles.jishabotContent}>
            <p
              style={{
                fontSize: 'var(--text-label-sm)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-accent-300)',
              }}
            >
              AI-Powered Intelligence
            </p>
            <h2 className={styles.jishabotHeading}>
              Meet JiSHAbot — Your Industrial AI Assistant
            </h2>
            <p className={styles.jishabotBody}>
              JiSHAbot (Jigisha Smart Hub Assistant) is your 24×7 industrial intelligence partner.
              Powered by Jigisha Infotech, JiSHAbot helps you find products, submit RFQs,
              discover vendors, and get instant support — in multiple languages.
            </p>
            <div className={styles.jishabotFeatures} aria-label="JiSHAbot features">
              {[
                'Product discovery from 3M+ catalogue',
                'RFQ submission in under 60 seconds',
                'Railway and metro technical specs on demand',
                'Vendor matching and introductions',
                'Support in 12+ Indian languages',
              ].map((feature) => (
                <p key={feature} className={styles.jishabotFeature}>
                  <span className={styles.jishabotFeatureDot} aria-hidden="true" />
                  {feature}
                </p>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
              <button
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  padding: '12px 24px',
                  background: 'var(--color-accent-500)',
                  color: 'var(--color-primary-900)',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 700,
                  fontSize: 'var(--text-label-lg)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Robot size={20} weight="duotone" />
                Chat with JiSHAbot
              </button>
            </div>
          </div>

          {/* Mock Chat UI */}
          <div className={styles.jishabotMockup} aria-label="JiSHAbot chat preview" aria-hidden="true">
            <div className={styles.mockHeader}>
              <div className={styles.mockAvatar}>Ji</div>
              <div>
                <div className={styles.mockName}>JiSHAbot</div>
                <div className={styles.mockTagline}>Jigisha Smart Hub Assistant · Online</div>
              </div>
            </div>
            <div className={styles.mockMessages}>
              <div className={styles.mockBotMsg}>
                Namaste! I&apos;m JiSHAbot. How can I assist you today? I can help with products, RFQs, or services.
              </div>
              <div className={styles.mockUserMsg}>
                I need OHE components for a railway project
              </div>
              <div className={styles.mockBotMsg}>
                Great! Jigisha Railtech supplies a complete range of OHE components — dropper clamps, registration arms, feeder ears, and more. All RDSO-approved. Shall I initiate an RFQ?
              </div>
            </div>
            <div className={styles.mockQuickReplies}>
              <span className={styles.mockChip}>Initiate RFQ</span>
              <span className={styles.mockChip}>View Products</span>
              <span className={styles.mockChip}>Call Now</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 9: CAREERS CTA STRIP ─── */}
      <section className={styles.careersStrip} aria-label="Careers at Jigisha Group">
        <div className={styles.careersStripInner}>
          <div>
            <h2 className={styles.careersStripHeading}>
              Build India&apos;s Industrial Future With Us
            </h2>
            <p className={styles.careersStripBody}>
              Join a team of 500+ industrial professionals across 12 career streams.
              Jigisha Academy, competitive compensation, and national impact.
            </p>
          </div>
          <div className={styles.careersStripCTAs}>
            <Link
              href="/careers/openings"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: '14px 32px',
                background: 'var(--color-primary-900)',
                color: '#ffffff',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                fontSize: 'var(--text-label-lg)',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              View Openings <ArrowRight size={16} weight="bold" />
            </Link>
            <Link
              href="/careers/life-at-jigisha"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: '12px 24px',
                background: 'transparent',
                color: 'var(--color-primary-900)',
                border: '2px solid var(--color-primary-900)',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                fontSize: 'var(--text-label-lg)',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Life at Jigisha
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SECTION 10: LATEST NEWS ─── */}
      <section className={styles.newsSection}>
        <div className={styles.newsInner}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <p
                style={{
                  fontSize: 'var(--text-label-sm)',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-accent-500)',
                  marginBottom: 'var(--space-2)',
                }}
              >
                Latest News
              </p>
              <h2
                style={{
                  fontSize: 'var(--text-heading-xl)',
                  color: 'var(--color-neutral-900)',
                  fontWeight: 700,
                }}
              >
                From The Industrial Universe
              </h2>
            </div>
            <Link
              href="/media/news"
              style={{
                fontSize: 'var(--text-label-lg)',
                color: 'var(--color-primary-600)',
                fontWeight: 600,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              View All News →
            </Link>
          </div>

          <div className={styles.newsGrid}>
            {newsData.map((article) => (
              <Link key={article.href} href={article.href} className={styles.newsCard}>
                <div className={styles.newsCardImageFrame}>
                  <div className={styles.newsCardImage} style={{ backgroundImage: `url(${article.image})` }} aria-hidden="true" />
                </div>
                <div className={styles.newsCardBody}>
                  <p className={styles.newsCategory}>{article.category}</p>
                  <h3 className={styles.newsHeadline}>{article.headline}</h3>
                  <time className={styles.newsDate} dateTime={article.date}>
                    {article.date}
                  </time>
                  <p className={styles.newsReadMore}>Read More →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 11: CONTACT STRIP ─── */}
      <section className={styles.contactSection} aria-label="Contact Jigisha Group">
        <div className={styles.contactInner}>
          {/* Left: Contact Info */}
          <div>
            <h2 className={styles.contactHeading}>Get In Touch</h2>
            <div className={styles.contactInfoBlock}>
              <div className={styles.contactDetailRow}>
                <div className={styles.contactDetailIcon} aria-hidden="true">
                  <Phone size={18} weight="duotone" />
                </div>
                <div className={styles.contactDetailText}>
                  <span className={styles.contactDetailLabel}>Call / WhatsApp (24×7)</span>
                  <a href="tel:+918989167888" className={styles.contactDetailValue}>
                    +91 8989167888
                  </a>
                  <a href="tel:+917554947138" className={styles.contactDetailValue}>
                    +91 7554947138
                  </a>
                </div>
              </div>

              <div className={styles.contactDetailRow}>
                <div className={styles.contactDetailIcon} aria-hidden="true">
                  <Envelope size={18} weight="duotone" />
                </div>
                <div className={styles.contactDetailText}>
                  <span className={styles.contactDetailLabel}>Email Us</span>
                  <a href="mailto:info@jigisha.co.in" className={styles.contactDetailValue}>
                    info@jigisha.co.in
                  </a>
                </div>
              </div>

              <div className={styles.contactDetailRow}>
                <div className={styles.contactDetailIcon} aria-hidden="true">
                  <MapPin size={18} weight="duotone" />
                </div>
                <div className={styles.contactDetailText}>
                  <span className={styles.contactDetailLabel}>Group Headquarters</span>
                  <address
                    className={styles.contactDetailValue}
                    style={{ fontStyle: 'normal', color: 'var(--color-neutral-700)', fontSize: 'var(--text-body-md)' }}
                  >
                    F 904, 10th Floor, Rachna Tower,<br />
                    Rachna Nagar, Bhopal, MP — 462023
                  </address>
                </div>
              </div>

              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  padding: '12px 28px',
                  background: 'var(--color-primary-800)',
                  color: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: 'var(--text-label-lg)',
                  textDecoration: 'none',
                  marginTop: 'var(--space-2)',
                }}
              >
                All Offices <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </div>

          {/* Right: Mini Enquiry Form */}
          <div className={styles.miniForm}>
            <h3 className={styles.miniFormHeading}>Quick Enquiry</h3>
            <QuickEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
