import React, { useEffect } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';

export const PublicLayout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const showMobileBar = pathname !== '/booking';

  return (
    <div
      className={`min-h-screen flex flex-col bg-bg-ivory text-text-primary ${
        showMobileBar ? 'pb-[76px] sm:pb-0' : ''
      }`}
    >
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {/* Mobile Sticky CTA Bar (hidden on /booking so it never overlaps the submit form) */}
      {showMobileBar && (
        <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-bg-wood-deep/95 backdrop-blur-md text-text-on-dark border-t border-brand-gold/40 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-2.5 shadow-luxury-lg">
          <a
            href="tel:0815325532"
            className="h-11 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-brand-gold-light px-3.5 border border-brand-gold/50 rounded-xl whitespace-nowrap active:scale-[0.98] transition-transform"
          >
            <Phone className="w-4 h-4" />
            <span>0815325532</span>
          </a>
          <Link
            to="/booking"
            className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 bg-brand-gold text-white text-sm font-semibold px-4 rounded-xl whitespace-nowrap active:scale-[0.98] transition-transform"
          >
            <span>Đặt phòng ngay</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
};
