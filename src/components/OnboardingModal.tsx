import React, { useState, useEffect } from 'react';
import { X, Mail, Target, ArrowRight } from 'lucide-react';
import { captureEvent } from '@/lib/analytics';

export default function OnboardingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('');

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('resumatch_onboarding_seen');
    if (!hasSeenOnboarding) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('resumatch_onboarding_seen', 'true');
    captureEvent('onboarding_closed', { step });
  };

  const handleNext = () => {
    if (step === 1 && email) {
      setStep(2);
      captureEvent('onboarding_email_submitted');
    } else if (step === 2) {
      handleClose();
      captureEvent('onboarding_completed', { goal });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative animate-in zoom-in-95 duration-300">
        <button 
          onClick={handleClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8 pt-12">
          <div className="mb-8">
            <div className="flex gap-2 mb-4">
              <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-indigo-600' : 'bg-slate-100'}`}></div>
              <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-indigo-600' : 'bg-slate-100'}`}></div>
            </div>
            
            {step === 1 ? (
              <>
                <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Welcome to ResuMatch AI!</h2>
                <p className="text-slate-600">Let's get your job search on the fast track. Where should we send your optimization tips?</p>
              </>
            ) : (
              <>
                <h2 className="text-3xl font-extrabold text-slate-900 mb-2">What's your goal?</h2>
                <p className="text-slate-600">Knowing your target helps our AI provide more relevant suggestions.</p>
              </>
            )}
          </div>

          <div className="space-y-6">
            {step === 1 ? (
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                  <Mail size={20} />
                </div>
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'tech', label: 'Landing a Tech Role', icon: '💻' },
                  { id: 'career-change', label: 'Career Change', icon: '🔄' },
                  { id: 'promotion', label: 'Internal Promotion', icon: '📈' },
                  { id: 'other', label: 'General Optimization', icon: '✨' },
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                      goal === g.id 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                        : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200'
                    }`}
                  >
                    <span className="text-2xl">{g.icon}</span>
                    <span className="font-bold">{g.label}</span>
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={handleNext}
              disabled={step === 1 ? !email : !goal}
              className="w-full py-4 bg-indigo-600 text-white font-extrabold rounded-2xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
            >
              {step === 1 ? 'Get Started' : 'Finish Setup'}
              <ArrowRight size={20} />
            </button>

            <p className="text-center text-xs text-slate-400">
              No spam, ever. Just high-value career insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
