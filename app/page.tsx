'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const triggerCall = async () => {
    setStatus('loading');

    const res = await fetch('/api/magic-call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber: phone }),
    });

    if (res.ok) setStatus('success');
    else setStatus('idle');
  };

  return (
    <div className="min-h-screen bg-[#F2E6D8] flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/30 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-white/50 w-full max-w-md"
      >
        <h1 className="text-3xl font-serif text-[#1D4E56] mb-2">Ivora.</h1>
        <p className="text-[#1D4E56]/80 mb-6">Experience the concierge.</p>

        {status === 'success' ? (
          <div className="text-emerald-700 font-medium">Calling you now...</div>
        ) : (
          <>
            <input
              type="tel"
              placeholder="+17035550199"
              className="w-full p-3 rounded-lg bg-white/50 border border-[#1D4E56]/20 text-[#1D4E56] mb-4 outline-none focus:border-[#C5A059]"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button
              onClick={triggerCall}
              disabled={status === 'loading'}
              className="w-full py-3 bg-[#1D4E56] text-[#F2E6D8] rounded-lg font-medium hover:bg-[#153a40] transition-colors"
            >
              {status === 'loading' ? 'Connecting...' : 'Call Me'}
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
}
