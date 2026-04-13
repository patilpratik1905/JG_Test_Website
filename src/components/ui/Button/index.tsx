'use client';

import React from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary' | 'secondary-dark' | 'ghost' | 'ghost-dark' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  mobileFull?: boolean;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      mobileFull = false,
      loading = false,
      iconLeft,
      iconRight,
      as: Tag = 'button',
      href,
      target,
      children,
      className = '',
      disabled,
      ...rest
    },
    ref
  ) => {
    const classes = [
      styles.btn,
      styles[`btn-${variant}`],
      size !== 'md' ? styles[`btn-${size}`] : '',
      fullWidth ? styles['btn-full'] : '',
      mobileFull ? styles['btn-mobile-full'] : '',
      loading ? styles['btn-loading'] : '',
      iconLeft ? styles['btn-icon-left'] : '',
      iconRight ? styles['btn-icon-right'] : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    if (Tag === 'a' || href) {
      return (
        <a
          href={href}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
          className={classes}
          aria-disabled={disabled}
        >
          {iconLeft && <span className={styles['btn-icon']} aria-hidden="true">{iconLeft}</span>}
          <span>{children}</span>
          {iconRight && <span className={styles['btn-icon']} aria-hidden="true">{iconRight}</span>}
        </a>
      );
    }

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        aria-busy={loading}
        {...rest}
      >
        {iconLeft && <span className={styles['btn-icon']} aria-hidden="true">{iconLeft}</span>}
        <span>{children}</span>
        {iconRight && <span className={styles['btn-icon']} aria-hidden="true">{iconRight}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
export type { ButtonProps, ButtonVariant, ButtonSize };
