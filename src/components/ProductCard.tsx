import React from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';
import { formatBDT, toBanglaDigits } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
}) => {
  const primaryMedia = product.media[0];

  return (
    <article className="group bg-white border border-[#E7E1D4] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-10px_rgba(11,30,51,0.12)]">
      {/* Product Image Stage */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F2EA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C89B3C]"
        aria-label={`${product.name} বিস্তারিত দেখুন`}
      >
        <ProductVisual
          kind={primaryMedia.kind}
          src={primaryMedia.src}
          alt={primaryMedia.alt}
          imgClassName="group-hover:scale-[1.03]"
        />
        {product.discountPercent && (
          <span className="absolute top-3 left-3 bg-[#9E1B1B] text-white text-xs font-semibold px-2 py-0.5 rounded tabular-nums">
            -{toBanglaDigits(product.discountPercent)}%
          </span>
        )}
      </button>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-1.5 text-xs text-[#647282] mb-1.5">
          <span className="truncate">{product.categoryName}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.originCountry.split('(')[0].trim()}</span>
        </div>

        {/* Title */}
        <h3 className="font-display text-[17px] font-semibold leading-snug text-[#0B1E33] mb-2 line-clamp-2">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-left hover:text-[#A67C23] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 text-xs text-[#4C5C6E] mb-4">
          <Star className="w-3.5 h-3.5 fill-[#C89B3C] text-[#C89B3C]" aria-hidden="true" />
          <span className="font-semibold text-[#0B1E33] tabular-nums">
            {toBanglaDigits(product.rating.toFixed(1))}
          </span>
          <span className="text-[#788696] tabular-nums">
            ({toBanglaDigits(product.reviewCount)} রিভিউ)
          </span>
        </div>

        {/* Price & Actions pinned to bottom */}
        <div className="mt-auto pt-3 border-t border-[#F0ECE2] flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[17px] font-bold text-[#0B1E33] tabular-nums leading-tight">
              {formatBDT(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#8A96A3] line-through tabular-nums">
                {formatBDT(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="px-3 py-2 text-xs font-semibold text-[#0B1E33] bg-[#F5F2EA] hover:bg-[#EAE3D2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              বিস্তারিত
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              aria-label={`${product.name} কার্টে যোগ করুন`}
              className="p-2 bg-[#0B1E33] hover:bg-[#C89B3C] text-white rounded-lg transition-colors shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
