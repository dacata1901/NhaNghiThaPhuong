import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, CalendarCheck, Phone } from 'lucide-react';
import { useHotelData } from '@/context/HotelDataContext';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Trang chủ', path: '/' },
  { label: 'Hạng phòng', path: '/rooms' },
  { label: 'Giới thiệu', path: '/about' },
  { label: 'Liên hệ', path: '/contact' },
];

export const Header: React.FC = () => {
  const { settings } = useHotelData();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const hotline = settings.phone_primary || '0815325532';
  const cleanHotline = hotline.replace(/\s+/g, '');

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-bg-ivory-white/92 backdrop-blur-xl shadow-[0_6px_28px_rgba(34,24,19,0.07)] border-b border-border-default/70 py-2'
          : 'bg-bg-ivory-white/82 backdrop-blur-md border-b border-border-default/40 py-3'
      )}
    >
      <div className="container-luxury flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Logo size="small" hotelName={settings.hotel_name || 'Nhà Nghỉ Tha Phương'} />

        {/* Center: Clean, Airy Boutique Navigation */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'relative px-4 py-2 rounded-full text-[15px] transition-all duration-200',
                  isActive
                    ? 'text-brand-gold-dark font-semibold bg-brand-gold/10 after:content-[""] after:absolute after:bottom-1 after:left-4 after:right-4 after:h-[2px] after:rounded-full after:bg-brand-gold'
                    : 'text-text-primary/85 font-medium hover:text-brand-gold-dark hover:bg-brand-gold/5'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Hotline + Elegant Book CTA */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href={`tel:${cleanHotline}`}
            className="hidden xl:inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border-default/90 bg-white/75 text-[14px] font-medium text-text-primary hover:border-brand-gold hover:text-brand-gold-dark hover:bg-brand-gold/5 transition-all"
            title={`Gọi ngay ${hotline}`}
          >
            <Phone className="w-3.5 h-3.5 text-brand-gold-dark" />
            <span>{hotline}</span>
          </a>

          <Link to="/booking">
            <Button
              variant="primary"
              size="md"
              leftIcon={<CalendarCheck className="w-4 h-4" />}
              className="rounded-full px-5 h-10 bg-gradient-to-r from-brand-gold to-brand-gold-dark hover:brightness-105 shadow-[0_4px_14px_rgba(133,107,62,0.28)] font-medium transition-all"
            >
              Đặt phòng ngay
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={isMobileMenuOpen}
          className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-text-primary hover:text-brand-gold-dark hover:border-brand-gold rounded-full border border-border-default bg-white/85 transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-bg-ivory-white/98 backdrop-blur-xl border-b border-border-default shadow-luxury-lg animate-fadeIn">
          <div className="container-luxury py-4 flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  cn(
                    'py-3 px-4 rounded-xl text-[15px] transition-all flex items-center justify-between',
                    isActive
                      ? 'bg-brand-gold/12 text-brand-gold-dark font-semibold border border-brand-gold/30'
                      : 'text-text-primary font-medium hover:bg-bg-cream/50'
                  )
                }
              >
                <span>{item.label}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold/60" />
              </NavLink>
            ))}

            <div className="grid grid-cols-2 gap-2.5 pt-3 mt-2 border-t border-border-default/80">
              <a
                href={`tel:${cleanHotline}`}
                className="h-11 inline-flex items-center justify-center gap-2 rounded-xl border border-border-default bg-white text-sm font-medium text-text-primary hover:border-brand-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-gold-dark" />
                <span>{hotline}</span>
              </a>
              <Link to="/booking" className="w-full">
                <Button
                  variant="primary"
                  fullWidth
                  className="h-11 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-dark font-medium"
                >
                  Đặt phòng ngay
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
