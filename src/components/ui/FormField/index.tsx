'use client';

import React, { useId } from 'react';
import styles from './FormField.module.css';

/* ─── Shared Label + Helper ─── */
interface FieldWrapperProps {
    label: string;
    required?: boolean;
    error?: string;
    helper?: string;
    fullWidth?: boolean;
    children: React.ReactNode;
    htmlFor: string;
}

function FieldWrapper({
    label,
    required,
    error,
    helper,
    fullWidth,
    children,
    htmlFor,
}: FieldWrapperProps) {
    return (
        <div className={[styles.field, fullWidth ? styles.fullWidth : ''].filter(Boolean).join(' ')}>
            <label htmlFor={htmlFor} className={styles.label}>
                {label}
                {required && (
                    <span className={styles.required} aria-label="required">
                        {' '}*
                    </span>
                )}
            </label>
            {children}
            {error && (
                <p className={styles.errorMsg} role="alert" aria-live="polite">
                    {error}
                </p>
            )}
            {!error && helper && (
                <p className={styles.helperMsg}>{helper}</p>
            )}
        </div>
    );
}

/* ─── Input ─── */
export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    helper?: string;
    fullWidth?: boolean;
    iconLeft?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, helper, fullWidth, iconLeft, id, className = '', ...rest }, ref) => {
        const autoId = useId();
        const fieldId = id ?? autoId;

        return (
            <FieldWrapper
                label={label}
                required={rest.required}
                error={error}
                helper={helper}
                fullWidth={fullWidth}
                htmlFor={fieldId}
            >
                <div className={styles.inputWrapper}>
                    {iconLeft && (
                        <span className={styles.iconLeft} aria-hidden="true">
                            {iconLeft}
                        </span>
                    )}
                    <input
                        ref={ref}
                        id={fieldId}
                        className={[
                            styles.input,
                            error ? styles.inputError : '',
                            iconLeft ? styles.inputWithIcon : '',
                            className,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                        aria-invalid={!!error}
                        aria-describedby={error ? `${fieldId}-error` : undefined}
                        {...rest}
                    />
                </div>
            </FieldWrapper>
        );
    }
);
Input.displayName = 'Input';

/* ─── Select ─── */
export interface SelectProps
    extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    error?: string;
    helper?: string;
    fullWidth?: boolean;
    options: { value: string; label: string }[];
    placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    (
        { label, error, helper, fullWidth, options, placeholder, id, className = '', ...rest },
        ref
    ) => {
        const autoId = useId();
        const fieldId = id ?? autoId;

        return (
            <FieldWrapper
                label={label}
                required={rest.required}
                error={error}
                helper={helper}
                fullWidth={fullWidth}
                htmlFor={fieldId}
            >
                <div className={styles.selectWrapper}>
                    <select
                        ref={ref}
                        id={fieldId}
                        className={[
                            styles.select,
                            error ? styles.inputError : '',
                            className,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                        aria-invalid={!!error}
                        {...rest}
                    >
                        {placeholder && (
                            <option value="">{placeholder}</option>
                        )}
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    {/* Custom chevron */}
                    <span className={styles.selectChevron} aria-hidden="true">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                            <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </span>
                </div>
            </FieldWrapper>
        );
    }
);
Select.displayName = 'Select';

/* ─── Textarea ─── */
export interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    error?: string;
    helper?: string;
    fullWidth?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, helper, fullWidth, id, className = '', ...rest }, ref) => {
        const autoId = useId();
        const fieldId = id ?? autoId;

        return (
            <FieldWrapper
                label={label}
                required={rest.required}
                error={error}
                helper={helper}
                fullWidth={fullWidth}
                htmlFor={fieldId}
            >
                <textarea
                    ref={ref}
                    id={fieldId}
                    className={[
                        styles.textarea,
                        error ? styles.inputError : '',
                        className,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                    aria-invalid={!!error}
                    {...rest}
                />
            </FieldWrapper>
        );
    }
);
Textarea.displayName = 'Textarea';
