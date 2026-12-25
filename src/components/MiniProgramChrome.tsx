import { useState } from 'react';
import { RotateCcw, ShieldCheck, Info, X, Wifi } from 'lucide-react';

/**
 * Brand circular emblem matching the blue 「标」 icon in Screenshot 1.
 */
export function BiaoLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="新点标证通"
      className="shrink-0"
    >
      <circle cx="20" cy="20" r="20" fill="#2B6EF2" />
      <circle cx="20" cy="20" r="14.5" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.92" />
      {/* Subtle stylized mark evoking 标 */}
      <path
        d="M14.5 14V26.5M12 17.5H17M14.5 18L11.5 23.5M14.5 18.5L17 21.5"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 15H27M18.8 19.5H27.8M23.3 19.5V26.2L21.5 24.8M20.2 22.3L18.6 25M26.2 22.3L28 25"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="11.2" r="1.4" fill="#FFD166" />
    </svg>
  );
}

/**
 * Soft overlapping light-blue geometric circles in the top-left corner,
 * directly matching both reference screenshots without any watermark text.
 */
export function TopLeftBackdropCircles() {
  return (
    <div
      className="pointer-events-none absolute top-0 left-0 w-72 h-56 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div
        className="absolute -top-24 -left-16 w-72 h-72 rounded-full"
        style={{ backgroundColor: '#EDF3FC' }}
      />
      <div
        className="absolute -top-4 left-6 w-40 h-40 rounded-full"
        style={{ backgroundColor: '#E1ECFB', opacity: 0.78 }}
      />
    </div>
  );
}

interface MiniProgramCapsuleProps {
  onRestart: () => void;
  onOpenPrivacy: () => void;
}

/**
 * WeChat Mini Program style top-right capsule (··· | ◎)
 * with interactive menu sheet.
 */
export function MiniProgramCapsule({ onRestart, onOpenPrivacy }: MiniProgramCapsuleProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="inline-flex items-center h-8 rounded-full border border-[#e5e6eb] bg-white/85 backdrop-blur-sm shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="小程序菜单"
          className="flex items-center justify-center w-11 h-full rounded-l-full text-[#1f2329] hover:bg-black/[0.04] active:bg-black/[0.07] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-[3px]">
            <span className="w-[3.5px] h-[3.5px] rounded-full bg-[#1f2329]" />
            <span className="w-[5px] h-[5px] rounded-full bg-[#1f2329]" />
            <span className="w-[3.5px] h-[3.5px] rounded-full bg-[#1f2329]" />
          </span>
        </button>
        <span className="w-[1px] h-4 bg-[#e5e6eb]" aria-hidden="true" />
        <button
          type="button"
          onClick={onRestart}
          aria-label="重置并返回首页"
          className="flex items-center justify-center w-11 h-full rounded-r-full text-[#1f2329] hover:bg-black/[0.04] active:bg-black/[0.07] transition-colors cursor-pointer"
        >
          <span className="flex items-center justify-center w-4 h-4 rounded-full border-[1.8px] border-[#1f2329]">
            <span className="w-[5.5px] h-[5.5px] rounded-full bg-[#1f2329]" />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div
          className="absolute inset-0 z-50 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="小程序菜单"
        >
          <button
            type="button"
            aria-label="关闭菜单"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/40 animate-fade-in cursor-pointer"
          />
          <div className="relative bg-[#f7f8fa] rounded-t-2xl overflow-hidden animate-sheet-up pb-safe">
            <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-[#eceef2]">
              <div className="flex items-center gap-2.5">
                <BiaoLogo size={24} />
                <span className="text-[15px] font-semibold text-[#1f2329]">新点标证通</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="关闭"
                className="w-8 h-8 flex items-center justify-center rounded-full text-[#646a73] hover:bg-black/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 px-5 py-5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onRestart();
                }}
                className="flex flex-col items-center gap-2 py-2 rounded-xl hover:bg-black/[0.04] transition-colors cursor-pointer"
              >
                <span className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.05)] text-[#1f2329]">
                  <RotateCcw className="w-5 h-5" />
                </span>
                <span className="text-xs text-[#4e5969] whitespace-nowrap">重新进入</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenPrivacy();
                }}
                className="flex flex-col items-center gap-2 py-2 rounded-xl hover:bg-black/[0.04] transition-colors cursor-pointer"
              >
                <span className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.05)] text-[#1f2329]">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <span className="text-xs text-[#4e5969] whitespace-nowrap">隐私政策</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                }}
                className="flex flex-col items-center gap-2 py-2 rounded-xl hover:bg-black/[0.04] transition-colors cursor-pointer"
              >
                <span className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.05)] text-[#1f2329]">
                  <Info className="w-5 h-5" />
                </span>
                <span className="text-xs text-[#4e5969] whitespace-nowrap">关于服务</span>
              </button>
            </div>

            <div className="bg-white border-t border-[#eceef2]">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-full h-12 text-[15px] text-[#1f2329] font-medium hover:bg-[#f7f8fa] transition-colors cursor-pointer"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/**
 * Clean mobile status bar shown only inside the desktop phone preview frame.
 */
export function PreviewStatusBar({
  variant = 'dark',
}: {
  variant?: 'dark' | 'light';
}) {
  const isLight = variant === 'light';
  const fg = isLight ? 'text-white' : 'text-[#1f2329]';
  const bar = isLight ? 'bg-white' : 'bg-[#1f2329]';
  const border = isLight ? 'border-white/55' : 'border-[#1f2329]/45';
  const tip = isLight ? 'bg-white/55' : 'bg-[#1f2329]/45';

  return (
    <div
      className={`${
        isLight ? 'absolute top-0 left-0 right-0 z-20' : 'relative z-10'
      } hidden lg:flex items-center justify-between px-6 pt-3 pb-1 text-[13px] font-semibold ${fg} select-none tabular-nums pointer-events-none`}
      aria-hidden="true"
    >
      <span>{isLight ? '05:09' : '18:11'}</span>
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[1.5px] h-2.5">
          <span className={`w-[2.5px] h-1 ${bar} rounded-[0.5px]`} />
          <span className={`w-[2.5px] h-1.5 ${bar} rounded-[0.5px]`} />
          <span className={`w-[2.5px] h-2 ${bar} rounded-[0.5px]`} />
          <span className={`w-[2.5px] h-2.5 ${bar} rounded-[0.5px]`} />
        </div>
        <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
        <div className="flex items-center gap-[1px]">
          <div className={`w-[22px] h-[11px] rounded-[3px] border ${border} p-[1.5px] flex items-center`}>
            <div className={`w-[13px] h-full rounded-[1.5px] ${bar}`} />
          </div>
          <div className={`w-[1.5px] h-[4px] rounded-r-full ${tip}`} />
        </div>
      </div>
    </div>
  );
}
