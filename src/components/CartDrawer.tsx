import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, OrderReceipt, Product } from '../types';
import { formatBDT, toBanglaDigits } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string | undefined, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string | undefined) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'receipt'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'nagad'>('cod');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants?.find((v) => v.id === item.variantId);
      const unitPrice = product.price + (variant?.priceDelta ?? 0);
      return {
        ...item,
        product,
        unitPrice,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0);
  const deliveryCharge = subtotal === 0 || subtotal >= 2500 ? 0 : 80;
  const total = subtotal + deliveryCharge;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং সম্পূর্ণ ঠিকানা লিখুন।');
      return;
    }
    setFormError('');

    const orderNum = `ALM-${toBanglaDigits(Math.floor(1000 + Math.random() * 9000))}`;
    setReceipt({
      orderId: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      items: resolvedItems.map((entry) => ({
        name: entry.product.name,
        variantName: entry.variantName,
        quantity: entry.quantity,
        unitPrice: entry.unitPrice,
      })),
      subtotal,
      deliveryCharge,
      total,
      createdAt: 'আজকের তারিখ',
    });
    onClearCart();
    setStep('receipt');
  };

  const resetAndClose = () => {
    setStep('cart');
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#071422]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="শপিং কার্ট"
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E6E1D6]">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-[#0B1E33] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#DFB75B]" />
            <h2 className="font-display text-lg font-semibold">
              {step === 'cart' && 'আপনার শপিং কার্ট'}
              {step === 'checkout' && 'অর্ডার সম্পন্ন করুন'}
              {step === 'receipt' && 'অর্ডার নিশ্চিত হয়েছে'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="কার্ট বন্ধ করুন"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'receipt' && receipt ? (
            <div className="space-y-5">
              <div className="bg-[#F4F8F4] border border-[#C6DEC6] rounded-xl p-5 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-[#1E6B3B] mx-auto" />
                <h3 className="font-display text-xl font-bold text-[#0B1E33]">
                  জাযাকাল্লাহু খাইরান!
                </h3>
                <p className="text-sm text-[#435365]">
                  আপনার অর্ডার সফলভাবে গৃহীত হয়েছে। অর্ডার নম্বর:{' '}
                  <strong className="text-[#0B1E33] tabular-nums">{receipt.orderId}</strong>
                </p>
              </div>

              <div className="border border-[#E7E1D4] rounded-xl p-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#647282]">গ্রাহকের নাম</span>
                  <span className="font-semibold text-[#0B1E33]">{receipt.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#647282]">মোবাইল</span>
                  <span className="font-semibold text-[#0B1E33] tabular-nums">{receipt.phone}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#647282] shrink-0">ঠিকানা</span>
                  <span className="font-medium text-[#0B1E33] text-right">{receipt.address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#647282]">পেমেন্ট মাধ্যম</span>
                  <span className="font-semibold text-[#0B1E33]">
                    {receipt.paymentMethod === 'cod'
                      ? 'ক্যাশ অন ডেলিভারি'
                      : receipt.paymentMethod === 'bkash'
                      ? 'বিকাশ'
                      : 'নগদ'}
                  </span>
                </div>
              </div>

              <div className="border border-[#E7E1D4] rounded-xl p-4 space-y-2.5 text-sm">
                <p className="font-semibold text-[#0B1E33]">অর্ডারকৃত পণ্যসমূহ</p>
                {receipt.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between gap-2 text-[#435365]">
                    <span>
                      {item.name} {item.variantName ? `(${item.variantName})` : ''} ×{' '}
                      {toBanglaDigits(item.quantity)}
                    </span>
                    <span className="font-semibold text-[#0B1E33] tabular-nums shrink-0">
                      {formatBDT(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#E7E1D4] flex justify-between font-bold text-[#0B1E33] text-base">
                  <span>সর্বমোট পরিশোধযোগ্য</span>
                  <span className="tabular-nums">{formatBDT(receipt.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 bg-[#0B1E33] hover:bg-[#132B47] text-white font-semibold rounded-lg transition-colors cursor-pointer"
              >
                শপিং চালিয়ে যান
              </button>
            </div>
          ) : resolvedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F5F2EA] flex items-center justify-center text-[#A67C23]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-[#0B1E33]">
                  আপনার কার্ট বর্তমানে খালি
                </h3>
                <p className="text-sm text-[#647282] max-w-xs">
                  আমাদের খাঁটি ইসলামিক পণ্যসমূহ দেখুন এবং পছন্দের পণ্য কার্টে যোগ করুন।
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-5 py-2.5 bg-[#0B1E33] text-white text-sm font-semibold rounded-lg hover:bg-[#132B47] cursor-pointer"
              >
                পণ্য দেখুন
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-4">
              {resolvedItems.map((entry) => {
                const media = entry.product.media[0];
                return (
                  <div
                    key={`${entry.productId}-${entry.variantId ?? 'default'}`}
                    className="flex gap-3.5 pb-4 border-b border-[#EFEAE0]"
                  >
                    <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 border border-[#E7E1D4]">
                      <ProductVisual kind={media.kind} src={media.src} alt={entry.product.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-[#0B1E33] line-clamp-1">
                        {entry.product.name}
                      </h3>
                      {entry.variantName && (
                        <p className="text-xs text-[#647282] mt-0.5">{entry.variantName}</p>
                      )}
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#DDD5C4] rounded-md">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(entry.productId, entry.variantId, -1)
                            }
                            aria-label="পরিমাণ কমান"
                            className="p-1.5 text-[#0B1E33] hover:bg-[#F5F2EA] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums">
                            {toBanglaDigits(entry.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(entry.productId, entry.variantId, 1)
                            }
                            aria-label="পরিমাণ বাড়ান"
                            className="p-1.5 text-[#0B1E33] hover:bg-[#F5F2EA] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#0B1E33] tabular-nums">
                            {formatBDT(entry.unitPrice * entry.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.productId, entry.variantId)}
                            aria-label="পণ্য সরিয়ে ফেলুন"
                            className="p-1 text-[#8A96A3] hover:text-[#9E1B1B] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="bg-[#F9F8F4] border border-[#E7E1D4] rounded-lg p-3.5 text-xs text-[#435365]">
                {subtotal >= 2500 ? (
                  <p className="text-[#1E6B3B] font-semibold">
                    অভিনন্দন! ২,৫০০ টাকার বেশি অর্ডারে সারা দেশে ফ্রি ডেলিভারি প্রযোজ্য হয়েছে।
                  </p>
                ) : (
                  <p>
                    আরও{' '}
                    <strong className="text-[#0B1E33] tabular-nums">
                      {formatBDT(2500 - subtotal)}
                    </strong>{' '}
                    টাকার পণ্য যোগ করলে ফ্রি ডেলিভারি পাবেন।
                  </p>
                )}
              </div>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              {formError && (
                <div className="p-3 rounded-lg bg-[#FDF2F2] border border-[#F2C6C6] text-xs text-[#9E1B1B] font-medium">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#0B1E33] mb-1.5">
                  আপনার পূর্ণ নাম *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="যেমন: মো. আব্দুল্লাহ আল মামুন"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D8D0C0] rounded-lg focus:outline-none focus:border-[#0B1E33]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1E33] mb-1.5">
                  মোবাইল নম্বর *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="০১৭XX-XXXXXX"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D8D0C0] rounded-lg focus:outline-none focus:border-[#0B1E33]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1E33] mb-1.5">
                  বিস্তারিত ডেলিভারি ঠিকানা *
                </label>
                <textarea
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="বাসা/হোল্ডিং নম্বর, রোড, এলাকা ও জেলা"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D8D0C0] rounded-lg focus:outline-none focus:border-[#0B1E33]"
                  required
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#0B1E33] mb-2">
                  পেমেন্ট পদ্ধতি নির্বাচন করুন
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'cod', label: 'ক্যাশ অন ডেলিভারি' },
                    { id: 'bkash', label: 'বিকাশ' },
                    { id: 'nagad', label: 'নগদ' },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id as 'cod' | 'bkash' | 'nagad')}
                      className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        paymentMethod === method.id
                          ? 'bg-[#0B1E33] text-white border-[#0B1E33]'
                          : 'bg-white text-[#0B1E33] border-[#D8D0C0] hover:bg-[#F9F8F4]'
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer Summary */}
        {resolvedItems.length > 0 && step !== 'receipt' && (
          <div className="p-6 border-t border-[#E6E1D6] bg-[#F9F8F4] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#435365]">
                <span>উপ-মোট (Subtotal)</span>
                <span className="tabular-nums font-medium text-[#0B1E33]">
                  {formatBDT(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#435365]">
                <span>ডেলিভারি চার্জ</span>
                <span className="tabular-nums font-medium text-[#0B1E33]">
                  {deliveryCharge === 0 ? 'ফ্রি' : formatBDT(deliveryCharge)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#0B1E33] pt-2 border-t border-[#E2DDD0]">
                <span>সর্বমোট</span>
                <span className="tabular-nums">{formatBDT(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 bg-[#C89B3C] hover:bg-[#B2872E] text-[#0B1E33] font-bold rounded-lg transition-colors cursor-pointer"
              >
                অর্ডার করতে এগিয়ে যান →
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3 bg-white border border-[#D8D0C0] text-[#0B1E33] text-sm font-semibold rounded-lg hover:bg-[#F2EFE7] cursor-pointer"
                >
                  পিছনে
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 bg-[#0B1E33] hover:bg-[#132B47] text-white text-sm font-bold rounded-lg transition-colors cursor-pointer"
                >
                  অর্ডার নিশ্চিত করুন
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
