// src/components/common/Button.tsx
import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import icLoading from '../../assets/icons/common/loading.svg';
import { ReactSVG } from 'react-svg';

type ButtonVariant = 'primary' | 'default' | 'danger' | 'secondary';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  variant?: ButtonVariant;
  isLoading?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
}

export function Button({
  children,
  variant = 'default',
  isLoading = false,
  disabled = false,
  icon,
  className = '',
  ...rest
}: ButtonProps) {
  const baseStyles =
    'h-8 lg:h-10 px-4 text-xs lg:text-sm font-semibold rounded-md inline-flex items-center justify-center gap-1 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed relative';

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-primary-700 text-white hover:bg-primary-800 focus-visible:ring-primary-500',
    default:
      'bg-transparent text-slate-700 border border-slate-300 hover:bg-slate-100 focus-visible:ring-slate-400',
    danger:
      'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500',
    secondary:
      'bg-white text-primary-700 border border-primary-100 hover:bg-primary-50 focus-visible:ring-primary-400',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      disabled={isLoading || disabled}
      {...rest}
    >
      {/* Nội dung chính */}
      {icon}
      {children}

      {/* Icon loading xuất hiện bên phải khi isLoading */}
      {isLoading && (
          <ReactSVG
            src={icLoading}
            beforeInjection={(svg) => {
              svg.setAttribute('width', '15px');
              svg.setAttribute('height', '15px');
            }}
            className="animate-spin"
          />
      )}
    </button>
  );
}
