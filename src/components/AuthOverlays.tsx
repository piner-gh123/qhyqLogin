import { useEffect, useState } from 'react';
import { ChevronLeft, Info, Loader2, X, Check } from 'lucide-react';
import {
  COUNTRY_CODES,
  DEFAULT_DEMO_CODE,
  SavedPhone,
  maskPhoneNumber,
  validatePhoneNumber,
} from '../types/auth';
import { BiaoLogo } from './MiniProgramChrome';

/* -------------------------------------------------------------------------- */
/* 1. One-Click Login Authorization Bottom Sheet (Exact match to Screenshot 1) */
/* -------------------------------------------------------------------------- */

interface OneClickAuthSheetProps {
  open: boolean;
  savedPhones: SavedPhone[];
  onClose: () => void;
  onDeny: () => void;
  onSelectPhone: (phone: SavedPhone) => void;
  onUseOtherPhone: () => void;
}

export function OneClickAuthSheet({
  open,
  savedPhones,
  onClose,
  onDeny,
  onSelectPhone,
  onUseOtherPhone,
}: OneClickAuthSheetProps) {
  const [showInfo, setShowInfo] = useState(false);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setShowInfo(false);
      setVerifyingId(null);
    }
  }, [open]);

  if (!open) return null;

  const handleChoose = (phone: SavedPhone) => {
    if (verifyingId) return;
    setVerifyingId(phone.id);
    window.setTimeout(() => {
      onSelectPhone(phone);
      setVerifyingId(null);
    }, 520);
  };

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="新点标证通手机号授权"
    >
      <button
        type="button"
        aria-label="关闭授权弹窗"
        onClick={onClose}
        className="absolute inset-0 bg-black/45 animate-fade-in cursor-pointer"
      />

      <div className="relative bg-[#f7f7f7] rounded-t-[18px] px-6 pt-6 pb-safe animate-sheet-up">
        {/* Top app identity row */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <BiaoLogo size={30} />
            <span className="text-[16px] font-semibold text-[#191919] tracking-[0.01em]">
              新点标证通
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowInfo((v) => !v)}
            aria-label="了解授权详情"
            className="w-8 h-8 flex items-center justify-center rounded-full text-[#b2b2b2] hover:text-[#646a73] hover:bg-black/[0.04] transition-colors cursor-pointer"
          >
            <Info className="w-5 h-5 stroke-[1.6]" />
          </button>
        </div>

        {/* Inline authorization explanation when (i) tapped */}
        {showInfo && (
          <div className="mb-4 rounded-xl bg-white px-4 py-3 text-[13px] leading-relaxed text-[#57606a] border border-[#e5e7eb] animate-view-enter">
            为保障你的账号安全并完成快捷登录，「新点标证通」需获取并验证你绑定的手机号码，仅用于本次身份核验。
          </div>
        )}

        {/* Headline & subtext */}
        <div className="mb-7">
          <h2 className="text-[20px] font-semibold text-[#191919] leading-[1.35]">
            申请获取并验证你的手机号
          </h2>
          <p className="mt-1.5 text-[15px] text-[#7f7f7f]">
            进行登录操作
          </p>
        </div>

        {/* Selectable authorized phone number card(s) */}
        <div className="space-y-3">
          {savedPhones.map((item) => {
            const isVerifying = verifyingId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={verifyingId !== null}
                onClick={() => handleChoose(item)}
                className="w-full min-h-[72px] rounded-[12px] bg-white px-5 py-3.5 flex flex-col items-center justify-center text-center transition-colors hover:bg-[#fcfcfc] active:bg-[#efefef] disabled:opacity-80 cursor-pointer"
              >
                {isVerifying ? (
                  <span className="flex items-center gap-2 text-[15px] text-[#191919] font-medium">
                    <Loader2 className="w-4 h-4 animate-spin text-[#07c160]" />
                    正在验证手机号…
                  </span>
                ) : (
                  <>
                    <span className="text-[19px] font-medium text-[#191919] tracking-[0.02em] tabular-nums">
                      {item.masked}
                    </span>
                    {(item.isLastUsed || item.label) && (
                      <span className="mt-1 text-[13px] text-[#07c160]">
                        {item.label ?? '上次提供'}
                      </span>
                    )}
                  </>
                )}
              </button>
            );
          })}

          {/* Deny action button */}
          <button
            type="button"
            disabled={verifyingId !== null}
            onClick={onDeny}
            className="w-full min-h-[60px] rounded-[12px] bg-white px-5 py-3.5 flex items-center justify-center text-[17px] font-medium text-[#191919] transition-colors hover:bg-[#fcfcfc] active:bg-[#efefef] disabled:opacity-70 cursor-pointer"
          >
            不允许
          </button>
        </div>

        {/* Bottom link */}
        <div className="mt-7 mb-3 flex justify-center">
          <button
            type="button"
            disabled={verifyingId !== null}
            onClick={onUseOtherPhone}
            className="px-4 py-2 text-[15px] font-medium text-[#576b95] hover:opacity-80 active:opacity-60 transition-opacity cursor-pointer"
          >
            使用其它号码
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Add / Use Other Phone Number Sheet                                      */
/* -------------------------------------------------------------------------- */

