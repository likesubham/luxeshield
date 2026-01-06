
import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Filters } from './components/Filters';
import { ProductCard } from './components/ProductCard';
import { ProductDetails } from './components/ProductDetails';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { Success } from './components/Success';
import { InfoPage } from './components/InfoPage';
import { ContactForm } from './components/ContactForm';
import { Product, CartItem, ViewState, Brand, Material, CheckoutDetails } from './types';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  // State Management
  const [view, setView] = useState<ViewState>('shop');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<Brand | 'All'>('All');
  const [selectedMaterial, setSelectedMaterial] = useState<Material | 'All'>('All');
  const [lastCheckoutDetails, setLastCheckoutDetails] = useState<CheckoutDetails | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Derived State
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const brandMatch = selectedBrand === 'All' || p.brand === selectedBrand;
      const materialMatch = selectedMaterial === 'All' || p.material === selectedMaterial;
      return brandMatch && materialMatch;
    });
  }, [selectedBrand, selectedMaterial]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Handlers
  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const handleCheckoutComplete = (details: CheckoutDetails) => {
    setLastCheckoutDetails(details);
    setView('success');
  };

  const navigateTo = (newView: ViewState) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetStore = () => {
    setCart([]);
    setSelectedBrand('All');
    setSelectedMaterial('All');
    navigateTo('shop');
  };

  const scrollToShop = () => {
    if (view !== 'shop') setView('shop');
    setTimeout(() => {
      const el = document.getElementById('shop-grid');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)} 
        onHomeClick={() => navigateTo('shop')}
        onAboutClick={() => navigateTo('about')}
        onCollectionsClick={scrollToShop}
      />

      <main className="flex-grow pt-16">
        {view === 'shop' && (
          <>
            <Hero onShopNow={scrollToShop} />
            
            <div id="shop-grid" className="max-w-7xl mx-auto px-4 py-16 md:py-24">
              <div className="flex flex-col md:flex-row gap-12">
                <aside className="w-full md:w-64 flex-shrink-0">
                  <div className="mb-6 md:mb-10">
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Catalog</h2>
                    <p className="text-slate-500 mt-2 text-sm">Refine by your needs</p>
                  </div>
                  <Filters 
                    selectedBrand={selectedBrand}
                    setSelectedBrand={setSelectedBrand}
                    selectedMaterial={selectedMaterial}
                    setSelectedMaterial={setSelectedMaterial}
                  />
                </aside>

                <div className="flex-grow">
                  <div className="flex justify-between items-end mb-8">
                    <p className="text-sm font-medium text-slate-400">
                      Showing <span className="text-slate-900">{filteredProducts.length}</span> luxury cases
                    </p>
                  </div>
                  
                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                      {filteredProducts.map(product => (
                        <ProductCard 
                          key={product.id} 
                          product={product} 
                          onClick={setSelectedProduct}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
                      <p className="text-slate-400 font-medium">No cases match your selected criteria.</p>
                      <button 
                        onClick={() => { setSelectedBrand('All'); setSelectedMaterial('All'); }}
                        className="mt-4 text-blue-600 font-bold hover:underline"
                      >
                        Clear all filters
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {view === 'about' && (
          <InfoPage 
            title="Our Story"
            onBack={() => setView('shop')}
            content={(
              <div className="space-y-8 text-slate-600 leading-relaxed">
                <p className="text-xl text-slate-900 font-medium">LuxeShield was founded on a simple belief: the tools we use every day should be as beautiful as they are functional.</p>
                <p>Born in a small studio in Stockholm, our journey started with a single piece of premium leather and a vision to protect the technology that connects us. We don't just make cases; we craft companions for your most essential devices.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                  <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-lg" alt="Design process" />
                  <div className="flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Uncompromising Quality</h3>
                    <p>Every LuxeShield case undergoes rigorous testing. We source our materials from sustainable suppliers in Europe, ensuring that every stitch and cut meets our "Excellence Guaranteed" standard.</p>
                  </div>
                </div>
              </div>
            )}
          />
        )}

        {view === 'privacy' && (
          <InfoPage 
            title="Privacy Policy"
            onBack={() => setView('shop')}
            content={(
              <div className="space-y-6 text-slate-600">
                <p>Last updated: June 2024</p>
                <h3 className="text-xl font-bold text-slate-900">1. Information We Collect</h3>
                <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or communicate with our support team.</p>
                <h3 className="text-xl font-bold text-slate-900">2. How We Use Information</h3>
                <p>We use the information we collect to provide, maintain, and improve our services, including processing transactions and sending related information like order confirmations.</p>
                <h3 className="text-xl font-bold text-slate-900">3. Data Security</h3>
                <p>We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, or destruction.</p>
              </div>
            )}
          />
        )}

        {view === 'terms' && (
          <InfoPage 
            title="Terms of Service"
            onBack={() => setView('shop')}
            content={(
              <div className="space-y-6 text-slate-600">
                <p>By using LuxeShield, you agree to the following terms...</p>
                <h3 className="text-xl font-bold text-slate-900">User Conduct</h3>
                <p>You agree not to use our services for any unlawful purpose or in any way that interrupts the availability of the platform.</p>
                <h3 className="text-xl font-bold text-slate-900">Intellectual Property</h3>
                <p>All content on this site is the property of LuxeShield and is protected by international copyright laws.</p>
              </div>
            )}
          />
        )}

        {view === 'sustainability' && (
          <InfoPage 
            title="Our Commitment"
            onBack={() => setView('shop')}
            content={(
              <div className="space-y-8 text-slate-600">
                <div className="bg-green-50 p-8 rounded-3xl border border-green-100 flex items-center space-x-6 mb-12">
                  <div className="text-4xl text-green-600">🌿</div>
                  <div>
                    <h3 className="text-xl font-bold text-green-900">Carbon Neutral by 2026</h3>
                    <p className="text-green-700">We are on a path to offset 100% of our production footprint.</p>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Zero Plastic Packaging</h3>
                <p>Starting in 2024, every LuxeShield order is shipped in 100% compostable packaging. We've eliminated plastic tapes and fillers from our entire supply chain.</p>
                <h3 className="text-2xl font-bold text-slate-900">Recycled Materials</h3>
                <p>Our Silicone series now incorporates 30% recycled ocean plastic, turning waste into high-end protection for your device.</p>
              </div>
            )}
          />
        )}

        {view === 'contact' && (
          <InfoPage 
            title="Contact Us"
            onBack={() => setView('shop')}
            content={(
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">Have a question about your order or our products? Drop us a message and our team will get back to you shortly.</p>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-slate-600">📍</div>
                      <div>
                        <p className="font-bold text-slate-900">Stockholm Studio</p>
                        <p className="text-sm text-slate-500">Drottninggatan 12, 111 51 Stockholm</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-slate-600">📧</div>
                      <div>
                        <p className="font-bold text-slate-900">Support</p>
                        <p className="text-sm text-slate-500">support@luxeshield.com</p>
                      </div>
                    </div>
                  </div>
                </div>
                <ContactForm />
              </div>
            )}
          />
        )}

        {view === 'checkout' && (
          <Checkout 
            items={cart} 
            onBack={() => setView('shop')}
            onComplete={handleCheckoutComplete}
          />
        )}

        {view === 'success' && lastCheckoutDetails && (
          <Success 
            details={lastCheckoutDetails} 
            items={cart} 
            onBackToHome={resetStore} 
          />
        )}
      </main>

      <ProductDetails 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={() => {
          setIsCartOpen(false);
          navigateTo('checkout');
        }}
      />

      <footer className="bg-white border-t border-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold tracking-tighter text-slate-900 mb-6">
              LUXE<span className="text-blue-600">SHIELD</span>
            </div>
            <p className="text-slate-500 max-w-sm mb-6">Premium protection for the devices that matter most. Crafted with care in Stockholm since 2021.</p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors cursor-pointer">IG</div>
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors cursor-pointer">TW</div>
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors cursor-pointer">FB</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Explore</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><button onClick={scrollToShop} className="hover:text-blue-600 transition-colors">Shop All</button></li>
              <li><button onClick={() => navigateTo('about')} className="hover:text-blue-600 transition-colors">Our Story</button></li>
              <li><button onClick={() => navigateTo('sustainability')} className="hover:text-blue-600 transition-colors">Sustainability</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Support</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><button onClick={() => navigateTo('contact')} className="hover:text-blue-600 transition-colors">Contact Us</button></li>
              <li><button onClick={() => navigateTo('privacy')} className="hover:text-blue-600 transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => navigateTo('terms')} className="hover:text-blue-600 transition-colors">Terms of Service</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] text-slate-400 uppercase font-bold tracking-widest">
          <p>© 2024 LuxeShield Global. All Rights Reserved.</p>
          <p>Designed with ❤️ in Stockholm</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
