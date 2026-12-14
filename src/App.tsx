/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CATEGORIES, PRODUCTS } from './data/catalog';
import { CartItem, CategoryId, Product } from './types';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ProductDetailsPage } from './components/ProductDetailsPage';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      productId: 'jaynamaz-tasbih',
      variantId: 'navy-gold',
      variantName: 'রয়েল নেভি ব্লু ও গোল্ড',
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync URL hash with selected product page so links & browser back work naturally
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#product/')) {
        const slug = hash.replace('#product/', '');
        const exists = PRODUCTS.some((p) => p.slug === slug);
        setSelectedProductSlug(exists ? slug : null);
      } else {
        setSelectedProductSlug(null);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openProductPage = (product: Product) => {
    setSelectedProductSlug(product.slug);
    window.location.hash = `product/${product.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFeaturedPrayerMat = () => {
    const firstProduct = PRODUCTS.find((p) => p.id === 'jaynamaz-tasbih') ?? PRODUCTS[0];
    openProductPage(firstProduct);
  };

  const navigateHome = () => {
    setSelectedProductSlug(null);
    if (window.location.hash.startsWith('#product/')) {
      window.location.hash = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId: string) => {
    if (selectedProductSlug !== null) {
      setSelectedProductSlug(null);
      window.location.hash = '';
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (selectedProductSlug !== null && q.trim().length > 0) {
      setSelectedProductSlug(null);
      window.location.hash = '';
    }
  };

  const handleAddToCart = (
    product: Product,
    quantity = 1,
    variantId?: string,
    variantName?: string
  ) => {
    const resolvedVariantId = variantId ?? product.variants?.[0]?.id;
    const resolvedVariantName = variantName ?? product.variants?.[0]?.name;

    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === resolvedVariantId
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: resolvedVariantId,
          variantName: resolvedVariantName,
          quantity,
        },
      ];
    });
  };

  const handleBuyNow = (
    product: Product,
    quantity = 1,
    variantId?: string,
    variantName?: string
  ) => {
    handleAddToCart(product, quantity, variantId, variantName);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string | undefined,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string | undefined) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSelectCategoryFromFooter = (categoryId: CategoryId) => {
    setSelectedCategory(categoryId);
    setSelectedProductSlug(null);
    window.location.hash = '';
    setTimeout(() => {
      document.getElementById('catalog-grid')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const activeProduct = selectedProductSlug
    ? PRODUCTS.find((p) => p.slug === selectedProductSlug) ?? null
    : null;

  const relatedProducts = activeProduct
    ? PRODUCTS.filter((p) => p.id !== activeProduct.id).slice(0, 4)
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F4] text-[#0B1E33]">
      <Header
        cartCount={totalCartCount}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateHome={navigateHome}
        onNavigateSection={navigateToSection}
        onOpenFeaturedProduct={openFeaturedPrayerMat}
      />

      <div className="flex-1">
        {activeProduct ? (
          <ProductDetailsPage
            product={activeProduct}
            relatedProducts={relatedProducts}
            onBackHome={navigateHome}
            onSelectProduct={openProductPage}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
        ) : (
          <HomePage
            categories={CATEGORIES}
            products={PRODUCTS}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onSelectCategory={setSelectedCategory}
            onClearSearch={() => setSearchQuery('')}
            onSelectProduct={openProductPage}
            onAddToCart={(product) => {
              handleAddToCart(product, 1);
              setIsCartOpen(true);
            }}
            onOpenFeaturedProduct={openFeaturedPrayerMat}
          />
        )}
      </div>

      <Footer
        onSelectCategory={handleSelectCategoryFromFooter}
        onOpenFeaturedProduct={openFeaturedPrayerMat}
        onNavigateHome={navigateHome}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        products={PRODUCTS}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
