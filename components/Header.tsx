import React from 'react';
import { MagicIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="w-full py-5 px-8 border-b border-gray-100 bg-white sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20 text-white">
            <MagicIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-black text-gray-900 tracking-tight uppercase">
              Sáng tạo sản phẩm và lên ý tưởng marketing
            </h1>
          </div>
        </div>
        <div className="hidden md:block">
           <span className="px-4 py-1.5 rounded-full bg-indigo-50 text-[10px] font-black text-indigo-600 border border-indigo-100 uppercase tracking-widest">
             AI Studio v3.1
           </span>
        </div>
      </div>
    </header>
  );
};

export default Header;