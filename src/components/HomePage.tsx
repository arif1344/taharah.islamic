import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { Category, CategoryId, Product } from '../types';
import { HERO_BANNER_IMAGE, PROMO_BANNER_IMAGE } from '../data/catalog';
import { ProductCard } from './ProductCard';
import { ProductVisual } from './ProductVisual';
import { toBanglaDigits } from '../utils/formatters';

interface HomePageProps {
  categories: Category[];
  products: Product[];
  selectedCategory: CategoryId | 'all';
  searchQuery: string;
  onSelectCategory: (categoryId: CategoryId | 'all') => void;
  onClearSearch: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenFeaturedProduct: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  categories,
  products,
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onClearSearch,
  onSelectProduct,
  onAddToCart,
  onOpenFeaturedProduct,
}) => {
  const [collectionTab, setCollectionTab] = useState<'all' | 'new' | 'bestseller'>('all');

  const featuredProducts = useMemo(
    () => products.filter((p) => p.isFeatured).slice(0, 4),
    [products]
  );

  const filteredCatalog = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === 'all' || p.categoryId === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortSubtitle.toLowerCase().includes(q) ||
        p.originCountry.toLowerCase().includes(q);
      const matchesTab =
        collectionTab === 'all' ||
        (collectionTab === 'new' && p.isNew) ||
        (collectionTab === 'bestseller' && p.isBestSeller);
      return matchesCategory && matchesQuery && matchesTab;
    });
  }, [products, selectedCategory, searchQuery, collectionTab]);

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);
  const isFiltering = selectedCategory !== 'all' || searchQuery.trim().length > 0;

  const scrollToCatalog = (catId: CategoryId | 'all') => {
    onSelectCategory(catId);
    setCollectionTab('all');
    setTimeout(() => {
      document.getElementById('catalog-grid')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <main className="pb-16">
      {/* 1. বড় Promotional Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="relative rounded-2xl overflow-hidden bg-[#0B1E33] text-white border border-[#1E3A5F] shadow-[0_20px_50px_-20px_rgba(7,20,34,0.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[380px] lg:min-h-[440px]">
            {/* Hero Photography Side (Left on desktop, matching reference) */}
            <div className="relative lg:col-span-6 min-h-[240px] sm:min-h-[300px] lg:min-h-full overflow-hidden">
              <img
                src={HERO_BANNER_IMAGE}
                alt="প্রিমিয়াম তুর্কি জায়নামাজ, পবিত্র কুরআন ও সোনালি ফানুস"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-left"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B1E33] via-[#0B1E33]/25 to-transparent lg:from-transparent lg:via-[#0B1E33]/50 lg:to-[#0B1E33]"
              />
            </div>

            {/* Hero Editorial Content Side (Right) */}
            <div className="relative lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#0B1E33]">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#DFB75B] mb-3">
                খাঁটি ঐতিহ্য · বিশ্বস্ত মান · সারা দেশে ডেলিভারি
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.22] text-white [text-wrap:balance] mb-4">
                আধ্যাত্মিক প্রশান্তি ও{' '}
                <span className="text-[#DFB75B]">রাজকীয় ইসলামিক</span>{' '}
                পণ্যসম্ভার
              </h1>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl mb-7">
                তুরস্কের মখমল জায়নামাজ ও ক্রিস্টাল তসবিহ থেকে শুরু করে মদিনার আজওয়া খেজুর, খাঁটি উদ আতর ও ইরানি জাফরান—সবকিছুই এক বিশ্বস্ত ঠিকানায়।
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenFeaturedProduct}
                  className="inline-flex items-center gap-2 bg-[#C89B3C] hover:bg-[#DFB75B] text-[#0B1E33] font-bold text-sm sm:text-[15px] px-6 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>জায়নামাজ ও তসবিহ দেখুন</span>
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCatalog('all')}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm sm:text-[15px] px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>সকল কালেকশন</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Categories (৭টি ইসলামিক ক্যাটাগরি) */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#0B1E33]">
              পণ্যের ক্যাটাগরি
            </h2>
            <p className="text-sm text-[#5D6B7A] mt-0.5">
              পছন্দের ক্যাটাগরি বেছে নিয়ে খাঁটি ইসলামিক পণ্য খুঁজুন
            </p>
          </div>
          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="text-sm font-semibold text-[#A67C23] hover:text-[#0B1E33] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>সব ক্যাটাগরি দেখুন</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToCatalog(isActive ? 'all' : cat.id)}
                className={`group flex flex-col items-center text-center p-3 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1E33] border-[#0B1E33] text-white shadow-md'
                    : 'bg-white border-[#E7E1D4] text-[#0B1E33] hover:border-[#C89B3C] hover:-translate-y-0.5'
                }`}
              >
                <div className="w-full aspect-[4/3] rounded-lg overflow-hidden mb-2.5 border border-[#EAE4D7]">
                  <ProductVisual
                    kind={cat.visualKind}
                    src={cat.imageSrc}
                    alt={cat.name}
                    imgClassName="group-hover:scale-105"
                  />
                </div>
                <span className="text-[13px] font-semibold leading-snug line-clamp-2">
                  {cat.name}
                </span>
                <span
                  className={`text-[11px] mt-1 tabular-nums ${
                    isActive ? 'text-[#DFB75B]' : 'text-[#647282]'
                  }`}
                >
                  {cat.itemCountLabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Three Feature Promo Cards (Reference 3-Banner Strip) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Prayer Mat & Tasbih Spotlight */}
          <div className="relative rounded-2xl overflow-hidden bg-[#0B1E33] text-white p-6 flex flex-col justify-between min-h-[190px] border border-[#1E3A5F]">
            <div className="max-w-[66%] relative z-10">
              <p className="text-xs font-semibold text-[#DFB75B] mb-1.5">প্রথম বিশেষ পণ্য</p>
              <h3 className="font-display text-xl font-bold leading-snug mb-2">
                তুর্কি জায়নামাজ ও তসবিহ
              </h3>
              <p className="text-xs text-[#CBD5E1] mb-4">
                মখমল বুনন ও ৯৯ দানার ক্রিস্টাল তসবিহ গিফট বক্স
              </p>
              <button
                type="button"
                onClick={onOpenFeaturedProduct}
                className="inline-flex items-center gap-1.5 bg-[#C89B3C] hover:bg-[#DFB75B] text-[#0B1E33] text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
              >
                <span>বিস্তারিত দেখুন</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <img
              src="/src/assets/images/prayer_mat_tasbih_main_1796124815228.jpg"
              alt="জায়নামাজ ও তসবিহ"
              referrerPolicy="no-referrer"
              className="absolute right-0 bottom-0 w-36 h-36 object-cover rounded-tl-2xl opacity-90 border-t border-l border-[#C89B3C]/40"
            />
          </div>

          {/* Card 2: Islamic Gift Box */}
          <div className="relative rounded-2xl overflow-hidden bg-[#EFE8D8] text-[#0B1E33] p-6 flex flex-col justify-between min-h-[190px] border border-[#DFD4BC]">
            <div className="max-w-[66%] relative z-10">
              <p className="text-xs font-semibold text-[#8C6218] mb-1.5">হাদিয়া ও উপহার</p>
              <h3 className="font-display text-xl font-bold leading-snug mb-2">
                রাজকীয় উপহার প্যাকেজ
              </h3>
              <p className="text-xs text-[#4C5C6E] mb-4">
                বাবা-মা, বিয়ে ও উৎসবের জন্য প্রিমিয়াম গিফট বক্স
              </p>
              <button
                type="button"
                onClick={() => scrollToCatalog('islamic-gifts')}
                className="inline-flex items-center gap-1.5 bg-[#0B1E33] hover:bg-[#132B47] text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
              >
                <span>হাদিয়া দেখুন</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <img
              src="/src/assets/images/prayer_mat_gift_box_1796124815318.jpg"
              alt="ইসলামিক উপহার প্যাকেজ"
              referrerPolicy="no-referrer"
              className="absolute right-0 bottom-0 w-36 h-36 object-cover rounded-tl-2xl border-t border-l border-[#C89B3C]/50"
            />
          </div>

          {/* Card 3: Pure Attar & Sunnah */}
          <div className="relative rounded-2xl overflow-hidden bg-[#4A1219] text-white p-6 flex flex-col justify-between min-h-[190px] border border-[#6E222C]">
            <div className="max-w-[66%] relative z-10">
              <p className="text-xs font-semibold text-[#F0C975] mb-1.5">খাঁটি সুন্নাহ সুগন্ধি</p>
              <h3 className="font-display text-xl font-bold leading-snug mb-2">
                শাহী উদ আতর ও জাফরান
              </h3>
              <p className="text-xs text-[#F5DADA] mb-4">
                অ্যালকোহলমুক্ত দীর্ঘস্থায়ী উদ ও ইরানি সুপার নেগিন
              </p>
              <button
                type="button"
                onClick={() => scrollToCatalog('attar-fragrance')}
                className="inline-flex items-center gap-1.5 bg-[#C89B3C] hover:bg-[#DFB75B] text-[#0B1E33] text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
              >
                <span>সংগ্রহ দেখুন</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <img
              src="/src/assets/images/attar_oud_bottle_1796124815775.jpg"
              alt="শাহী উদ আতর"
              referrerPolicy="no-referrer"
              className="absolute right-0 bottom-0 w-36 h-36 object-cover rounded-tl-2xl border-t border-l border-[#C89B3C]/40"
            />
          </div>
        </div>
      </section>

      {/* 4. বিশেষ অফার ও জনপ্রিয় পণ্য */}
      {!isFiltering && (
        <section id="special-offers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#0B1E33]">
                বিশেষ অফার ও জনপ্রিয় পণ্য
              </h2>
              <p className="text-sm text-[#5D6B7A] mt-1">
                গ্রাহকদের সর্বোচ্চ পছন্দের ও বিশেষ ছাড়কৃত সেরা ইসলামিক পণ্যসমূহ
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToCatalog('all')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1E33] hover:text-[#A67C23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>সব পণ্য দেখুন</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      )}

      {/* 5. মাঝারি Promotional Banner */}
      {!isFiltering && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="relative rounded-2xl overflow-hidden bg-[#0B1E33] text-white border border-[#1E3A5F]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[250px]">
              {/* Left Photography (clean visual without the image's right-side text) */}
              <div className="relative lg:col-span-7 min-h-[200px] lg:min-h-[270px] overflow-hidden">
                <img
                  src={PROMO_BANNER_IMAGE}
                  alt="ইসলামিক গিফট কালেকশন — আতর, খেজুর, জায়নামাজ ও তসবিহ"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-left scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B1E33] via-transparent to-[#0B1E33] lg:from-transparent lg:via-[#0B1E33]/35 lg:to-[#0B1E33]"
                />
              </div>

              {/* Right Bangla Promo Panel (covers right edge cleanly) */}
              <div className="relative lg:col-span-5 bg-[#0B1E33] p-6 sm:p-10 flex flex-col justify-center">
                <span className="text-xs font-semibold text-[#DFB75B] mb-2">
                  বিশেষ হাদিয়া কালেকশন
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-white [text-wrap:balance] mb-3">
                  আত্মীয়-স্বজন ও প্রিয়জনদের জন্য অর্থবহ উপহার
                </h2>
                <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6">
                  কাস্টমাইজড উপহার বক্স ও কর্পোরেট অর্ডারে পাচ্ছেন আকর্ষণীয় বিশেষ মূল্যছাড় এবং আকর্ষণীয় শুভেচ্ছা কার্ড।
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog('islamic-gifts')}
                    className="inline-flex items-center gap-2 bg-[#C89B3C] hover:bg-[#DFB75B] text-[#0B1E33] font-bold text-sm px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>উপহার সামগ্রী দেখুন</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. নতুন পণ্য ও Best Selling Products (Full Filterable Catalog) */}
      <section id="catalog-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#E7E1D4]">
          <div>
            <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#0B1E33]">
              {activeCategoryObj
                ? activeCategoryObj.name
                : searchQuery.trim()
                ? `“${searchQuery.trim()}” অনুসন্ধানের ফলাফল`
                : 'নতুন পণ্য ও Best Selling Products'}
            </h2>
            <p className="text-sm text-[#5D6B7A] mt-1 tabular-nums">
              মোট {toBanglaDigits(filteredCatalog.length)}টি খাঁটি পণ্য প্রদর্শিত হচ্ছে
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(selectedCategory !== 'all' || searchQuery.trim()) && (
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('all');
                  onClearSearch();
                  setCollectionTab('all');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#D8D0C0] bg-white text-[#0B1E33] hover:bg-[#F2EFE7] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ফিল্টার মুছুন</span>
              </button>
            )}

            <div className="inline-flex items-center p-1 bg-[#EFECE3] rounded-lg">
              {[
                { id: 'all', label: 'সকল পণ্য' },
                { id: 'new', label: 'নতুন পণ্য' },
                { id: 'bestseller', label: 'বেস্ট সেলিং' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCollectionTab(tab.id as 'all' | 'new' | 'bestseller')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    collectionTab === tab.id
                      ? 'bg-[#0B1E33] text-white shadow-sm'
                      : 'text-[#435365] hover:text-[#0B1E33]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredCatalog.length === 0 ? (
          <div className="bg-white border border-[#E7E1D4] rounded-2xl p-12 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-[#0B1E33]">
              দুঃখিত, এই মুহূর্তে কোনো পণ্য পাওয়া যায়নি
            </p>
            <p className="text-sm text-[#647282]">
              অনুগ্রহ করে অন্য ক্যাটাগরি বা কীওয়ার্ড দিয়ে অনুসন্ধান করুন।
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onClearSearch();
                setCollectionTab('all');
              }}
              className="px-5 py-2.5 bg-[#0B1E33] text-white text-sm font-semibold rounded-lg hover:bg-[#132B47] cursor-pointer"
            >
              সব পণ্য দেখুন
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredCatalog.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </section>

      {/* Store Trust Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white border border-[#E7E1D4] rounded-2xl p-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#F5F2EA] text-[#A67C23] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0B1E33]">১০০% খাঁটি পণ্যের নিশ্চয়তা</h3>
              <p className="text-xs text-[#5D6B7A] mt-0.5 leading-relaxed">
                তুরস্ক, সৌদি আরব, ইরান ও দুবাই থেকে সরাসরি যাচাইকৃত মানসম্মত পণ্য।
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#F5F2EA] text-[#A67C23] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0B1E33]">দ্রুত হোম ডেলিভারি</h3>
              <p className="text-xs text-[#5D6B7A] mt-0.5 leading-relaxed">
                ২,৫০০ টাকার বেশি অর্ডারে সারা বাংলাদেশে ফ্রি ক্যাশ অন ডেলিভারি।
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#F5F2EA] text-[#A67C23] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0B1E33]">নান্দনিক উপহার প্যাকেজিং</h3>
              <p className="text-xs text-[#5D6B7A] mt-0.5 leading-relaxed">
                প্রতিটি জায়নামাজ ও হাদিয়া সেট সুরক্ষিত গিফট বক্সে সরবরাহ করা হয়।
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
