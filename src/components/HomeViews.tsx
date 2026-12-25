import { useState } from 'react';
import {
  Check,
  ChevronRight,
  FileSignature,
  KeyRound,
  QrCode,
  ArrowRight,
  X,
} from 'lucide-react';
import { BiaoLogo } from './MiniProgramChrome';

/* -------------------------------------------------------------------------- */
/* Info Confirmation View (Replaces LoggedInHomeView per user screenshot)     */
/* -------------------------------------------------------------------------- */

const ID_TYPE_OPTIONS = [
  '中国大陆居民身份证（默认）',
  '港澳居民来往内地通行证',
  '台湾居民来往内地通行证',
  '护照',
];

interface InfoConfirmViewProps {
  onNext: (info: { name: string; idType: string; idNumber: string }) => void;
}

export function InfoConfirmView({ onNext }: InfoConfirmViewProps) {
  const [name, setName] = useState('马玉婷');
  const [idType, setIdType] = useState(ID_TYPE_OPTIONS[0]);
  const [idNumber, setIdNumber] = useState('63212219960528002X');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isMainlandId = idType.startsWith('中国大陆居民身份证');

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const trimmedId = idNumber.trim().toUpperCase();

    if (!trimmedName) {
      setError('请输入真实姓名');
      return;
    }
    if (!trimmedId) {
      setError(`请输入${isMainlandId ? '身份证号' : '证件号码'}`);
      return;
    }
    if (isMainlandId && !/^\d{17}[\dX]$/.test(trimmedId)) {
      setError('请输入正确的18位身份证号');
      return;
    }

    setError(null);
    onNext({ name: trimmedName, idType, idNumber: trimmedId });
  };

  return (
    <div className="relative flex-1 flex flex-col bg-[#f5f6f8] animate-view-enter">
      {/* Form rows card */}
      <div className="bg-white border-b border-[#eff0f3]">
        {/* Row 1: 姓名 * */}
        <div className="flex items-center justify-between gap-4 px-5 min-h-[62px] border-b border-[#f0f1f4]">
          <label
            htmlFor="confirm-name"
            className="text-[16px] text-[#1f2329] shrink-0 flex items-center gap-1 select-none"
          >
            <span>姓名</span>
            <span className="text-[#f53f3f] text-[15px] leading-none">*</span>
          </label>
          <input
            id="confirm-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError(null);
            }}
            placeholder="请输入姓名"
            className="flex-1 min-w-0 text-right text-[16px] text-[#1f2329] placeholder:text-[#a8b0bb] bg-transparent outline-none"
          />
        </div>

        {/* Row 2: 证件类型 * */}
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="w-full flex items-center justify-between gap-3 px-5 min-h-[62px] border-b border-[#f0f1f4] text-left hover:bg-[#fafbfc] active:bg-[#f4f5f7] transition-colors cursor-pointer"
        >
          <span className="text-[16px] text-[#1f2329] shrink-0 flex items-center gap-1 select-none">
            <span>证件类型</span>
            <span className="text-[#f53f3f] text-[15px] leading-none">*</span>
          </span>
          <span className="flex items-center gap-1.5 min-w-0">
            <span className="text-[15.5px] text-[#1f2329] truncate">{idType}</span>
            <ChevronRight className="w-4 h-4 text-[#4e5969] shrink-0" />
          </span>
        </button>

        {/* Row 3: 身份证号 * */}
        <div className="flex items-center justify-between gap-4 px-5 min-h-[62px]">
          <label
            htmlFor="confirm-id"
            className="text-[16px] text-[#1f2329] shrink-0 flex items-center gap-1 select-none"
          >
            <span>{isMainlandId ? '身份证号' : '证件号码'}</span>
            <span className="text-[#f53f3f] text-[15px] leading-none">*</span>
          </label>
          <input
            id="confirm-id"
            type="text"
            value={idNumber}
            onChange={(e) => {
              setIdNumber(e.target.value.toUpperCase().slice(0, 18));
              if (error) setError(null);
            }}
            placeholder={`请输入${isMainlandId ? '身份证号' : '证件号码'}`}
            className="flex-1 min-w-0 text-right text-[16px] text-[#1f2329] placeholder:text-[#a8b0bb] bg-transparent outline-none tabular-nums tracking-[0.01em]"
          />
        </div>
      </div>

      {error && (
        <p className="px-5 pt-3 text-[13px] text-[#f53f3f] animate-view-enter">
          {error}
        </p>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom full-width vibrant blue pill CTA */}
      <div className="bg-white/95 backdrop-blur-sm border-t border-[#eef0f3] px-5 pt-3.5 pb-safe">
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full h-[48px] rounded-full bg-[#0a59f7] hover:bg-[#084cd6] active:scale-[0.99] text-white text-[16.5px] font-medium tracking-[0.04em] transition-all cursor-pointer"
        >
          下一步
        </button>
      </div>

      {/* ID Type Picker Bottom Sheet */}
      {pickerOpen && (
        <div
          className="absolute inset-0 z-40 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="选择证件类型"
        >
          <button
            type="button"
            aria-label="关闭证件类型选择"
            onClick={() => setPickerOpen(false)}
            className="absolute inset-0 bg-black/40 animate-fade-in cursor-pointer"
          />
          <div className="relative bg-white rounded-t-[18px] pb-safe animate-sheet-up overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#eff0f3]">
              <span className="text-[16px] font-semibold text-[#1f2329]">
                选择证件类型
              </span>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                aria-label="关闭"
                className="w-8 h-8 flex items-center justify-center rounded-full text-[#646a73] hover:bg-black/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-[#f2f3f5]">
              {ID_TYPE_OPTIONS.map((option) => {
                const selected = option === idType;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setIdType(option);
                      setError(null);
                      setPickerOpen(false);
                    }}
                    className={`w-full px-5 py-4 flex items-center justify-between text-[15px] transition-colors hover:bg-[#f7f8fa] cursor-pointer ${
                      selected
                        ? 'text-[#0a59f7] font-medium'
                        : 'text-[#1f2329]'
                    }`}
                  >
                    <span>{option}</span>
                    {selected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Guest Mode Preview (When user taps 暂不登录)                                */
/* -------------------------------------------------------------------------- */

const GUEST_SERVICES = [
  {
    id: 'ca',
    title: '数字证书',
    desc: '查看、延期与线上申领',
    icon: KeyRound,
  },
  {
    id: 'scan',
    title: '扫码签章',
    desc: '标书扫码加密与电子签章',
    icon: QrCode,
  },
  {
    id: 'sign',
    title: '电子证照',
    desc: '主体资质与授权凭证管理',
    icon: FileSignature,
  },
];

interface GuestHomeViewProps {
  onGoLogin: () => void;
  onServiceNotice: (serviceName: string) => void;
}

export function GuestHomeView({ onGoLogin, onServiceNotice }: GuestHomeViewProps) {
  return (
    <div className="relative flex-1 flex flex-col px-6 pt-3 pb-6 animate-view-enter">
      <div className="flex items-center justify-between gap-3 mb-7">
        <div className="flex items-center gap-3 min-w-0">
          <BiaoLogo size={42} />
          <div className="min-w-0">
            <h1 className="text-[19px] font-bold text-[#1f2329]">
              游客浏览模式
            </h1>
            <p className="text-[12.5px] text-[#86909c] mt-0.5">
              登录后可解锁完整证照与签章服务
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-[#f7f8fa] border border-[#eceef2] px-4 py-4 mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-[#1f2329]">暂未登录账号</p>
          <p className="mt-1 text-[12.5px] text-[#646a73]">
            部分核心功能需验证身份后使用
          </p>
        </div>
        <button
          type="button"
          onClick={onGoLogin}
          className="shrink-0 h-9 px-4 rounded-full bg-[#3478e5] hover:bg-[#2868d1] text-white text-[13.5px] font-medium flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
        >
          去登录
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mb-6">
        <h2 className="text-[13px] font-medium text-[#86909c] mb-2 px-1">
          服务预览
        </h2>
        <div className="divide-y divide-[#eff0f2] border-t border-b border-[#eff0f2]">
          {GUEST_SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => onServiceNotice(`登录后可使用「${svc.title}」`)}
                className="w-full py-3.5 px-1 flex items-center gap-3.5 text-left hover:bg-[#f8f9fb] transition-colors cursor-pointer"
              >
                <span className="w-9 h-9 rounded-xl bg-[#f5f6f8] text-[#86909c] flex items-center justify-center shrink-0">
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] font-medium text-[#1f2329]">
                    {svc.title}
                  </div>
                  <div className="text-[12.5px] text-[#86909c] truncate">
                    {svc.desc}
                  </div>
                </div>
                <span className="text-[12px] text-[#9aa0a6] shrink-0">需登录</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1" />

      <button
        type="button"
        onClick={onGoLogin}
        className="w-full h-[46px] rounded-full bg-[#3478e5] hover:bg-[#2868d1] active:scale-[0.99] text-white text-[15.5px] font-medium transition-all cursor-pointer"
      >
        立即登录
      </button>
    </div>
  );
}
