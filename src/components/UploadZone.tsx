import React, { useState } from 'react';
import { captureEvent } from '@/lib/analytics';

interface UploadZoneProps {
  onFileSelected: (file: File) => void;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFileSelected }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file) return;
    captureEvent('resume_uploaded', { 
      fileName: file.name,
      fileType: file.type || file.name.split('.').pop(),
      fileSize: file.size,
    });
    onFileSelected(file);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div 
        className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition-all duration-200 ${
          isDragging 
            ? 'border-indigo-500 bg-indigo-50/50 ring-4 ring-indigo-50' 
            : 'border-slate-200 bg-white hover:border-slate-300'
        }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => { 
          e.preventDefault(); 
          setIsDragging(false); 
          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
          }
        }}
      >
        <input 
          type="file" 
          ref={fileInputRef}
          className="hidden" 
          accept=".pdf,.docx,.txt"
          onChange={(e) => e.target.files && handleFile(e.target.files[0])}
        />
        <div className="w-24 h-24 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto mb-8 text-indigo-600 shadow-inner">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        
        <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Upload your resume</h3>
        <p className="text-slate-500 mb-10 max-w-sm mx-auto leading-relaxed">
          Drag and drop your PDF or Word document here, or click to browse files.
        </p>
        
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="px-10 py-4 bg-white border-2 border-slate-100 text-slate-700 font-black rounded-2xl hover:bg-slate-50 hover:border-indigo-600 hover:text-indigo-600 transition-all duration-300 shadow-sm"
        >
          Select File
        </button>
        
        <div className="mt-10 pt-10 border-t border-slate-50 flex items-center justify-center gap-10">
          <div className="flex items-center gap-3 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
            <span className="w-8 h-8 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100 text-slate-400">PDF</span>
            <span>Recommended</span>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
            <span className="w-8 h-8 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100 text-slate-400">DOC</span>
            <span>Supported</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadZone;
