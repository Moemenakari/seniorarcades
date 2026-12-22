/**
 * ============================================================
 * AUTH MODAL COMPONENT
 * ============================================================
 * Purpose: Unified authentication modal with Login (phone + 
 * password), Register (phone + password + name), and a
 * "forgot password" screen that sends people to WhatsApp.
 * ============================================================
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { persistSession } from '../utils/authSession';
import { API_BASE_URL } from '../config';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('signup');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const resetForm = () => {
    setName(''); setPhone(''); setPassword('');
    setError('');
  };

  const switchMode = (newMode: 'login' | 'signup' | 'forgot') => {
    resetForm();
    setMode(newMode);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Login or Register
      const endpoint = mode === 'signup' ? 'register' : 'login';
      const payload = mode === 'signup' 
        ? { name, phone, password } 
        : { phone, password };
      
      const res = await fetch(`${API_BASE_URL}/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok) {
        persistSession(data.token, data.user);
        onSuccess();
      } else {
        setError(data.error || 'Authentication failed. Please check your details and try again.');
      }
    } catch (err) {
      console.error('Network error:', err);
      setError('Network error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
      >
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:text-gray-800 hover:bg-gray-200 transition-colors text-lg font-bold">
          ✕
        </button>
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {mode === 'signup' ? 'Create Account' : mode === 'login' ? 'Welcome Back' : 'Reset Password'}
          </h2>
          <p className="text-sm text-gray-500 mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            {mode === 'signup' 
              ? 'Sign up with your phone number to continue.' 
              : mode === 'login' 
              ? 'Login with your phone number and password.'
              : 'Message us on WhatsApp and we will help you get back into your account.'}
          </p>

          {/* Mode Tabs */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            <button type="button" onClick={() => switchMode('signup')} className={`py-2 rounded-lg text-sm font-bold border transition-all ${mode === 'signup' ? 'bg-[#1a2332] text-white border-[#1a2332]' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}>
              Sign Up
            </button>
            <button type="button" onClick={() => switchMode('login')} className={`py-2 rounded-lg text-sm font-bold border transition-all ${mode === 'login' ? 'bg-[#1a2332] text-white border-[#1a2332]' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}>
              Login
            </button>
            <button type="button" onClick={() => switchMode('forgot')} className={`py-2 rounded-lg text-sm font-bold border transition-all ${mode === 'forgot' ? 'bg-[#1a2332] text-white border-[#1a2332]' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}>
              Forgot?
            </button>
          </div>

          {/* Messages */}
          {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">{error}</div>}

          {mode === 'forgot' ? (
            <a href="https://wa.me/9613919876" target="_blank" rel="noopener noreferrer"
              className="block w-full text-center py-3.5 rounded-xl font-bold text-white transition-all hover:shadow-lg"
              style={{ backgroundColor: '#E53935', fontFamily: 'Montserrat, sans-serif' }}>
              WhatsApp 03 919 876
            </a>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Register: Name field */}
              {mode === 'signup' && (
                <input type="text" placeholder="Full Name" required value={name} onChange={e => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E53935] focus:outline-none transition-colors" />
              )}

              <input type="tel" placeholder="Phone Number" required value={phone} onChange={e => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E53935] focus:outline-none transition-colors" />

              <input type="password" placeholder="Password (min 4 characters)" required minLength={4} value={password} onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E53935] focus:outline-none transition-colors" />

              <button type="submit" disabled={loading} 
                className="w-full mt-2 py-3.5 rounded-xl font-bold text-white transition-all hover:shadow-lg disabled:opacity-70"
                style={{ backgroundColor: '#E53935', fontFamily: 'Montserrat, sans-serif' }}>
                {loading ? 'Processing...' : mode === 'signup' ? 'Create Account' : 'Login'}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
