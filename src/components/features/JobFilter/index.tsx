'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { MagnifyingGlass, MapPin, Briefcase, ArrowRight, X } from '@phosphor-icons/react/dist/ssr';
import Badge from '@/components/ui/Badge';
import styles from './JobFilter.module.css';

export interface Job {
    id: string;
    title: string;
    company: string;
    companySlug: string;
    department: string;
    stream: string;
    location: string;
    locationRegion: string;
    type: string;
    experience: string;
    postedDate: string;
    description: string;
    requirements: string[];
    active: boolean;
}

interface JobFilterProps {
    jobs: Job[];
    defaultCompany?: string;
    defaultStream?: string;
}

function unique(arr: string[]) { return Array.from(new Set(arr)).sort(); }

function typeBadge(type: string) {
    if (type === 'Contract') return 'warning' as const;
    if (type === 'Internship') return 'info' as const;
    return 'success' as const;
}

function expBadge(exp: string) {
    if (exp === 'Fresher') return 'default' as const;
    return 'neutral' as const;
}

export default function JobFilter({ jobs, defaultCompany = '', defaultStream = '' }: JobFilterProps) {
    const [search, setSearch] = useState('');
    const [company, setCompany] = useState(defaultCompany);
    const [stream, setStream] = useState(defaultStream);
    const [region, setRegion] = useState('');
    const [experience, setExperience] = useState('');

    const companies = useMemo(() => unique(jobs.map(j => j.company)), [jobs]);
    const streams = useMemo(() => unique(jobs.map(j => j.stream)), [jobs]);
    const regions = useMemo(() => unique(jobs.map(j => j.locationRegion)), [jobs]);
    const experiences = useMemo(() => unique(jobs.map(j => j.experience)), [jobs]);

    const activeCount = [company, stream, region, experience].filter(Boolean).length;

    const clearAll = () => {
        setCompany(defaultCompany);
        setStream(defaultStream);
        setRegion('');
        setExperience('');
        setSearch('');
    };

    const filtered = useMemo(() => {
        const q = search.toLowerCase().trim();
        return jobs.filter(j => {
            if (company && j.company !== company) return false;
            if (stream && j.stream !== stream) return false;
            if (region && j.locationRegion !== region) return false;
            if (experience && j.experience !== experience) return false;
            if (q && !j.title.toLowerCase().includes(q) &&
                !j.company.toLowerCase().includes(q) &&
                !j.department.toLowerCase().includes(q)) return false;
            return true;
        });
    }, [jobs, search, company, stream, region, experience]);

    return (
        <div className={styles.container}>
            {/* Search + filter bar */}
            <div className={styles.toolbar}>
                <div className={styles.searchBox}>
                    <MagnifyingGlass size={18} className={styles.searchIcon} aria-hidden="true" />
                    <input
                        type="search"
                        className={styles.searchInput}
                        placeholder="Search roles, departments, companies…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        aria-label="Search jobs"
                    />
                    {search && (
                        <button className={styles.clearSearch} onClick={() => setSearch('')} aria-label="Clear search">
                            <X size={14} />
                        </button>
                    )}
                </div>

                <select className={styles.filterSelect} value={company} onChange={e => setCompany(e.target.value)} aria-label="Filter by company">
                    <option value="">All Companies</option>
                    {companies.map(c => <option key={c} value={c}>{c.replace('Jigisha ', '').replace(' Pvt Ltd', '')}</option>)}
                </select>

                <select className={styles.filterSelect} value={region} onChange={e => setRegion(e.target.value)} aria-label="Filter by region">
                    <option value="">All Locations</option>
                    {regions.map(r => <option key={r} value={r}>{r}</option>)}
                </select>

                <select className={styles.filterSelect} value={experience} onChange={e => setExperience(e.target.value)} aria-label="Filter by experience">
                    <option value="">All Experience</option>
                    {experiences.map(e => <option key={e} value={e}>{e}</option>)}
                </select>

                {activeCount > 0 && (
                    <button className={styles.clearBtn} onClick={clearAll}>
                        <X size={14} aria-hidden="true" /> Clear ({activeCount})
                    </button>
                )}
            </div>

            {/* Results count */}
            <p className={styles.resultCount}>
                <strong>{filtered.length}</strong> role{filtered.length !== 1 ? 's' : ''} found
                {search && <> matching &ldquo;<em>{search}</em>&rdquo;</>}
            </p>

            {/* Job list */}
            {filtered.length === 0 ? (
                <div className={styles.empty}>
                    <p>No roles match your filters.</p>
                    <button className={styles.clearBtn} onClick={clearAll}>Clear filters</button>
                </div>
            ) : (
                <div className={styles.jobList}>
                    {filtered.map(job => (
                        <article key={job.id} className={styles.jobCard}>
                            <div className={styles.jobMain}>
                                <div className={styles.jobHeader}>
                                    <h3 className={styles.jobTitle}>{job.title}</h3>
                                    <div className={styles.jobBadges}>
                                        <Badge variant={typeBadge(job.type)} size="sm" dot>{job.type}</Badge>
                                        <Badge variant={expBadge(job.experience)} size="sm">{job.experience}</Badge>
                                    </div>
                                </div>
                                <div className={styles.jobMeta}>
                                    <span className={styles.metaItem}>
                                        <Briefcase size={13} aria-hidden="true" />
                                        {job.company}
                                    </span>
                                    <span className={styles.metaItem}>
                                        <MapPin size={13} aria-hidden="true" />
                                        {job.location}
                                    </span>
                                    <span className={styles.metaItem}>{job.department}</span>
                                </div>
                                <p className={styles.jobDesc}>{job.description}</p>
                            </div>
                            <div className={styles.jobActions}>
                                <Link
                                    href={`/careers/apply?job=${job.id}`}
                                    className={styles.applyBtn}
                                    aria-label={`Apply for ${job.title}`}
                                >
                                    Apply Now <ArrowRight size={13} weight="bold" aria-hidden="true" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {/* No-fit block */}
            <div className={styles.noFit}>
                <h3>Don&apos;t see a fit?</h3>
                <p>Send your resume to our HR desk for future consideration.</p>
                <a href="mailto:careers@jigisha.co.in">careers@jigisha.co.in</a>
            </div>
        </div>
    );
}
