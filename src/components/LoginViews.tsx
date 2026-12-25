import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  Eye,
  EyeOff,
  Loader2,
  X,
  Check,
} from 'lucide-react';
import {
  COUNTRY_CODES,
  DEFAULT_DEMO_CODE,
  maskPhoneNumber,
  validatePhoneNumber,
} from '../types/auth';

/* -------------------------------------------------------------------------- */
/* Shared Privacy Checkbox Footer                                             */
/* -------------------------------------------------------------------------- */

interface PrivacyCheckboxRowProps {
  agreed: boolean;
  shake: boolean;
  onToggle: () => void;
  onOpenPrivacy: () => void;
}

export function PrivacyCheckboxRow({
  agreed,
  shake,
  onToggle,
  onOpenPrivacy,
}: PrivacyCheckboxRowProps) {
  return (
    <div className="relative flex flex-col items-center">
      {shake && !agreed && (
        <div
          role="alert"
          className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#1f2329] px-3 py-1.5 text-[12px] text-white shadow-md animate-fade-in pointer-events-none"
        >
          请先阅读并勾选《隐私政策》
          <span
            className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#1f2329]"
            aria-hidden="true"
          />
        </div>
      )}
      <div
        className={`flex items-center justify-center gap-1.5 text-[13px] text-[#333a45] ${
          shake ? 'animate-shake' : ''
        }`}
      >
        <button
          type="button"
          role="checkbox"
          aria-checked={agreed}
          aria-label="我已阅读并同意隐私政策"
          onClick={onToggle}
          className="w-8 h-8 -mr-1.5 flex items-center justify-center cursor-pointer"
        >
          <span
            className={`w-[16px] h-[16px] rounded-[3px] flex items-center justify-center border transition-colors ${
              agreed
                ? 'bg-[#3478e5] border-[#3478e5] text-white'
                : shake
                ? 'bg-[#fff2f0] border-[#f53f3f]'
                : 'bg-white border-[#c9cdd4]'
            }`}
          >
            {agreed && <Check className="w-3 h-3 stroke-[3]" />}
          </span>
        </button>
        <button
          type="button"
          onClick={onToggle}
          className={`cursor-pointer select-none transition-colors ${
            shake && !agreed ? 'text-[#f53f3f] font-medium' : 'text-[#333a45]'
          }`}
        >
          我已阅读并同意
        </button>
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="text-[#2f6fe4] hover:underline cursor-pointer whitespace-nowrap"
        >
          《隐私政策》
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Primary Phone Login View (Exact faithful match to Screenshot 2)         */
/* -------------------------------------------------------------------------- */

interface PhoneLoginViewProps {
  loginMode: 'one-click' | 'sms';
  onLoginModeChange: (mode: 'one-click' | 'sms') => void;
  defaultMaskedPhone: string;
  countryCode: string;
  onCountryCodeChange: (code: string) => void;
  phone: string;
  onPhoneChange: (val: string) => void;
  phoneError: string | null;
  agreed: boolean;
  consentShake: boolean;
  onToggleAgreed: () => void;
  onOpenPrivacy: () => void;
  onSendSms: () => void;
  onSwitchToPassword: () => void;
  onSkipLogin: () => void;
  onOpenOneClick: () => void;
}

export function PhoneLoginView({
  loginMode,
  onLoginModeChange,
  defaultMaskedPhone,
  countryCode,
  onCountryCodeChange,
  phone,
  onPhoneChange,
  phoneError,
  agreed,
  consentShake,
  onToggleAgreed,
  onOpenPrivacy,
  onSendSms,
  onSwitchToPassword,
  onSkipLogin,
  onOpenOneClick,
}: PhoneLoginViewProps) {
  const [codeMenuOpen, setCodeMenuOpen] = useState(false);

  return (
    <div className="relative flex-1 flex flex-col px-7 pt-5 pb-6 animate-view-enter">
      {/* Welcome Headline */}
      <div className="mt-2 mb-12">
        <h1 className="text-[28px] font-bold tracking-[-0.01em] text-[#1f2329] leading-[1.25]">
          欢迎使用云签章
        </h1>
        <p className="mt-2.5 text-[13.5px] text-[#646a73] leading-snug">
          未注册手机号验证登录后即可完成注册
        </p>
      </div>

      {loginMode === 'one-click' ? (
        /* Default Primary Mode: 一键登录 */
        <>
          <div className="mt-8">
            <button
              type="button"
              onClick={onOpenOneClick}
              className="w-full h-[46px] rounded-full bg-[#07c160] hover:bg-[#06ad56] active:scale-[0.99] text-white text-[15.5px] font-medium transition-all cursor-pointer whitespace-nowrap"
            >
              一键登录
            </button>
          </div>

          <div className="flex-1 min-h-[48px]" />

          {/* Bottom 其他登录方式 -> 手机号验证码登录 */}
          <div className="pt-4 pb-2 flex flex-col items-center">
            <span className="text-[12.5px] text-[#86909c] mb-4 select-none">
              其他登录方式
            </span>

            <button
              type="button"
              onClick={() => onLoginModeChange('sms')}
              className="px-7 h-[42px] rounded-full bg-[#f0f6ff] hover:bg-[#e4efff] active:scale-[0.98] text-[#2f6fe4] text-[14.5px] font-medium transition-all cursor-pointer whitespace-nowrap"
            >
              手机号验证码登录
            </button>

            <div className="mt-5">
              <PrivacyCheckboxRow
                agreed={agreed}
                shake={consentShake}
                onToggle={onToggleAgreed}
                onOpenPrivacy={onOpenPrivacy}
              />
            </div>
          </div>
        </>
      ) : (
        /* Alternate Mode: 手机号验证码登录 */
        <>
          <div className="relative mb-9">
            <div className="flex items-center">
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setCodeMenuOpen((v) => !v)}
                  aria-expanded={codeMenuOpen}
                  aria-label="选择国家或地区区号"
                  className="flex items-center gap-1 pr-3.5 py-2.5 text-[16px] font-medium text-[#1f2329] tabular-nums cursor-pointer whitespace-nowrap"
                >
                  <span>{countryCode}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#4e5969] transition-transform ${
                      codeMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {codeMenuOpen && (
                  <>
                    <button
                      type="button"
                      aria-label="关闭区号菜单"
                      onClick={() => setCodeMenuOpen(false)}
                      className="fixed inset-0 z-20 cursor-default"
                    />
                    <div className="absolute left-0 top-full mt-1 z-30 w-40 rounded-xl bg-white border border-[#e5e6eb] shadow-[0_8px_24px_rgba(31,35,41,0.1)] py-1.5 animate-view-enter">
                      {COUNTRY_CODES.map((opt) => (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => {
                            onCountryCodeChange(opt.code);
                            setCodeMenuOpen(false);
                          }}
                          className={`w-full px-3.5 py-2 flex items-center justify-between text-[14px] hover:bg-[#f4f7fc] transition-colors cursor-pointer ${
                            opt.code === countryCode
                              ? 'text-[#3478e5] font-medium'
                              : 'text-[#1f2329]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span className="tabular-nums text-[13px]">{opt.code}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <span className="w-[1px] h-5 bg-[#e0e3e8] mr-3.5 shrink-0" aria-hidden="true" />

              <div
                className={`flex-1 flex items-center border-b pb-2.5 pt-2 transition-colors ${
                  phoneError
                    ? 'border-[#d93025]'
                    : 'border-[#e5e6eb] focus-within:border-[#3478e5]'
                }`}
              >
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => onPhoneChange(e.target.value.replace(/\D/g, '').slice(0, 11))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onSendSms();
                  }}
                  placeholder="请输入手机号"
                  aria-label="手机号"
                  className="flex-1 min-w-0 text-[16px] text-[#1f2329] placeholder:text-[#a8b0bb] bg-transparent outline-none tabular-nums"
                />
                {phone && (
                  <button
                    type="button"
                    onClick={() => onPhoneChange('')}
                    aria-label="清空手机号"
                    className="w-6 h-6 flex items-center justify-center rounded-full bg-[#e5e6eb] text-white hover:bg-[#cfd3da] ml-2 shrink-0 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5 text-[#646a73]" />
                  </button>
                )}
              </div>
            </div>

            {phoneError && (
              <p className="mt-2 pl-[74px] text-[12.5px] text-[#d93025] animate-view-enter">
                {phoneError}
              </p>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={onSendSms}
              className="w-full h-[46px] rounded-full bg-[#3478e5] hover:bg-[#2868d1] active:scale-[0.99] text-white text-[15.5px] font-medium transition-all cursor-pointer whitespace-nowrap"
            >
              发送验证码
            </button>
          </div>

          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={onSkipLogin}
              className="min-w-[138px] h-[38px] px-7 rounded-full bg-white border border-[#e3e5e9] hover:bg-[#f8f9fb] active:scale-[0.99] text-[#4e5969] text-[14px] transition-all cursor-pointer whitespace-nowrap"
            >
              暂不登录
            </button>
          </div>

          <div className="flex-1 min-h-[48px]" />

          <div className="pt-4 pb-2 flex flex-col items-center">
            <span className="text-[12.5px] text-[#86909c] mb-4 select-none">
              其他登录方式
            </span>

            <button
              type="button"
              onClick={onOpenOneClick}
              className="w-[144px] h-[44px] rounded-full bg-[#07c160] hover:bg-[#06ad56] active:scale-[0.98] text-white text-[15.5px] font-medium transition-all cursor-pointer whitespace-nowrap"
            >
              一键登录
            </button>

            <div className="mt-5">
              <PrivacyCheckboxRow
                agreed={agreed}
                shake={consentShake}
                onToggle={onToggleAgreed}
                onOpenPrivacy={onOpenPrivacy}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. SMS Verification Code View                                              */
/* -------------------------------------------------------------------------- */

interface SmsVerifyViewProps {
  countryCode: string;
  phone: string;
  onBack: () => void;
  onSuccess: () => void;
}

export function SmsVerifyView({
  countryCode,
  phone,
  onBack,
  onSuccess,
}: SmsVerifyViewProps) {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(60);
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  const verifyCode = (code: string) => {
    if (verifying) return;
    if (code.length < 6) {
      setError('请输入完整的6位验证码');
      return;
    }
    if (code !== DEFAULT_DEMO_CODE) {
      setError(`验证码不正确（演示验证码：${DEFAULT_DEMO_CODE}）`);
      return;
    }
    setError(null);
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      onSuccess();
    }, 520);
  };

  const handleChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }

    // Handle paste of multiple digits
    if (clean.length > 1) {
      const next = [...digits];
      clean
        .slice(0, 6)
        .split('')
        .forEach((ch, i) => {
          if (i < 6) next[i] = ch;
        });
      setDigits(next);
      setError(null);
      const focusIdx = Math.min(clean.length, 5);
      inputRefs.current[focusIdx]?.focus();
      const joined = next.join('');
      if (joined.length === 6) verifyCode(joined);
      return;
    }

    const next = [...digits];
    next[index] = clean[0];
    setDigits(next);
    setError(null);
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    } else {
      verifyCode(next.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleFillDemo = () => {
    const demoArr = DEFAULT_DEMO_CODE.split('');
    setDigits(demoArr);
    setError(null);
    inputRefs.current[5]?.focus();
    verifyCode(DEFAULT_DEMO_CODE);
  };

  return (
    <div className="relative flex-1 flex flex-col px-7 pt-2 pb-6 animate-view-enter">
      <button
        type="button"
        onClick={onBack}
        aria-label="返回手机号输入"
        className="w-10 h-10 -ml-2.5 flex items-center justify-center rounded-full text-[#1f2329] hover:bg-black/5 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="mt-4 mb-10">
        <h1 className="text-[26px] font-bold text-[#1f2329] leading-[1.3]">
          输入短信验证码
        </h1>
        <p className="mt-2.5 text-[14px] text-[#646a73] tabular-nums">
          验证码已发送至 {countryCode} {maskPhoneNumber(phone)}
        </p>
      </div>

      {/* 6-digit segmented OTP boxes */}
      <div className="grid grid-cols-6 gap-2.5 mb-4">
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={digit}
            aria-label={`第 ${i + 1} 位验证码`}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className={`h-[54px] w-full rounded-xl border text-center text-[22px] font-semibold tabular-nums outline-none transition-colors bg-white ${
              error
                ? 'border-[#d93025] text-[#d93025]'
                : digit
                ? 'border-[#3478e5] text-[#1f2329]'
                : 'border-[#e0e3e8] text-[#1f2329] focus:border-[#3478e5]'
            }`}
          />
        ))}
      </div>

      {error && (
        <p className="mb-3 text-[13px] text-[#d93025] animate-view-enter">{error}</p>
      )}

      {/* Countdown + demo hint row */}
      <div className="flex items-center justify-between text-[13px] mb-10">
        <span className="text-[#86909c] tabular-nums">
          {countdown > 0 ? (
            `重新发送 (${countdown}s)`
          ) : (
            <button
              type="button"
              onClick={() => {
                setCountdown(60);
                setError(null);
              }}
              className="text-[#3478e5] font-medium hover:underline cursor-pointer"
            >
              重新发送验证码
            </button>
          )}
        </span>

        <button
          type="button"
          onClick={handleFillDemo}
          className="text-[#3478e5] hover:underline cursor-pointer tabular-nums"
        >
          填入演示码 {DEFAULT_DEMO_CODE}
        </button>
      </div>

      <button
        type="button"
        disabled={verifying}
        onClick={() => verifyCode(digits.join(''))}
        className="w-full h-[46px] rounded-full bg-[#3478e5] hover:bg-[#2868d1] active:scale-[0.99] text-white text-[15.5px] font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-75 cursor-pointer"
      >
        {verifying && <Loader2 className="w-4 h-4 animate-spin" />}
        {verifying ? '正在登录…' : '登录 / 注册'}
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Account & Password Login View                                           */
/* -------------------------------------------------------------------------- */

interface PasswordLoginViewProps {
  initialAccount: string;
  agreed: boolean;
  consentShake: boolean;
  onToggleAgreed: () => void;
  onOpenPrivacy: () => void;
  onOpenForgot: () => void;
  onSwitchToSms: () => void;
  onOpenOneClick: () => void;
  onSubmit: (account: string, remember: boolean) => void;
}

export function PasswordLoginView({
  initialAccount,
  agreed,
  consentShake,
  onToggleAgreed,
  onOpenPrivacy,
  onOpenForgot,
  onSwitchToSms,
  onOpenOneClick,
  onSubmit,
}: PasswordLoginViewProps) {
  const [account, setAccount] = useState(initialAccount);
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(Boolean(initialAccount));
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialAccount && !account) {
      setAccount(initialAccount);
    }
  }, [initialAccount, account]);

  const handleLogin = () => {
    const trimmed = account.trim();
    if (!trimmed) {
      setError('请输入手机号或标证通账号');
      return;
    }
    if (/^\d+$/.test(trimmed)) {
      const phoneErr = validatePhoneNumber(trimmed, '+86');
      if (phoneErr && trimmed.length < 6) {
        setError('请输入有效的账号或11位手机号');
        return;
      }
    }
    if (password.length < 6) {
      setError('密码长度至少为6位');
      return;
    }
    setError(null);

    if (!agreed) {
      onSubmit(trimmed, remember);
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      onSubmit(trimmed, remember);
    }, 480);
  };

  return (
    <div className="relative flex-1 flex flex-col px-7 pt-5 pb-6 animate-view-enter">
      <div className="mt-2 mb-11">
        <h1 className="text-[28px] font-bold tracking-[-0.01em] text-[#1f2329] leading-[1.25]">
          账号密码登录
        </h1>
        <p className="mt-2.5 text-[13.5px] text-[#646a73]">
          使用标证通账号或已绑定的手机号登录
        </p>
      </div>

      <div className="space-y-5">
        <div className="border-b border-[#e5e6eb] pb-2.5 focus-within:border-[#3478e5] transition-colors">
          <input
            type="text"
            value={account}
            onChange={(e) => {
              setAccount(e.target.value);
              if (error) setError(null);
            }}
            placeholder="请输入账号 / 手机号"
            aria-label="账号或手机号"
            className="w-full text-[16px] text-[#1f2329] placeholder:text-[#a8b0bb] bg-transparent outline-none"
          />
        </div>

        <div className="flex items-center border-b border-[#e5e6eb] pb-2.5 focus-within:border-[#3478e5] transition-colors">
          <input
            type={showPwd ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleLogin();
            }}
            placeholder="请输入登录密码"
            aria-label="登录密码"
            className="flex-1 min-w-0 text-[16px] text-[#1f2329] placeholder:text-[#a8b0bb] bg-transparent outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPwd((v) => !v)}
            aria-label={showPwd ? '隐藏密码' : '显示密码'}
            className="w-8 h-8 -mr-1 flex items-center justify-center text-[#86909c] hover:text-[#1f2329] cursor-pointer"
          >
            {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between text-[13px] pt-0.5">
          <button
            type="button"
            onClick={() => setRemember((r) => !r)}
            className="flex items-center gap-1.5 text-[#646a73] cursor-pointer select-none"
          >
            <span
              className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center transition-colors ${
                remember
                  ? 'bg-[#3478e5] border-[#3478e5] text-white'
                  : 'border-[#c9cdd4] bg-white'
              }`}
            >
              {remember && <Check className="w-2.5 h-2.5 stroke-[3]" />}
            </span>
            记住账号
          </button>
          <button
            type="button"
            onClick={onOpenForgot}
            className="text-[#3478e5] hover:underline cursor-pointer"
          >
            忘记密码？
          </button>
        </div>

        {error && (
          <p className="text-[12.5px] text-[#d93025] animate-view-enter">{error}</p>
        )}
      </div>

      <div className="mt-8 space-y-3.5">
        <button
          type="button"
          disabled={loading}
          onClick={handleLogin}
          className="w-full h-[46px] rounded-full bg-[#3478e5] hover:bg-[#2868d1] active:scale-[0.99] text-white text-[15.5px] font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-75 cursor-pointer"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? '正在登录…' : '登录'}
        </button>

        <button
          type="button"
          onClick={onSwitchToSms}
          className="w-full h-[46px] rounded-full bg-white border border-[#e3e5e9] hover:bg-[#f8f9fb] active:scale-[0.99] text-[#1f2329] text-[15.5px] transition-all cursor-pointer"
        >
          验证码登录
        </button>
      </div>

      <div className="flex-1 min-h-[40px]" />

      <div className="pt-4 pb-2 flex flex-col items-center">
        <span className="text-[12.5px] text-[#86909c] mb-5 select-none">
          其他登录方式
        </span>

        <button
          type="button"
          onClick={onOpenOneClick}
          className="w-[144px] h-[44px] rounded-full bg-[#07c160] hover:bg-[#06ad56] active:scale-[0.98] text-white text-[15.5px] font-medium transition-all cursor-pointer"
        >
          一键登录
        </button>

        <div className="mt-5">
          <PrivacyCheckboxRow
            agreed={agreed}
            shake={consentShake}
            onToggle={onToggleAgreed}
            onOpenPrivacy={onOpenPrivacy}
          />
        </div>
      </div>
    </div>
  );
}
