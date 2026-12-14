import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { toBanglaDigits } from '../utils/formatters';

interface HeaderProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenFeaturedProduct: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onNavigateHome,
  onNavigateSection,
  onOpenFeaturedProduct,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] rounded-md px-1 py-1"
          >
            <span className="w-8 h-8 rounded-lg bg-[#0B1E33] text-[#DFB75B] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
                <path
                  d="M12 2L14.6 6.8L19.8 6.8L17.2 11.4L20 16L14.6 16.6L12 21.4L9.4 16.6L4 16L6.8 11.4L4.2 6.8L9.4 6.8L12 2Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="12" cy="11.6" r="2.6" fill="currentColor" />
              </svg>
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-[#0B1E33] whitespace-nowrap shrink-0">
           123 TAHARAH - তাহারাত (পবিত্রতা)
            </span>
          </button>

          {/* Zone 2: Concise Navigation Links (Desktop) */}
          <nav
            aria-label="প্রধান নেভিগেশন"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-[15px] font-medium text-[#1F354D]"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#A67C23] border-b-2 border-transparent hover:border-[#C89B3C] transition-colors cursor-pointer"
            >
              হোম
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('categories-section')}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#A67C23] border-b-2 border-transparent hover:border-[#C89B3C] transition-colors cursor-pointer"
            >
              ক্যাটাগরি
            </button>
            <button
              type="button"
              onClick={onOpenFeaturedProduct}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#A67C23] border-b-2 border-transparent hover:border-[#C89B3C] transition-colors cursor-pointer"
            >
              জায়নামাজ ও তসবিহ
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('special-offers')}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#A67C23] border-b-2 border-transparent hover:border-[#C89B3C] transition-colors cursor-pointer"
            >
              বিশেষ অফার
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('footer-contact')}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#A67C23] border-b-2 border-transparent hover:border-[#C89B3C] transition-colors cursor-pointer"
            >
              যোগাযোগ
            </button>
          </nav>

          {/* Zone 3: Search + Primary Cart Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:flex items-center">
              {searchOpen ? (
                <div className="flex items-center bg-[#F4F1EA] border border-[#DDD5C4] rounded-lg px-3 py-1.5 w-52 lg:w-64 transition-all">
                  <Search className="w-4 h-4 text-[#6B7A8C] shrink-0" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => {
                      onSearchChange(e.target.value);
                    }}
                    placeholder="পণ্য খুঁজুন..."
                    aria-label="পণ্য অনুসন্ধান করুন"
                    className="w-full bg-transparent text-sm text-[#0B1E33] placeholder-[#6B7A8C] px-2 focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange('');
                      setSearchOpen(false);
                    }}
                    aria-label="অনুসন্ধান বন্ধ করুন"
                    className="text-[#6B7A8C] hover:text-[#0B1E33] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="পণ্য খুঁজুন"
                  className="p-2 rounded-lg text-[#1F354D] hover:bg-[#F4F1EA] hover:text-[#0B1E33] transition-colors cursor-pointer"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`শপিং কার্ট (${toBanglaDigits(cartCount)}টি পণ্য)`}
              className="inline-flex items-center gap-2 bg-[#0B1E33] hover:bg-[#132B47] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
            >
              <ShoppingBag className="w-4 h-4 text-[#DFB75B]" />
              <span>কার্ট</span>
              <span className="tabular-nums text-[#DFB75B]">({toBanglaDigits(cartCount)})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-[#0B1E33] hover:bg-[#F4F1EA] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6E1D6] bg-white px-4 py-4 space-y-3">
          <div className="flex items-center bg-[#F4F1EA] border border-[#DDD5C4] rounded-lg px-3 py-2">
            <Search className="w-4 h-4 text-[#6B7A8C] shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="পণ্য খুঁজুন (যেমন: জায়নামাজ, আতর)..."
              aria-label="মোবাইল অনুসন্ধান"
              className="w-full bg-transparent text-sm text-[#0B1E33] placeholder-[#6B7A8C] px-2 focus:outline-none"
            />
          </div>
          <nav className="flex flex-col space-y-1 text-[15px] font-medium text-[#1F354D]">
            <button
              type="button"
              onClick={() => handleNavClick(onNavigateHome)}
              className="text-left px-3 py-2.5 rounded-lg hover:bg-[#F9F8F4] cursor-pointer"
            >
              হোম পেজ
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(() => onNavigateSection('categories-section'))}
              className="text-left px-3 py-2.5 rounded-lg hover:bg-[#F9F8F4] cursor-pointer"
            >
              পণ্যের ক্যাটাগরি
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onOpenFeaturedProduct)}
              className="text-left px-3 py-2.5 rounded-lg hover:bg-[#F9F8F4] text-[#A67C23] font-semibold cursor-pointer"
            >
              জায়নামাজ ও তসবিহ (বিশেষ পণ্য)
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(() => onNavigateSection('special-offers'))}
              className="text-left px-3 py-2.5 rounded-lg hover:bg-[#F9F8F4] cursor-pointer"
            >
              বিশেষ অফার ও জনপ্রিয় পণ্য
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(() => onNavigateSection('footer-contact'))}
              className="text-left px-3 py-2.5 rounded-lg hover:bg-[#F9F8F4] cursor-pointer"
            >
              যোগাযোগ ও ঠিকানা
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
