import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Globe2,
  Maximize2,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import { Product } from '../types';
import { formatBDT, toBanglaDigits } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';
import { ProductCard } from './ProductCard';

interface ProductDetailsPageProps {
  product: Product;
  relatedProducts: Product[];
  onBackHome: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    variantId?: string,
    variantName?: string
  ) => void;
  onBuyNow: (
    product: Product,
    quantity: number,
    variantId?: string,
    variantName?: string
  ) => void;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  product,
  relatedProducts,
  onBackHome,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedMediaIdx, setSelectedMediaIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedMediaIdx(0);
    setSelectedVariantIdx(0);
    setQuantity(1);
    setAddedFeedback(false);
    setLightboxOpen(false);
  }, [product.id]);

  const activeMedia = product.media[selectedMediaIdx] ?? product.media[0];
  const activeVariant = product.variants?.[selectedVariantIdx];
  const effectivePrice = product.price + (activeVariant?.priceDelta ?? 0);

  const handleAdd = () => {
    onAddToCart(product, quantity, activeVariant?.id, activeVariant?.name);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuy = () => {
    onBuyNow(product, quantity, activeVariant?.id, activeVariant?.name);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-16">
      {/* Breadcrumb & Back Control */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E7E1D4]">
        <nav aria-label="ব্রেডক্রাম্ব" className="flex items-center gap-2 text-xs sm:text-sm text-[#5D6B7A]">
          <button
            type="button"
            onClick={onBackHome}
            className="hover:text-[#0B1E33] font-medium cursor-pointer"
          >
            হোম
          </button>
          <span aria-hidden="true">/</span>
          <span>{product.categoryName}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#0B1E33] font-semibold truncate max-w-[200px] sm:max-w-md">
            {product.name}
          </span>
        </nav>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1E33] hover:text-[#A67C23] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>হোম পেজে ফিরে যান</span>
        </button>
      </div>

      {/* Main Split: Sticky Gallery Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Multiple HD Product Images Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-white border border-[#E7E1D4] shadow-sm">
            <ProductVisual
              kind={activeMedia.kind}
              src={activeMedia.src}
              alt={activeMedia.alt}
            />
            {product.discountPercent && (
              <span className="absolute top-4 left-4 bg-[#9E1B1B] text-white text-xs font-bold px-2.5 py-1 rounded tabular-nums">
                {toBanglaDigits(product.discountPercent)}% ছাড়
              </span>
            )}
            {activeMedia.kind === 'image' && activeMedia.src && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="ছবি বড় করে দেখুন"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#0B1E33]/85 hover:bg-[#0B1E33] text-white text-xs font-semibold px-3 py-2 rounded-lg backdrop-blur-sm transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#DFB75B]" />
                <span>বড় করে দেখুন</span>
              </button>
            )}
          </div>

          {/* HD Thumbnail Switcher */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {product.media.map((mediaItem, idx) => {
              const isSelected = idx === selectedMediaIdx;
              return (
                <button
                  key={mediaItem.id}
                  type="button"
                  onClick={() => setSelectedMediaIdx(idx)}
                  aria-label={`${mediaItem.label} ছবি দেখুন`}
                  className={`group rounded-xl overflow-hidden border-2 text-left transition-all cursor-pointer bg-white ${
                    isSelected
                      ? 'border-[#C89B3C] shadow-sm'
                      : 'border-[#E7E1D4] hover:border-[#0B1E33]/40'
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ProductVisual
                      kind={mediaItem.kind}
                      src={mediaItem.src}
                      alt={mediaItem.alt}
                    />
                  </div>
                  <p
                    className={`px-2 py-1.5 text-[11px] font-semibold truncate ${
                      isSelected ? 'text-[#0B1E33] bg-[#F9F5EA]' : 'text-[#5D6B7A]'
                    }`}
                  >
                    {mediaItem.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module & Quality/Origin Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-[#E7E1D4] rounded-2xl p-6 sm:p-7 space-y-5">
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5D6B7A]">
              <span className="font-semibold text-[#A67C23]">{product.categoryName}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1E6B3B] font-semibold">
                {product.inStock ? 'স্টকে আছে' : 'স্টক শেষ'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#C89B3C] text-[#C89B3C]" />
                <strong className="text-[#0B1E33]">{toBanglaDigits(product.rating.toFixed(1))}</strong>
                <span>({toBanglaDigits(product.reviewCount)}টি রিভিউ)</span>
              </span>
            </div>

            {/* Product Title & Subtitle */}
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E33] leading-snug [text-wrap:balance]">
                {product.name}
              </h1>
              <p className="text-sm sm:text-base text-[#4C5C6E] mt-2 leading-relaxed">
                {product.shortSubtitle}
              </p>
            </div>

            {/* BDT Price Box */}
            <div className="pt-2 pb-4 border-b border-[#EFEAE0] flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold text-[#0B1E33] tabular-nums">
                {formatBDT(effectivePrice)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-base text-[#8A96A3] line-through tabular-nums">
                    {formatBDT(product.originalPrice)}
                  </span>
                  <span className="text-xs font-semibold text-[#1E6B3B] tabular-nums">
                    আপনি সাশ্রয় করছেন {formatBDT(product.originalPrice - effectivePrice)}
                  </span>
                </>
              )}
            </div>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#0B1E33]">
                  ধরন / রঙ নির্বাচন করুন:{' '}
                  <span className="text-[#A67C23]">{activeVariant?.name}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((variant, idx) => {
                    const active = idx === selectedVariantIdx;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B1E33] text-white border-[#0B1E33]'
                            : 'bg-[#F9F8F4] text-[#0B1E33] border-[#DDD5C4] hover:border-[#0B1E33]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                          style={{ backgroundColor: variant.swatchHex }}
                        />
                        <span>{variant.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Stepper & Primary Buy CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <div className="inline-flex items-center justify-between border border-[#D8D0C0] rounded-lg px-2 py-1 bg-[#F9F8F4] sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="পরিমাণ কমান"
                  className="p-2 text-[#0B1E33] hover:bg-[#EAE3D2] rounded cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold text-[#0B1E33] tabular-nums">
                  {toBanglaDigits(quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="পরিমাণ বাড়ান"
                  className="p-2 text-[#0B1E33] hover:bg-[#EAE3D2] rounded cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C89B3C] hover:bg-[#DFB75B] text-[#0B1E33] font-bold text-sm px-5 py-3.5 rounded-lg transition-colors cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>কার্টে যোগ হয়েছে</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>কার্টে যোগ করুন</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleBuy}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B1E33] hover:bg-[#132B47] text-white font-bold text-sm px-5 py-3.5 rounded-lg transition-colors cursor-pointer"
              >
                <span>এখনই অর্ডার করুন</span>
              </button>
            </div>

            {/* Key Highlights */}
            <div className="pt-4 border-t border-[#EFEAE0] space-y-2">
              <p className="text-xs font-bold text-[#0B1E33]">মূল বৈশিষ্ট্যসমূহ:</p>
              <ul className="space-y-1.5 text-sm text-[#435365]">
                {product.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#A67C23] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quality Grade & Country of Origin Card */}
          <div className="bg-white border border-[#E7E1D4] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-4 border-b border-[#EFEAE0] pb-3">
              <h2 className="font-display text-lg font-bold text-[#0B1E33] flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-[#A67C23]" />
                <span>পণ্যের গুণগত মান ও উৎপত্তির দেশ</span>
              </h2>
              <span className="text-xs font-semibold text-[#1E6B3B] flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                <span>মান পরীক্ষিত</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {product.qualitySpecs.map((spec, idx) => (
                <div
                  key={idx}
                  className="bg-[#F9F8F4] border border-[#EAE4D7] rounded-lg px-3.5 py-2.5"
                >
                  <span className="block text-[11px] font-semibold text-[#647282]">
                    {spec.label}
                  </span>
                  <span className="block font-semibold text-[#0B1E33] mt-0.5">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Description, Usage Instructions & Storage Method */}
      <section className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Full Description */}
        <div className="bg-white border border-[#E7E1D4] rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#0B1E33] pb-2.5 border-b border-[#EFEAE0]">
            পণ্যের সম্পূর্ণ বিবরণ
          </h2>
          <p className="text-sm text-[#3E4E5E] leading-relaxed">{product.description}</p>
        </div>

        {/* Usage Instructions */}
        <div className="bg-white border border-[#E7E1D4] rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#0B1E33] pb-2.5 border-b border-[#EFEAE0]">
            ব্যবহারবিধি
          </h2>
          <ul className="space-y-2.5 text-sm text-[#3E4E5E] leading-relaxed">
            {product.usageInstructions.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-bold text-[#A67C23] tabular-nums shrink-0">
                  {toBanglaDigits(i + 1)}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Storage & Care Method */}
        <div className="bg-white border border-[#E7E1D4] rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#0B1E33] pb-2.5 border-b border-[#EFEAE0] flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-[#A67C23]" />
            <span>সংরক্ষণ পদ্ধতি</span>
          </h2>
          <ul className="space-y-2.5 text-sm text-[#3E4E5E] leading-relaxed">
            {product.storageMethod.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-bold text-[#A67C23] tabular-nums shrink-0">
                  {toBanglaDigits(i + 1)}.
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl font-bold text-[#0B1E33]">
              অন্যান্য জনপ্রিয় ইসলামিক পণ্য
            </h2>
            <button
              type="button"
              onClick={onBackHome}
              className="text-sm font-semibold text-[#A67C23] hover:text-[#0B1E33] cursor-pointer"
            >
              সব দেখুন →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onSelectProduct={onSelectProduct}
                onAddToCart={(p) => onAddToCart(p, 1)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Buy Bar (<=15% viewport height) */}
      <div className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white border-t border-[#E7E1D4] px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
        <div>
          <span className="block text-[11px] text-[#647282]">মোট মূল্য</span>
          <span className="text-base font-bold text-[#0B1E33] tabular-nums">
            {formatBDT(effectivePrice * quantity)}
          </span>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 py-2.5 px-4 bg-[#C89B3C] text-[#0B1E33] font-bold text-sm rounded-lg cursor-pointer"
        >
          {addedFeedback ? 'যোগ হয়েছে ✓' : 'কার্টে যোগ করুন'}
        </button>
      </div>

      {/* HD Image Lightbox Modal */}
      {lightboxOpen && activeMedia.src && (
        <div
          className="fixed inset-0 z-50 bg-[#071422]/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="পণ্যের বড় ছবি"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="ছবি বন্ধ করুন"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[#0B1E33]/80 text-white hover:bg-[#0B1E33] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeMedia.src}
              alt={activeMedia.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[82vh] object-contain bg-[#F9F8F4]"
            />
            <div className="px-5 py-3 bg-white border-t border-[#E7E1D4] flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-[#0B1E33]">{activeMedia.label}</span>
              <span className="text-[#647282]">{product.name}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