interface OtherPhoneSheetProps {
  open: boolean;
  onBack: () => void;
  onVerified: (phone: SavedPhone) => void;
}

export function OtherPhoneSheet({ open, onBack, onVerified }: OtherPhoneSheetProps) {
  const [countryCode, setCountryCode] = useState('+86');
  const [phoneInput, setPhoneInput] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) {
      setPhoneInput('');
      setCode('');
      setCodeSent(false);
      setCountdown(0);
      setError(null);
      setSubmitting(false);
    }
  }, [open]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown]);

  if (!open) return null;

  const handleSendCode = () => {
    const err = validatePhoneNumber(phoneInput, countryCode);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setCodeSent(true);
    setCountdown(60);
  };

  const handleConfirm = () => {
    const err = validatePhoneNumber(phoneInput, countryCode);
    if (err) {
      setError(err);
      return;
    }
    if (!codeSent) {
      setError('请先获取短信验证码');
      return;
    }
    if (code.trim() !== DEFAULT_DEMO_CODE) {
      setError(`验证码错误（演示验证码：${DEFAULT_DEMO_CODE}）`);
      return;
    }
    setError(null);
    setSubmitting(true);
    const digits = phoneInput.replace(/\D/g, '');
    const newSaved: SavedPhone = {
      id: `phone-${Date.now()}`,
      countryCode,
      rawPhone: digits,
      masked: maskPhoneNumber(digits),
      isLastUsed: true,
      label: '上次提供',
    };
    window.setTimeout(() => {
      setSubmitting(false);
      onVerified(newSaved);
    }, 450);
  };

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="使用其它手机号"
    >
      <button
        type="button"
        aria-label="返回"
        onClick={onBack}
        className="absolute inset-0 bg-black/45 animate-fade-in cursor-pointer"
      />
      <div className="relative bg-white rounded-t-[20px] px-6 pt-5 pb-safe animate-sheet-up">
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={onBack}
            aria-label="返回授权页"
            className="w-9 h-9 -ml-2 flex items-center justify-center rounded-full text-[#1f2329] hover:bg-black/5 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-[16px] font-semibold text-[#1f2329]">使用其它号码</span>
          <span className="w-9" aria-hidden="true" />
        </div>

        <p className="text-[13px] text-[#646a73] mb-5">
          添加并验证新的手机号后，可立即用于登录「新点标证通」。
        </p>

        <div className="space-y-4">
          <div className="flex items-center border-b border-[#e5e6eb] pb-2.5 focus-within:border-[#3478e5] transition-colors">
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              aria-label="国家或地区区号"
              className="bg-transparent text-[15px] font-medium text-[#1f2329] pr-2 mr-3 border-r border-[#e5e6eb] outline-none cursor-pointer tabular-nums"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>
            <input
              type="tel"
              inputMode="numeric"
              value={phoneInput}
              onChange={(e) => {
                setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 11));
                if (error) setError(null);
              }}
              placeholder="请输入新的手机号"
              className="flex-1 text-[16px] text-[#1f2329] placeholder:text-[#a8b0bb] bg-transparent outline-none tabular-nums"
            />
          </div>

          <div className="flex items-center border-b border-[#e5e6eb] pb-2.5 focus-within:border-[#3478e5] transition-colors">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                if (error) setError(null);
              }}
              placeholder="请输入6位验证码"
              className="flex-1 text-[16px] text-[#1f2329] placeholder:text-[#a8b0bb] bg-transparent outline-none tabular-nums"
            />
            <button
              type="button"
              disabled={countdown > 0}
              onClick={handleSendCode}
              className="shrink-0 pl-3 text-[14px] font-medium text-[#3478e5] disabled:text-[#9aa0a6] hover:opacity-80 cursor-pointer whitespace-nowrap"
            >
              {countdown > 0 ? `${countdown}s 后重发` : '获取验证码'}
            </button>
          </div>

          {codeSent && (
            <div className="flex items-center justify-between text-[12px] text-[#646a73]">
              <span>演示验证码：{DEFAULT_DEMO_CODE}</span>
              <button
                type="button"
                onClick={() => {
                  setCode(DEFAULT_DEMO_CODE);
                  setError(null);
                }}
                className="text-[#3478e5] font-medium hover:underline cursor-pointer"
              >
                一键填入
              </button>
            </div>
          )}

          {error && (
            <p className="text-[13px] text-[#d93025]">{error}</p>
          )}
        </div>

        <button
          type="button"
          disabled={submitting}
          onClick={handleConfirm}
          className="mt-7 mb-2 w-full h-[46px] rounded-full bg-[#07c160] hover:bg-[#06ad56] active:scale-[0.99] text-white text-[16px] font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-70 cursor-pointer"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {submitting ? '验证中…' : '验证并登录'}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Privacy Policy Bottom Sheet                                             */
