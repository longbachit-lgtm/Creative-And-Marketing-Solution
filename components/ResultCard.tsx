import React, { useState } from 'react';
import { GeneratedImage } from '../types';
import { RefreshIcon, DownloadIcon, AlertIcon, MagicIcon, EyeIcon, BrainCircuitIcon, TrendingUpIcon, CpuIcon, GlobeIcon, PaletteIcon, LightbulbIcon, UsersIcon, LayoutIcon } from './Icons';
import { INNOVATION_STYLES } from '../constants';

interface ResultCardProps {
  data: GeneratedImage;
  onGenerateImage: () => void;
  onRetry: () => void; // This is for Analysis Retry (Phase 1)
  onViewDetails?: () => void;
  index: number;
}

const ResultCard: React.FC<ResultCardProps> = ({ data, onGenerateImage, onRetry, onViewDetails, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const styleInfo = INNOVATION_STYLES.find(s => s.id === data.styleId);
  const StyleIcon = styleInfo?.id === 'new_needs' ? BrainCircuitIcon :
                    styleInfo?.id === 'new_trends' ? TrendingUpIcon :
                    styleInfo?.id === 'new_tech' ? CpuIcon :
                    styleInfo?.id === 'new_culture' ? GlobeIcon :
                    styleInfo?.id === 'new_aesthetics' ? PaletteIcon :
                    styleInfo?.id === 'new_concepts' ? LightbulbIcon :
                    styleInfo?.id === 'new_expertise' ? UsersIcon : LayoutIcon;

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (data.imageUrl) {
      const link = document.createElement('a');
      link.href = data.imageUrl;
      link.download = `new-product-concept-${index + 1}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // 1. Loading State (Initial Analysis Phase)
  if (data.analyzing) {
    return (
      <div className="w-full h-full min-h-[500px] bg-white border border-gray-200 rounded-2xl flex flex-col items-center justify-center p-8 gap-6 animate-pulse shadow-sm">
        <div className="relative">
          <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center relative z-10">
            <MagicIcon className="animate-spin text-indigo-500 w-10 h-10" />
          </div>
          <div className="absolute inset-0 bg-indigo-200 rounded-full animate-ping opacity-20"></div>
        </div>
        <div className="text-center space-y-3">
          <h3 className="font-black text-gray-900 text-xl uppercase tracking-tight">Đang Phân Tích Insight</h3>
          <p className="text-sm text-gray-500 font-medium">AI đang tìm kiếm cơ hội thị trường mới...</p>
          <div className="flex gap-1.5 justify-center mt-4">
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
          </div>
        </div>
      </div>
    );
  }

  // 2. Analysis Error State (Phase 1 Failed - No Concept Data)
  if (data.error && !data.analysis) {
    return (
      <div className="w-full h-full min-h-[500px] bg-red-50 border border-red-200 rounded-2xl flex flex-col items-center justify-center p-8 gap-4 shadow-inner">
        <div className="bg-white p-4 rounded-full shadow-sm">
          <AlertIcon className="w-12 h-12 text-red-500" />
        </div>
        <div className="text-center">
          <p className="text-lg font-black text-red-700 uppercase tracking-tight">Lỗi Phân Tích</p>
          <p className="text-sm text-gray-600 mt-2 max-w-[240px] leading-relaxed">{data.error}</p>
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); onRetry(); }} 
          className="mt-4 px-6 py-3 bg-white border-2 border-red-200 rounded-xl text-sm text-red-600 font-black hover:bg-red-50 hover:border-red-300 transition-all shadow-sm"
        >
          THỬ LẠI INSIGHT
        </button>
      </div>
    );
  }

  // 3. Main Content (Concept Available)
  return (
    <div 
      className="relative w-full h-full bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xl flex flex-col group hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex-1 overflow-hidden relative bg-gray-50 flex flex-col">
        
        {/* VIEW LOGIC: 
            1. Generation Error (Phase 2 Failed)
            2. Image Success
            3. Text Analysis (Before Gen or while Gen) 
        */}

        {data.error ? (
           /* --- GENERATION ERROR VIEW --- */
           <div className="w-full h-full min-h-[400px] flex flex-col items-center justify-center bg-red-50/50 p-8 text-center animate-fadeIn">
               <div className="bg-white p-4 rounded-full shadow-md mb-4">
                   <AlertIcon className="w-10 h-10 text-red-500" />
               </div>
               <h3 className="text-red-700 font-black text-lg uppercase tracking-tight">Tạo Ảnh Thất Bại</h3>
               <p className="text-sm text-gray-600 mt-3 mb-6 max-w-[260px] leading-relaxed font-medium">
                   {data.error}
               </p>
               <button 
                  onClick={(e) => { e.stopPropagation(); onGenerateImage(); }} 
                  className="px-6 py-3 bg-white border-2 border-red-200 rounded-2xl text-sm font-black text-red-600 shadow-md hover:bg-red-50 hover:border-red-300 transition-all flex items-center gap-2"
               >
                  <RefreshIcon className="w-4 h-4" /> THỬ LẠI VẼ ẢNH
               </button>
           </div>

        ) : data.imageUrl ? (
           /* --- IMAGE SUCCESS VIEW --- */
           <div className="relative w-full h-full min-h-[400px]">
             
             {/* Main Image */}
             <img 
               src={data.imageUrl} 
               alt="New Product Concept" 
               className={`w-full h-full object-contain bg-gray-100 transition-all duration-700 ${data.generatingImage ? 'opacity-50 blur-md scale-95' : 'opacity-100 scale-100'}`} 
             />
             
             {/* STYLE BADGE (OVER IMAGE) */}
             {styleInfo && (
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-lg border border-white/20">
                    <div className={`p-1 rounded-full ${styleInfo.colorClass} text-white`}>
                        <StyleIcon className="w-3 h-3" />
                    </div>
                    <span className="text-[10px] font-black text-gray-800 uppercase tracking-wider">{styleInfo.name}</span>
                </div>
             )}

             {/* LOADING OVERLAY (Active when regenerating) */}
             {data.generatingImage && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/60 backdrop-blur-sm">
                   <div className="bg-white p-4 rounded-full shadow-2xl mb-3 animate-bounce">
                      <RefreshIcon className="w-8 h-8 animate-spin text-indigo-600" />
                   </div>
                   <span className="px-4 py-1.5 bg-indigo-600 rounded-full text-xs font-black text-white shadow-xl">
                      ĐANG VẼ LẠI...
                   </span>
                </div>
             )}
             
             {/* Variant Badge */}
             {!data.generatingImage && (
               <div className="absolute top-4 right-4 bg-black/80 backdrop-blur text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.1em] shadow-lg">
                 BIẾN THỂ {index + 1}
               </div>
             )}

             {/* Hover Overlay */}
             {!data.generatingImage && (
               <div className={`absolute inset-0 bg-indigo-900/40 backdrop-blur-[4px] transition-all duration-500 flex flex-col items-center justify-center gap-4 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                  <button 
                    onClick={handleDownload}
                    className="p-5 bg-white text-gray-900 rounded-full hover:bg-indigo-50 hover:text-indigo-600 shadow-2xl transform hover:scale-110 transition-all duration-300"
                    title="Tải Xuống"
                  >
                    <DownloadIcon className="w-8 h-8" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); onViewDetails && onViewDetails(); }}
                    className="px-6 py-3 bg-white text-indigo-900 text-xs font-black rounded-full hover:bg-indigo-50 transition-all shadow-2xl flex items-center gap-2 uppercase tracking-wider"
                  >
                    <EyeIcon className="w-4 h-4" /> Xem Chiến Lược
                  </button>
                  {data.analysis?.optimizedPrompt && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigator.clipboard.writeText(data.analysis!.optimizedPrompt);
                        const btn = e.currentTarget;
                        const originalText = btn.innerHTML;
                        btn.innerHTML = '<span class="text-emerald-600">✓ ĐÃ COPY PROMPT</span>';
                        btn.classList.add('bg-emerald-50');
                        setTimeout(() => {
                          btn.innerHTML = originalText;
                          btn.classList.remove('bg-emerald-50');
                        }, 2000);
                      }}
                      className="px-6 py-3 bg-white/90 text-gray-600 text-xs font-black rounded-full hover:bg-white transition-all shadow-2xl flex items-center gap-2 uppercase tracking-wider"
                    >
                      <MagicIcon className="w-4 h-4" /> Copy Prompt
                    </button>
                  )}
               </div>
             )}
           </div>

        ) : (
          /* --- ANALYSIS VIEW (Before Gen or Initial State) --- */
          <div className="p-8 space-y-8 overflow-y-auto custom-scrollbar h-full relative bg-white">
             
             {/* Details Button */}
             <div className="absolute top-6 right-6 z-10">
                <button 
                  onClick={(e) => { e.stopPropagation(); onViewDetails && onViewDetails(); }}
                  className="p-2.5 bg-gray-50 border border-gray-100 rounded-full hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-100 shadow-sm transition-all"
                  title="Mở rộng chi tiết"
                >
                   <EyeIcon className="w-5 h-5" />
                </button>
             </div>

             {/* Concept Header */}
             <div className="text-left space-y-4">
                <div className="flex items-center gap-2">
                    {styleInfo && (
                        <div className={`flex items-center gap-2 ${styleInfo.colorClass.replace('bg-', 'text-')} bg-opacity-10 px-3 py-1 rounded-full`}>
                            <StyleIcon className="w-3 h-3" />
                            <span className="text-[10px] font-black uppercase tracking-widest">{styleInfo.name}</span>
                        </div>
                    )}
                    <span className="px-3 py-1 bg-gray-100 text-gray-500 text-[10px] font-black rounded-full uppercase tracking-widest">
                        Concept {index + 1}
                    </span>
                </div>

                <h2 className="text-2xl font-black text-gray-900 leading-[1.1] tracking-tight">
                  {data.analysis?.conceptName || "Sản Phẩm Mới"}
                </h2>
                
                <div className="relative">
                    <div className="absolute -left-4 top-0 bottom-0 w-1 bg-indigo-600 rounded-full"></div>
                    <p className="text-sm text-gray-500 font-medium italic leading-relaxed">"{data.analysis?.keyMessage}"</p>
                </div>
             </div>

             {/* Reasoning Section (Focus on Understanding) */}
             <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <BrainCircuitIcon className="w-3 h-3" /> Tại sao có ý tưởng này?
                </h4>
                <p className="text-xs text-gray-700 leading-relaxed font-medium">
                    {data.analysis?.reasoning}
                </p>
             </div>

             {/* Marketing Data Grid */}
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                   <h5 className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Đối Tượng</h5>
                   <p className="text-xs font-bold text-gray-800">{data.analysis?.targetAudience}</p>
                </div>
                <div className="space-y-1">
                   <h5 className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Dịp Sử Dụng</h5>
                   <p className="text-xs font-bold text-gray-800">{data.analysis?.occasion}</p>
                </div>
             </div>
             
             {/* Strengths List */}
             <div className="space-y-3">
                <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Điểm Nhấn Thiết Kế
                </h4>
                <div className="flex flex-wrap gap-2">
                    {data.analysis?.strengths?.slice(0, 4).map((s, i) => (
                        <span key={i} className="text-[10px] font-bold text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200">
                            {s}
                        </span>
                    ))}
                </div>
             </div>

             {/* Quick Copy Prompt Button */}
             {data.analysis?.optimizedPrompt && (
                <button 
                onClick={(e) => {
                    e.stopPropagation();
                    navigator.clipboard.writeText(data.analysis!.optimizedPrompt);
                    const btn = e.currentTarget;
                    const originalText = btn.innerHTML;
                    btn.innerHTML = '<span class="text-emerald-600">✓ ĐÃ COPY PROMPT THÀNH CÔNG</span>';
                    btn.classList.add('bg-emerald-50', 'border-emerald-200');
                    setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('bg-emerald-50', 'border-emerald-200');
                    }, 2000);
                }}
                className="w-full py-3 px-4 bg-gray-50 border border-gray-200 rounded-2xl text-[10px] font-black text-gray-500 hover:bg-white hover:text-indigo-600 hover:border-indigo-200 transition-all flex items-center justify-center gap-2 uppercase tracking-widest shadow-sm"
                >
                <MagicIcon className="w-3.5 h-3.5" /> Copy Prompt Tạo Ảnh
                </button>
            )}
          </div>
        )}
      </div>

      {/* --- ACTION FOOTER --- */}
      <div className="p-6 bg-white border-t border-gray-50 z-10 flex-none">
         
         {data.error ? (
             <button
               onClick={(e) => { e.stopPropagation(); onGenerateImage(); }}
               className="w-full py-4 bg-red-50 border-2 border-red-100 rounded-2xl text-xs font-black text-red-600 hover:bg-red-100 transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
             >
               <RefreshIcon className="w-4 h-4" /> THỬ LẠI VẼ ẢNH
             </button>
         ) : !data.imageUrl ? (
            // Initial Generation Button
            <button
              onClick={(e) => { e.stopPropagation(); onGenerateImage(); }}
              disabled={data.generatingImage}
              className={`w-full py-4 rounded-2xl text-xs font-black uppercase tracking-[0.15em] flex items-center justify-center gap-3 transition-all shadow-xl
                ${data.generatingImage 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-1 active:scale-95'
                }
              `}
            >
              {data.generatingImage ? (
                <>
                  <RefreshIcon className="animate-spin w-4 h-4" /> ĐANG TẠO CONCEPT...
                </>
              ) : (
                <>
                  <MagicIcon className="w-4 h-4" /> VẼ ẢNH CONCEPT NÀY
                </>
              )}
            </button>
         ) : (
            // Regenerate Button
            <button
             onClick={(e) => { e.stopPropagation(); onGenerateImage(); }}
             disabled={data.generatingImage}
             className={`w-full py-4 border-2 rounded-2xl text-xs font-black transition-all flex items-center justify-center gap-2 uppercase tracking-widest
                ${data.generatingImage 
                    ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-white border-gray-200 text-gray-600 hover:border-indigo-600 hover:text-indigo-600 shadow-sm'
                }
             `}
            >
              {data.generatingImage ? (
                 <>
                   <RefreshIcon className="w-4 h-4 animate-spin" /> ĐANG TẠO LẠI...
                 </>
              ) : (
                 <>
                   <RefreshIcon className="w-4 h-4" /> TẠO BIẾN THỂ KHÁC
                 </>
              )}
            </button>
         )}
      </div>
    </div>
  );
};

export default ResultCard;
