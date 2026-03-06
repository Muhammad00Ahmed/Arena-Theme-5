import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

interface CTAButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  fullWidth?: boolean;
}

const variants = {
  primary:
    'bg-arena-dark text-arena-white hover:bg-arena-charcoal hover:shadow-lg hover:shadow-arena-dark/10',
  secondary:
    'bg-arena-cream text-arena-dark hover:bg-arena-beige',
  outline:
    'border border-arena-dark text-arena-dark hover:bg-arena-dark hover:text-arena-white',
};

const sizes = {
  sm: 'px-5 py-2.5 text-body-sm',
  md: 'px-7 py-3 text-body-sm',
  lg: 'px-9 py-4 text-body-md',
};

export default function CTAButton({
  children,
  variant = 'primary',
  size = 'md',
  to,
  fullWidth,
  className = '',
  ...props
}: CTAButtonProps) {
  const classes = `
    inline-flex items-center justify-center font-medium tracking-wide
    transition-all duration-300 ease-arena
    ${variants[variant]}
    ${sizes[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `.trim();

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
