import React from 'react';
import { Trophy, ArrowRight, X } from 'lucide-react';
import { captureEvent } from '@/lib/analytics';

interface SuccessStoryBannerProps {
  score: number;
  onShareSuccess?: () => void;
}

export default function SuccessStoryBanner({ score, onShareSuccess }: SuccessStoryBannerProps) {
  const [isVisible, setIsVisible] = React.useState(score >= 80);

  if (!isVisible) return null;

  const handleAction = () => {
    captureEvent('success_story_cta_clicked', { score });
    onShareSuccess?.();
    const element = document.getElementById('testimonial-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden animate-in slide-in-from-top-4 duration-500">
      <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 translate-x-4 -translate-y-4">
        <Trophy size={120} />
      </div>
      
      <button 
        onClick={() => setIsVisible(false)}
        className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
      >
        <X size={20} />
      </button>

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl">
          🏆
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl font-extrabold mb-1">That's an incredible match score!</h3>
          <p className="text-indigo-100 font-medium">
            Candidates with scores above 80% are 3x more likely to land an interview. 
            Got a success story? We'd love to share it!
          </p>
        </div>

        <button
          onClick={handleAction}
          className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-2 whitespace-nowrap shadow-md"
        >
          Share My Success
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
