
import React from 'react';
import { CartItem, CheckoutDetails } from '../types';

interface SuccessProps {
  details: CheckoutDetails;
  items: CartItem[];
  onBackToHome: () => void;
}

export const Success: React.FC<SuccessProps> = ({ details, items, onBackToHome }) => {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0) + 5;
  const orderNumber = Math.floor(Math.random() * 900000) + 100000;

  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center animate-in zoom-in fade-in duration-700">
      <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      
      <h1 className="text-4xl font-bold text-slate-900 mb-4">Payment Successful!</h1>
      <p className="text-slate-600 mb-12">
        Thank you, <span className="font-bold text-slate-900">{details.fullName}</span>. 
        Your order <span className="font-mono font-bold text-blue-600">#{orderNumber}</span> has been placed successfully. 
        A confirmation email will be sent to <span className="font-bold text-slate-900">{details.email}</span> shortly.
      </p>

      <div className="bg-white border border-gray-100 rounded-3xl p-8 text-left shadow-sm mb-12">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-gray-50 pb-4">Order Summary</h3>
        <div className="space-y-4 mb-8">
          {items.map(item => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-slate-600">{item.name} x {item.quantity}</span>
              <span className="font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between pt-4 border-t border-gray-100">
          <span className="font-bold text-slate-900">Total Charged</span>
          <span className="font-bold text-blue-600">${total.toFixed(2)}</span>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-100">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Shipping To</p>
          <p className="text-sm text-slate-600 leading-relaxed">
            {details.fullName}<br />
            {details.address}<br />
            {details.city}, {details.zipCode}
          </p>
        </div>
      </div>

      <button 
        onClick={onBackToHome}
        className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95"
      >
        Continue Shopping
      </button>
    </div>
  );
};
