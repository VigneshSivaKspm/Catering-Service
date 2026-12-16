import React, { useEffect, useState } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NavigationDropdown } from './NavigationDropdown';
import { MobileMenu } from './MobileMenu';
import { BRAND } from '../config/brand';
import { useActiveSection } from '../hooks/useActiveSection';

const TRACKED_SECTIONS = [
  'our-story',
  'catering-services',
  'wedding-catering',
  'menu-collections',
  'event-portfolio',
  'contact',
];

export function Header({ onSelectService, onSelectCollection }) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(TRACKED_SECTIONS);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-[#FFF9ED]/96 backdrop-blur-md border-b border-[#B89558]/70 transition-all duration-200 ${
          scrolled ? 'py-2 shadow-md' : 'py-3 sm:py-3.5'
        }`}
      >
        <div className="content-container relative flex items-center justify-between gap-4">
          {/* Ornamental subtle corner hairlines */}
          <span
            aria-hidden="true"
            className="hidden xl:block pointer-events-none absolute -top-1 left-12 w-3 h-3 border-t border-l border-[#B89558]"
          />
          <span
            aria-hidden="true"
            className="hidden xl:block pointer-events-none absolute -top-1 right-12 w-3 h-3 border-t border-r border-[#B89558]"
          />

          <a
            href="#top"
            aria-label={`${BRAND.businessName} home`}
            className="shrink-0 focus-visible:outline-2"
          >
            <BrandLogo variant="light" size="header" showTagline={!scrolled} />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8"
            aria-label="Primary navigation"
          >
            {BRAND.navigation.primary.map((item) => {
              if (item.hasDropdown === 'services') {
                return (
                  <NavigationDropdown
                    key={item.id}
                    label={item.label}
                    items={BRAND.navigation.serviceDropdown}
                    isOpen={openDropdown === 'services'}
                    onToggle={() =>
                      setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
                    }
                    onClose={() => setOpenDropdown(null)}
                    isActive={activeId === item.id}
                    onSelectItem={(sub) => {
                      if (sub.serviceId && onSelectService) onSelectService(sub.serviceId);
                    }}
                  />
                );
              }
              if (item.hasDropdown === 'menus') {
                return (
                  <NavigationDropdown
                    key={item.id}
                    label={item.label}
                    items={BRAND.navigation.menuDropdown}
                    isOpen={openDropdown === 'menus'}
                    onToggle={() =>
                      setOpenDropdown((prev) => (prev === 'menus' ? null : 'menus'))
                    }
                    onClose={() => setOpenDropdown(null)}
                    isActive={activeId === item.id}
                    onSelectItem={(sub) => {
                      if (sub.collectionId && onSelectCollection) onSelectCollection(sub.collectionId);
                    }}
                  />
                );
              }
              return (
                <a
                  key={item.id}
                  href={item.href}
                  data-active={activeId === item.id ? 'true' : 'false'}
                  className="nav-underline py-2 text-[14px] xl:text-[15px] font-medium text-[#29322B] hover:text-[#244B37] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Contact */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={BRAND.navigation.contact.href}
              data-active={activeId === 'contact' ? 'true' : 'false'}
              className="nav-underline py-2 text-[14px] xl:text-[15px] font-medium text-[#29322B] hover:text-[#244B37] transition-colors whitespace-nowrap"
            >
              {BRAND.navigation.contact.label}
            </a>
            <a
              href={BRAND.navigation.cta.href}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[5px] bg-[#244B37] text-[#FFF9ED] text-sm font-semibold hover:bg-[#163628] border border-[#244B37] transition-colors whitespace-nowrap"
            >
              <span>{BRAND.navigation.cta.label}</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[5px] border border-[#B89558] bg-white text-[#244B37] cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSelectService={onSelectService}
        onSelectCollection={onSelectCollection}
      />
    </>
  );
}
