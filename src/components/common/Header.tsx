import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, CalendarCheck } from 'lucide-react';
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
          ? 'bg-bg-ivory-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(34,24,19,0.06)] border-b border-border-default/70 py-2.5'
          : 'bg-bg-ivory-white/95 backdrop-blur-sm border-b border-border-default/50 py-3'
      )}
    >
      <div className="container-luxury flex items-center justify-between gap-6">
        {/* Left: Brand Logo */}
        <Logo size="small" hotelName={settings.hotel_name || 'Nhà Nghỉ Tha Phương'} />

        {/* Center: Clean Minimalist Navigation */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'relative py-1.5 text-[15px] transition-colors duration-200',
                  isActive
                    ? 'text-brand-gold-dark font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-brand-gold'
                    : 'text-text-secondary font-medium hover:text-text-primary'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Single Clean Book CTA */}
        <div className="hidden sm:flex items-center shrink-0">
          <Link to="/booking">
            <Button
              variant="primary"
              size="md"
              leftIcon={<CalendarCheck className="w-4 h-4" />}
              className="rounded-xl px-5"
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
          className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-text-primary hover:text-brand-gold-dark rounded-xl border border-border-default bg-white transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-bg-ivory-white border-b border-border-default shadow-luxury-lg animate-fadeIn">
          <div className="container-luxury py-4 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  cn(
                    'py-3 px-4 rounded-xl text-[15px] transition-colors flex items-center justify-between',
                    isActive
                      ? 'bg-bg-cream/80 text-brand-gold-dark font-semibold'
                      : 'text-text-primary font-medium hover:bg-bg-cream/40'
                  )
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}

            <div className="pt-3 mt-2 border-t border-border-default/80">
              <Link to="/booking" className="block">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  leftIcon={<CalendarCheck className="w-4 h-4" />}
                  className="rounded-xl"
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