/* -------------------------------------------------------------------------- */

interface PrivacyPolicySheetProps {
  open: boolean;
  onClose: () => void;
  onAgree: () => void;
}

export function PrivacyPolicySheet({ open, onClose, onAgree }: PrivacyPolicySheetProps) {
  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="标证通隐私政策"
    >
      <button
        type="button"
        aria-label="关闭隐私政策"
        onClick={onClose}
        className="absolute inset-0 bg-black/45 animate-fade-in cursor-pointer"
      />
      <div className="relative bg-white rounded-t-[20px] max-h-[82%] flex flex-col animate-sheet-up">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#eceef2] shrink-0">
          <h2 className="text-[17px] font-semibold text-[#1f2329]">标证通隐私政策</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="w-8 h-8 flex items-center justify-center rounded-full text-[#646a73] hover:bg-black/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto thin-scroll space-y-4 text-[14px] leading-[1.65] text-[#4e5969]">
          <p className="text-[#1f2329] font-medium">更新日期：2026年12月</p>
          <p>
            欢迎使用新点标证通。我们深知个人信息对你的重要性，并承诺按照合法、正当、必要的原则保护你的隐私安全。
          </p>

          <div>
            <h3 className="text-[14px] font-semibold text-[#1f2329] mb-1">1. 我们收集的信息</h3>
            <p>
              在你使用手机号验证码登录或微信一键登录时，经你明确同意后，我们会获取你的手机号码，用于账号注册、登录核验与安全风控。
            </p>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-[#1f2329] mb-1">2. 信息的使用范围</h3>
            <p>
              所收集的手机号仅用于向你提供数字证书办理、电子签章校验、招投标消息提醒等核心服务，不会向任何无关第三方出售或披露。
            </p>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-[#1f2329] mb-1">3. 安全保护措施</h3>
            <p>
              我们采用传输加密（TLS）、脱敏展示及严格权限管控措施，降低个人信息泄露或被非法访问的风险。
            </p>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-[#1f2329] mb-1">4. 你的权利</h3>
            <p>
              你可以随时在个人中心查看、变更绑定手机号，或撤回相关授权与申请注销账号。
            </p>
          </div>
        </div>

        <div className="px-6 pt-3 pb-safe border-t border-[#eceef2] flex items-center gap-3 shrink-0 bg-white">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-[44px] rounded-full border border-[#dce0e5] text-[15px] font-medium text-[#4e5969] hover:bg-[#f7f8fa] transition-colors cursor-pointer"
          >
            暂不同意
          </button>
          <button
            type="button"
            onClick={onAgree}
            className="flex-1 h-[44px] rounded-full bg-[#3478e5] hover:bg-[#2868d1] text-[15px] font-medium text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Check className="w-4 h-4" />
            同意并继续
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Unchecked Privacy Consent Dialog                                        */
/* -------------------------------------------------------------------------- */

interface ConsentDialogProps {
  open: boolean;
  onCancel: () => void;
  onAgree: () => void;
  onViewPrivacy: () => void;
}

export function ConsentDialog({
  open,
  onCancel,
  onAgree,
  onViewPrivacy,
}: ConsentDialogProps) {
  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center px-8"
      role="dialog"
      aria-modal="true"
      aria-label="隐私协议提醒"
    >
      <div
        className="absolute inset-0 bg-black/45 animate-fade-in"
        onClick={onCancel}
      />
      <div className="relative w-full max-w-[306px] bg-white rounded-[16px] overflow-hidden animate-dialog-pop shadow-[0_16px_40px_rgba(0,0,0,0.16)]">
        <div className="px-6 pt-6 pb-6 text-center">
          <h3 className="text-[18px] font-semibold text-[#1f2329] tracking-[0.01em]">
            隐私协议提醒
          </h3>
          <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#4e5969]">
            登录云签章前，请先阅读并同意
            <br />
            <button
              type="button"
              onClick={onViewPrivacy}
              className="text-[#2f6fe4] font-medium hover:underline cursor-pointer"
            >
              《隐私政策》
            </button>
            ，我们仅在您授权后获取登录所需手机号信息。
          </p>
        </div>
        <div className="grid grid-cols-2 border-t border-[#e8eaee] divide-x divide-[#e8eaee]">
          <button
            type="button"
            onClick={onCancel}
            className="h-[50px] text-[16px] text-[#4e5969] font-normal hover:bg-[#f7f8fa] active:bg-[#eff1f4] transition-colors cursor-pointer"
          >
            不同意
          </button>
          <button
            type="button"
            onClick={onAgree}
            className="h-[50px] text-[16px] text-[#2f6fe4] font-semibold hover:bg-[#f2f7ff] active:bg-[#e8f0fe] transition-colors cursor-pointer"
          >
            同意并继续
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Forgot Password Reset Sheet                                             */
/* -------------------------------------------------------------------------- */

interface ForgotPasswordSheetProps {
  open: boolean;
  onClose: () => void;
  onResetComplete: (phone: string) => void;
}

export function ForgotPasswordSheet({
  open,
  onClose,
  onResetComplete,
}: ForgotPasswordSheetProps) {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setPhone('');
      setCode('');
      setNewPassword('');
      setCodeSent(false);
      setCountdown(0);
      setError(null);
    }
  }, [open]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  if (!open) return null;

  const handleSend = () => {
    const err = validatePhoneNumber(phone, '+86');
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setCodeSent(true);
    setCountdown(60);
  };

  const handleSubmit = () => {
    const err = validatePhoneNumber(phone, '+86');
    if (err) {
      setError(err);
      return;
    }
    if (!codeSent || code.trim() !== DEFAULT_DEMO_CODE) {
      setError(`请输入演示验证码 ${DEFAULT_DEMO_CODE}`);
      return;
    }
    if (newPassword.length < 6) {
      setError('新密码长度至少为6位');
      return;
    }
    onResetComplete(phone);
  };

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="重置登录密码"
    >
      <button
        type="button"
        aria-label="关闭"
        onClick={onClose}
        className="absolute inset-0 bg-black/45 animate-fade-in cursor-pointer"
      />
      <div className="relative bg-white rounded-t-[20px] px-6 pt-5 pb-safe animate-sheet-up">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[17px] font-semibold text-[#1f2329]">重置登录密码</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="w-8 h-8 flex items-center justify-center rounded-full text-[#646a73] hover:bg-black/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <input
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, '').slice(0, 11));
              setError(null);
            }}
            placeholder="请输入绑定手机号"
            className="w-full border-b border-[#e5e6eb] pb-2.5 text-[15px] text-[#1f2329] placeholder:text-[#a8b0bb] outline-none focus:border-[#3478e5] tabular-nums"
          />

          <div className="flex items-center border-b border-[#e5e6eb] pb-2.5 focus-within:border-[#3478e5]">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                setError(null);
              }}
              placeholder="短信验证码"
              className="flex-1 text-[15px] text-[#1f2329] placeholder:text-[#a8b0bb] outline-none tabular-nums"
            />
            <button
              type="button"
              disabled={countdown > 0}
              onClick={handleSend}
              className="text-[13px] font-medium text-[#3478e5] disabled:text-[#9aa0a6] cursor-pointer whitespace-nowrap"
            >
              {countdown > 0 ? `${countdown}s` : '发送验证码'}
            </button>
          </div>

          {codeSent && (
            <div className="flex items-center justify-between text-[12px] text-[#646a73]">
              <span>演示验证码：{DEFAULT_DEMO_CODE}</span>
              <button
                type="button"
                onClick={() => setCode(DEFAULT_DEMO_CODE)}
                className="text-[#3478e5] font-medium hover:underline cursor-pointer"
              >
                填入
              </button>
            </div>
          )}

          <input
            type="password"
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value);
              setError(null);
            }}
            placeholder="设置新密码（至少6位）"
            className="w-full border-b border-[#e5e6eb] pb-2.5 text-[15px] text-[#1f2329] placeholder:text-[#a8b0bb] outline-none focus:border-[#3478e5]"
          />

          {error && <p className="text-[13px] text-[#d93025]">{error}</p>}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="mt-6 mb-2 w-full h-[46px] rounded-full bg-[#3478e5] hover:bg-[#2868d1] text-white text-[16px] font-medium transition-colors cursor-pointer"
        >
          确认重置
        </button>
      </div>
    </div>
  );
}
