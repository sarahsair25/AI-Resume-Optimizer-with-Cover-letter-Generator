import React from 'react';
import { Search, Edit3, Mail, CheckCircle2 } from 'lucide-react';

const features = [
  {
    title: 'ATS Keyword Matching',
    description: 'Our proprietary algorithm identifies the exact skills and keywords ATS systems are looking for in your target role.',
    icon: <Search className="w-6 h-6" />,
  },
  {
    title: 'Impact-Focused Rewriting',
    description: 'Transform weak bullet points into high-impact achievement statements using our specialized AI model.',
    icon: <Edit3 className="w-6 h-6" />,
  },
  {
    title: 'Tailored Cover Letters',
    description: 'Generate personalized cover letters that highlight your relevant strengths for the specific company and role.',
    icon: <Mail className="w-6 h-6" />,
  },
  {
    title: 'Formatting Check',
    description: 'Ensure your resume structure is easily readable by both automated systems and human recruiters.',
    icon: <CheckCircle2 className="w-6 h-6" />,
  },
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Everything you need to beat the ATS</h2>
          <p className="text-lg text-slate-600">Built by recruiters and AI experts to help you get more interviews and land the job you deserve.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
