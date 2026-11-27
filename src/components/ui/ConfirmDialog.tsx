import React from 'react';
import { AlertTriangle, CheckCircle2, Trash2, X } from 'lucide-react';
import { Button } from './Button';

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose?: () => void;
  onCancel?: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  details?: { label: string; value: string }[];
  confirmLabel?: string;
  confirmText?: string;
  cancelLabel?: string;
  cancelText?: string;
  variant?: 'confirm' | 'danger' | 'warning';
  isLoading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onCancel,
  onConfirm,
  title,
  description,
  details,
  confirmLabel,
  confirmText,
  cancelLabel,
  cancelText,
  variant = 'confirm',
  isLoading = false,
}) => {
  if (!isOpen) return null;

  const handleDismiss = () => {
    if (onCancel) onCancel();
    if (onClose) onClose();
  };

  const finalConfirmLabel = confirmText || confirmLabel || 'Đồng ý xác nhận';
  const finalCancelLabel = cancelText || cancelLabel || 'Hủy bỏ';

  const accentBarMap = {
    confirm: 'bg-gradient-to-r from-brand-gold via-brand-gold-dark to-brand-gold',
    warning: 'bg-state-warning',
    danger: 'bg-state-danger',
  };

  const iconMap = {
    confirm: (
      <div className="w-14 h-14 rounded-2xl bg-state-success/10 text-state-success ring-4 ring-state-success/5 flex items-center justify-center mx-auto">
        <CheckCircle2 className="w-7 h-7" />
      </div>
    ),
    warning: (
      <div className="w-14 h-14 rounded-2xl bg-state-warning/10 text-state-warning ring-4 ring-state-warning/5 flex items-center justify-center mx-auto">
        <AlertTriangle className="w-7 h-7" />
      </div>
    ),
    danger: (
      <div className="w-14 h-14 rounded-2xl bg-state-danger/10 text-state-danger ring-4 ring-state-danger/5 flex items-center justify-center mx-auto">
        <Trash2 className="w-7 h-7" />
      </div>
    ),
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-bg-wood-deep/55 backdrop-blur-sm animate-fadeIn"
      onClick={handleDismiss}
    >
      <div
        className="relative bg-bg-ivory-white border border-border-default/80 rounded-3xl shadow-2xl w-full max-w-[460px] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top subtle accent bar */}
        <div className={`h-1.5 w-full ${accentBarMap[variant]}`} />

        {/* Close button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Đóng hộp thoại"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-cream/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="px-4 sm:px-6 pt-6 sm:pt-7 pb-5 sm:pb-6">
          {/* Centered Header */}
          <div className="text-center">
            {iconMap[variant]}
            <h3 className="text-xl font-bold text-text-primary mt-4 leading-snug">
              {title}
            </h3>
            <p className="text-sm text-text-secondary mt-1.5 max-w-sm mx-auto leading-relaxed">
              {description}
            </p>
          </div>

          {/* Clean Divided Summary Card */}
          {details && details.length > 0 && (
            <div className="mt-5 px-4 py-1 rounded-2xl bg-bg-ivory/90 border border-border-default/80 divide-y divide-border-default/60">
              {details.map((item, idx) => (
                <div
                  key={idx}
                  className="py-2.5 flex items-start justify-between gap-4 text-sm"
                >
                  <span className="text-text-muted shrink-0">
                    {item.label}
                  </span>
                  <span className="text-text-primary font-semibold text-right leading-snug">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Balanced 50/50 Action Buttons */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="secondary"
              size="lg"
              fullWidth
              onClick={handleDismiss}
              className="h-11 rounded-xl"
            >
              {finalCancelLabel}
            </Button>
            <Button
              type="button"
              variant={variant === 'danger' ? 'danger' : 'primary'}
              size="lg"
              fullWidth
              onClick={onConfirm}
              isLoading={isLoading}
              className="h-11 rounded-xl"
            >
              {finalConfirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
