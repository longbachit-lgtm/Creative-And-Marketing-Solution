import React, { useEffect, useState } from 'react';
import { GeneratedImage } from '../types';
import { XIcon, CopyIcon, CheckIcon, DownloadIcon, BrainCircuitIcon, TrendingUpIcon, CpuIcon, GlobeIcon, PaletteIcon, LightbulbIcon, UsersIcon, LayoutIcon } from './Icons';
import { INNOVATION_STYLES } from '../constants';

interface DetailModalProps {
  data: GeneratedImage | null;
  onClose: () => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ data, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!data || !data.analysis) return null;

  const styleInfo = INNOVATION_STYLES.find(s => s.id === data.styleId);
  const StyleIcon = styleInfo?.id === 'new_needs' ? BrainCircuitIcon :
                    styleInfo?.id === 'new_trends' ? TrendingUpIcon :
                    styleInfo?.id === 'new_tech' ? CpuIcon :
                    styleInfo?.id === 'new_culture' ? GlobeIcon :
                    styleInfo?.id === 'new_aesthetics' ? PaletteIcon :
                    styleInfo?.id === 'new_concepts' ? LightbulbIcon :
                    styleInfo?.id === 'new_expertise' ? UsersIcon : LayoutIcon;

  const handleCopyPrompt = () => {
    if (data.analysis?.optimizedPrompt) {
      navigator.clipboard.writeText(data.analysis.optimizedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (data.imageUrl) {
      const link = document.createElement('a');
      link.href = data.imageUrl;
      link.download = `design-concept-${data.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-indigo-950/40 backdrop-blur-md animate-fadeIn" onClick={onClose}>
      
      {/* Modal Container */}
      <div 
        className="bg-white rounded-[2rem] shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col md:flex-row overflow-hidden border border-white/20"
        onClick={e => e.stopPropagation()}
      >
        
        {/* LEFT: Image Section */}
        <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center relative overflow-hidden border-b md:border-b-0 md:border-r border-gray-100">
           {data.imageUrl ? (
              <>
                 <img 
                   src={data.imageUrl} 
                   alt="Concept" 
                   className="w-full h-full object-contain p-8"
                 />
                 <button 
                   onClick={handleDownload}
                   className="absolute bottom-6 right-6 bg-white/90 hover:bg-white text-gray-800 p-4 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 border border-gray-100"
                   title="Tải ảnh về"
                 >
                   <DownloadIcon className="w-6 h-6" />
                 </button>
              </>
           ) : (
              <div className="p-12 text-center text-gray-300">
                  <div className="text-8xl mb-6 opacity-20">🎨</div>
                  <p className="font-black text-xl uppercase tracking-widest text-gray-400">Chưa tạo ảnh</p>
                  <p className="text-sm mt-2 font-medium">Bản kế hoạch chiến lược đã sẵn sàng.</p>
              </div>
           )}
        </div>

        {/* RIGHT: Content Section */}
        <div className="w-full md:w-1/2 flex flex-col h-full bg-white">
           
           {/* Header */}
           <div className="p-8 border-b border-gray-50 flex justify-between items-start bg-white sticky top-0 z-10">
              <div className="space-y-3">
                  <div className="flex items-center gap-2">
                      {styleInfo && (
                          <div className={`flex items-center gap-2 ${styleInfo.colorClass.replace('bg-', 'text-')} bg-opacity-10 px-3 py-1 rounded-full`}>
                              <StyleIcon className="w-3 h-3" />
                              <span className="text-[10px] font-black uppercase tracking-widest">{styleInfo.name}</span>
                          </div>
                      )}
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-full uppercase tracking-widest">
                        Chiến Lược Sản Phẩm
                      </span>
                  </div>
                  <h2 className="text-3xl font-black text-gray-900 leading-tight tracking-tight">
                    {data.analysis.conceptName}
                  </h2>
                  <div className="relative pl-4">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 rounded-full"></div>
                      <p className="text-sm text-gray-500 italic font-medium leading-relaxed">
                        "{data.analysis.keyMessage}"
                      </p>
                  </div>
              </div>
              <button 
                onClick={onClose}
                className="p-3 -mr-2 text-gray-300 hover:text-gray-900 hover:bg-gray-50 rounded-full transition-all"
              >
                <XIcon className="w-6 h-6" />
              </button>
           </div>

           {/* Scrollable Body */}
           <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-10">
              
              {/* 1. Marketing Info */}
              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-1">
                    <h4 className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Thị Trường & Đối Tượng</h4>
                    <p className="text-sm font-bold text-gray-800">{data.analysis.targetAudience}</p>
                 </div>
                 <div className="space-y-1">
                    <h4 className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Dịp & Bối Cảnh</h4>
                    <p className="text-sm font-bold text-gray-800">{data.analysis.occasion}</p>
                 </div>
              </div>

              {/* 2. REASONING / STRATEGY */}
              {data.analysis.reasoning && (
                  <div className="bg-gray-50 p-6 rounded-[1.5rem] border border-gray-100 relative overflow-hidden">
                      <h3 className="text-xs font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2 mb-4">
                          <BrainCircuitIcon className="w-4 h-4" /> Tại sao có ý tưởng này?
                      </h3>
                      <p className="text-sm text-gray-700 leading-relaxed font-medium">
                          {data.analysis.reasoning}
                      </p>
                  </div>
              )}

              {/* INNOVATION SPECIFIC FIELDS */}
              {data.analysis.techExplanation && (
                  <div className="bg-purple-50 p-6 rounded-[1.5rem] border border-purple-100">
                      <h3 className="text-xs font-black text-purple-700 uppercase tracking-widest flex items-center gap-2 mb-4">
                          ⚙️ Giải Thích Công Nghệ
                      </h3>
                      <p className="text-sm text-purple-900 leading-relaxed font-medium">
                          {data.analysis.techExplanation}
                      </p>
                  </div>
              )}

              {data.analysis.marketOpportunity && (
                  <div className="bg-indigo-50 p-6 rounded-[1.5rem] border border-indigo-100">
                      <h3 className="text-xs font-black text-indigo-700 uppercase tracking-widest flex items-center gap-2 mb-4">
                          📈 Cơ Hội Thị Trường
                      </h3>
                      <p className="text-sm text-indigo-900 leading-relaxed font-medium">
                          {data.analysis.marketOpportunity}
                      </p>
                  </div>
              )}

              {data.analysis.marketingStrategy && (
                  <div className="bg-orange-50 p-6 rounded-[1.5rem] border border-orange-100">
                      <h3 className="text-xs font-black text-orange-700 uppercase tracking-widest flex items-center gap-2 mb-4">
                          📣 Chiến Lược Tiếp Thị
                      </h3>
                      <p className="text-sm text-orange-900 leading-relaxed font-medium">
                          {data.analysis.marketingStrategy}
                      </p>
                  </div>
              )}

              {/* 3. STRENGTHS & WEAKNESSES */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {/* Strengths */}
                 <div className="space-y-4">
                    <h3 className="text-xs font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Điểm Mạnh Thiết Kế
                    </h3>
                    <ul className="space-y-2">
                      {data.analysis.strengths?.map((s, i) => (
                        <li key={i} className="text-sm text-gray-700 bg-emerald-50/30 px-4 py-3 rounded-xl border border-emerald-100 flex items-start gap-3 font-medium">
                           <span className="text-emerald-500 font-black">✓</span> {s}
                        </li>
                      ))}
                    </ul>
                 </div>
                 
                 {/* Weaknesses */}
                 <div className="space-y-4">
                    <h3 className="text-xs font-black text-rose-600 uppercase tracking-widest flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-rose-500"></div> Điều Cần Tránh
                    </h3>
                    <ul className="space-y-2">
                      {data.analysis.weaknesses?.map((w, i) => (
                        <li key={i} className="text-sm text-gray-700 bg-rose-50/30 px-4 py-3 rounded-xl border border-rose-100 flex items-start gap-3 font-medium">
                           <span className="text-rose-500 font-black">✕</span> {w}
                        </li>
                      ))}
                    </ul>
                 </div>
              </div>

              {/* 4. PROMPT SECTION */}
              <div className="pt-10 border-t border-gray-50">
                 <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">
                       Optimized Prompt (English)
                    </h3>
                    <button 
                      onClick={handleCopyPrompt}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all uppercase tracking-widest ${
                        copied 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-900'
                      }`}
                    >
                      {copied ? <CheckIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
                      {copied ? 'Đã Copy' : 'Copy Prompt'}
                    </button>
                 </div>
                 <div className="bg-gray-900 text-gray-400 p-6 rounded-2xl text-xs font-mono leading-relaxed overflow-x-auto border border-gray-800 shadow-2xl">
                    {data.analysis.optimizedPrompt}
                 </div>
                 <p className="text-[10px] text-gray-400 mt-4 font-medium italic">
                   * Đây là câu lệnh chi tiết được AI tối ưu hóa để tạo ra hình ảnh sản phẩm chất lượng cao nhất.
                 </p>
              </div>

           </div>
        </div>

      </div>
    </div>
  );
};

export default DetailModal;