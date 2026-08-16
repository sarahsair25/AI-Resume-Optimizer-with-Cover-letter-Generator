import React from 'react';

interface Category {
  label: string;
  value: number;
}

interface MatchScoreProps {
  score: number;
  categories: Category[];
}

/**
 * MatchScore component for visualizing the 0-100 score.
 * Displays a large donut-style percentage and category breakdowns.
 */
export const MatchScore: React.FC<MatchScoreProps> = ({ score, categories }) => {
  // Determine color based on score
  const getColor = (s: number) => {
    if (s >= 80) return '#10b981'; // emerald-500
    if (s >= 50) return '#f59e0b'; // amber-500
    return '#ef4444'; // rose-500
  };

  const getBarColor = (s: number) => {
    if (s >= 80) return 'bg-emerald-500';
    if (s >= 50) return 'bg-amber-400';
    return 'bg-rose-500';
  };

  const activeColor = getColor(score);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-3xl border border-slate-200 shadow-sm w-full max-w-md">
      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-8">Overall Match Score</h3>
      
      {/* Donut Chart Visual */}
      <div className="relative flex items-center justify-center w-48 h-48">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r={radius}
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            className="text-slate-50"
          />
          <circle
            cx="96"
            cy="96"
            r={radius}
            stroke={activeColor}
            strokeWidth="12"
            strokeDasharray={circumference}
            style={{ strokeDashoffset: offset, transition: 'stroke-dashoffset 1s ease-in-out' }}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-black text-slate-900 tracking-tight">{score}%</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Match Rate</span>
        </div>
      </div>

      <div className="w-full mt-10 space-y-6">
        {categories.map((cat) => (
          <div key={cat.label} className="group">
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-slate-500 uppercase tracking-wide">{cat.label}</span>
              <span className="text-slate-900">{cat.value}%</span>
            </div>
            <div className="w-full bg-slate-50 rounded-full h-2 overflow-hidden border border-slate-100">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out ${getBarColor(cat.value)}`}
                style={{ width: `${cat.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchScore;
