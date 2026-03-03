import React, { useState } from 'react';
import { MagicIcon } from './Icons';

interface HeaderProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

const Header: React.FC<HeaderProps> = ({ apiKey, onApiKeyChange }) => {
  const isReady = apiKey.trim().length > 10;
  // Show input when no key yet, or user explicitly toggles
  const [showInput, setShowInput] = useState(!isReady);
  const [showKey, setShowKey] = useState(false);

  const handleKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onApiKeyChange(val);
    // Auto-hide when key is long enough
    if (val.trim().length > 10) {
      setTimeout(() => setShowInput(false), 600);
    }
  };

  const toggleInput = () => setShowInput(v => !v);

  return (
    <header className="w-full py-3 px-8 border-b border-gray-100 bg-white sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        {/* Logo & Title */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="p-2.5 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20 text-white">
            <MagicIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-black text-gray-900 tracking-tight uppercase leading-tight">
              Sáng Tạo & Tiếp Thị AI
            </h1>
            <p className="text-[10px] text-gray-400 font-medium">Powered by Gemini</p>
          </div>
        </div>

        {/* API Key area */}
        <div className="flex items-center gap-2 flex-1 max-w-sm">
          {/* Input — show/hide based on state */}
          {showInput && (
            <div className="relative flex-1">
              <input
                id="gemini-api-key-input"
                autoFocus
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={handleKeyChange}
                placeholder="Nhập Gemini API Key..."
                className={`w-full text-xs px-3 py-2 pr-8 rounded-lg border-2 font-mono transition-all outline-none
                  ${isReady
                    ? 'border-green-400 bg-green-50 text-green-800 focus:border-green-500'
                    : 'border-red-300 bg-red-50 text-gray-700 focus:border-red-400 placeholder:text-red-300'
                  }
                `}
              />
              <button
                type="button"
                onClick={() => setShowKey(v => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-[10px]"
                title={showKey ? 'Ẩn key' : 'Hiện key'}
              >
                {showKey ? '🙈' : '👁️'}
              </button>
            </div>
          )}

          {/* Status badge — click to toggle input */}
          <button
            onClick={toggleInput}
            title={showInput ? 'Ẩn ô nhập key' : 'Sửa API Key'}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide whitespace-nowrap transition-all
              ${isReady
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-red-100 text-red-600 hover:bg-red-200'
              }
            `}
          >
            {isReady
              ? (showInput ? '▲ Ẩn' : '✓ Đã kết nối · Sửa')
              : '✗ Chưa có key · Nhập'}
          </button>
        </div>

        {/* Get key link */}
        <div className="hidden lg:block shrink-0">
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-full bg-indigo-50 text-[10px] font-black text-indigo-600 border border-indigo-100 uppercase tracking-widest hover:bg-indigo-100 transition-colors"
          >
            Lấy API Key →
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;