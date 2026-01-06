
import React, { useState } from 'react';
import { CartItem, CheckoutDetails } from '../types';
import { supabase } from '../lib/supabase';

interface CheckoutProps {
  items: CartItem[];
  onComplete: (details: CheckoutDetails) => void;
  onBack: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ items, onComplete, onBack }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutDetails>({
    email: '',
    fullName: '',
    address: '',
    city: '',
    zipCode: ''
  });

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 5.00;
  const total = subtotal + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      // 1. Prepare data for Supabase
      const orderData = {
        email: form.email,
        full_name: form.fullName,
        address: form.address,
        city: form.city,
        zip_code: form.zipCode,
        total_amount: total,
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          compatibility: item.compatibility
        })),
        created_at: new Date().toISOString()
      };

      // 2. Insert into Supabase 'orders' table
      const { error: dbError } = await supabase
        .from('orders')
        .insert([orderData]);

      if (dbError) throw dbError;

      // 3. Simulate short payment delay for UX
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      onComplete(form);
    } catch (err: any) {
      console.error('Order submission failed:', err);
      setError(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-24 animate-in fade-in duration-500">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-blue-600 font-medium mb-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Shipping Information</h2>
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
              <input 
                required
                type="email" 
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                placeholder="John Doe"
                value={form.fullName}
                onChange={e => setForm({...form, fullName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Shipping Address</label>
              <input 
                required
                type="text" 
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                placeholder="123 Luxury Lane"
                value={form.address}
                onChange={e => setForm({...form, address: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">City</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  value={form.city}
                  onChange={e => setForm({...form, city: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">ZIP Code</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  value={form.zipCode}
                  onChange={e => setForm({...form, zipCode: e.target.value})}
                />
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Payment Method</h3>
              <div className="bg-gray-50 p-6 rounded-2xl border-2 border-blue-600 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-[10px] mr-4">STRIPE</div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Secure Payment</p>
                    <p className="text-xs text-slate-500">Pay via Credit Card or PayPal</p>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>

            <button 
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-white shadow-xl transition-all flex items-center justify-center ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98]'}`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : `Pay $${total.toFixed(2)}`}
            </button>
          </form>
        </div>

        <div>
          <div className="bg-white border border-gray-100 rounded-3xl p-8 sticky top-24 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-8">Order Summary</h3>
            <div className="space-y-6 mb-8">
              {items.map(item => (
                <div key={item.id} className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-sm font-bold text-slate-900 leading-tight">{item.name}</h4>
                    <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-slate-900 text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Shipping</span>
                <span className="font-bold text-slate-900">${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-4 mt-2 border-t border-slate-900">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-2xl font-black text-slate-900">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
