import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CategoryId } from '../types';

interface FooterProps {
  onSelectCategory: (categoryId: CategoryId) => void;
  onOpenFeaturedProduct: () => void;
  onNavigateHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenFeaturedProduct,
  onNavigateHome,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="footer-contact"
      className="relative bg-[#071422] text-white border-t border-[#1D3550] overflow-hidden"
    >
      {/* Subtle Islamic geometric corner ornaments */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-56 h-56 text-[#C89B3C] opacity-[0.07]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="0" cy="200" r="140" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="0" cy="200" r="105" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        <polygon points="0,60 40,160 140,200 0,200" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-56 h-56 text-[#C89B3C] opacity-[0.07]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="200" cy="200" r="140" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="200" cy="200" r="105" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Address */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="w-9 h-9 rounded-lg bg-[#132B47] border border-[#C89B3C]/40 text-[#DFB75B] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
                  <path
                    d="M12 2L14.6 6.8L19.8 6.8L17.2 11.4L20 16L14.6 16.6L12 21.4L9.4 16.6L4 16L6.8 11.4L4.2 6.8L9.4 6.8L12 2Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle cx="12" cy="11.6" r="2.6" fill="currentColor" />
                </svg>
              </span>
              <span className="font-display text-2xl font-bold text-white">তাহারা(Taharah) ইসলামিক পণ্যগুলো</span>
            </button>

            <p className="text-sm text-[#B7C3D0] leading-relaxed">
              বিশ্বস্ততা ও খাঁটি মানের প্রতিশ্রুতি নিয়ে বাংলাদেশের সেরা ইসলামিক লাইফস্টাইল, ইবাদত সামগ্রী ও সুন্নাহ পণ্যের অনলাইন ঠিকানা।
            </p>

            <div className="space-y-2 pt-1 text-sm text-[#CFD8E3]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFB75B] shrink-0 mt-1" />
                <span>শাহজালাল ইউনিভার্সিটি গেট আখালিয়া,পোস্ট কোড: ৩১১৪.সিলেটে, বাংলাদেশ</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#DFB75B] shrink-0" />
                <span className="tabular-nums">+৮৮০ ১৭০০-১২৩৪৫৬</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#DFB75B] shrink-0" />
                <span>support@alaminstore.com.bd</span>
              </div>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#DFB75B] mb-4">
              পণ্যের ক্যাটাগরি
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C7D2DE]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('prayer-mat-tasbih')}
                  className="hover:text-[#DFB75B] transition-colors cursor-pointer"
                >
                  জায়নামাজ ও তসবিহ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('quran-books')}
                  className="hover:text-[#DFB75B] transition-colors cursor-pointer"
                >
                  পবিত্র কুরআন ও ইসলামিক বই
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('islamic-attire')}
                  className="hover:text-[#DFB75B] transition-colors cursor-pointer"
                >
                  ইসলামিক পোশাক ও টুপি
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('attar-fragrance')}
                  className="hover:text-[#DFB75B] transition-colors cursor-pointer"
                >
                  আতর ও সুগন্ধি
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('honey-dates')}
                  className="hover:text-[#DFB75B] transition-colors cursor-pointer"
                >
                  মধু ও খেজুর
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('saffron')}
                  className="hover:text-[#DFB75B] transition-colors cursor-pointer"
                >
                  জাফরান ও ইসলামিক উপহার
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Useful Links */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#DFB75B] mb-4">
              প্রয়োজনীয় লিংক
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C7D2DE]">
              <li>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="hover:text-[#DFB75B] transition-colors cursor-pointer"
                >
                  হোম পেজ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenFeaturedProduct}
                  className="hover:text-[#DFB75B] transition-colors cursor-pointer"
                >
                  বিশেষ পণ্য: জায়নামাজ ও তসবিহ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('islamic-gifts')}
                  className="hover:text-[#DFB75B] transition-colors cursor-pointer"
                >
                  কর্পোরেট ও হাদিয়া প্যাকেজ
                </button>
              </li>
              <li>
                <span className="text-[#94A6B8]">সারা দেশে ক্যাশ অন ডেলিভারি</span>
              </li>
              <li>
                <span className="text-[#94A6B8]">৭ দিনের সহজ রিটার্ন ও এক্সচেঞ্জ নীতি</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="font-display text-base font-semibold text-[#DFB75B]">
              নিউজলেটার ও বিশেষ অফার
            </h3>
            <p className="text-sm text-[#B7C3D0] leading-relaxed">
              রমজান, ঈদ এবং নতুন কালেকশনের ছাড়ের খবর সবার আগে পেতে ইমেইল যুক্ত করুন।
            </p>
            {subscribed ? (
              <div className="p-3.5 rounded-lg bg-[#132B47] border border-[#C89B3C]/40 text-sm text-[#DFB75B]">
                ধন্যবাদ! আপনি সফলভাবে আমাদের নিউজলেটারে যুক্ত হয়েছেন।
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="আপনার ইমেইল লিখুন..."
                  aria-label="নিউজলেটারের জন্য ইমেইল"
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white text-[#0B1E33] text-sm placeholder-[#647282] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#C89B3C] hover:bg-[#DFB75B] text-[#0B1E33] text-sm font-bold transition-colors cursor-pointer"
                >
                  সাবস্ক্রাইব করুন
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1D3550] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A6B8]">
          <p>© ২০২৬ আল-আমিন ইসলামিক স্টোর। সর্বস্বত্ব সংরক্ষিত।</p>
          <p>ডেলিভারি সময়: ঢাকায় ২৪-৪৮ ঘণ্টা · ঢাকার বাইরে ২-৪ কার্যদিবস</p>
        </div>
      </div>
    </footer>
  );
};
