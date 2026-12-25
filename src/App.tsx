import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import {
  AuthScreen,
  AuthSession,
  PendingAction,
  SavedPhone,
  loadRememberedAccount,
  loadSavedPhones,
  maskPhoneNumber,
  persistRememberedAccount,
  persistSavedPhones,
  validatePhoneNumber,
} from './types/auth';
import {
  MiniProgramCapsule,
  PreviewStatusBar,
  TopLeftBackdropCircles,
} from './components/MiniProgramChrome';
import {
  ConsentDialog,
  ForgotPasswordSheet,
  OneClickAuthSheet,
  OtherPhoneSheet,
  PrivacyPolicySheet,
} from './components/AuthOverlays';
import {
  PasswordLoginView,
  PhoneLoginView,
  SmsVerifyView,
} from './components/LoginViews';
import { GuestHomeView, InfoConfirmView } from './components/HomeViews';
import { PortalHomeView } from './components/PortalHomeView';

function getCurrentTimeLabel(): string {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

export default function App() {
  const [screen, setScreen] = useState<AuthScreen>('portal');
  const [loginMode, setLoginMode] = useState<'one-click' | 'sms'>('one-click');
  const [countryCode, setCountryCode] = useState('+86');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [consentShake, setConsentShake] = useState(false);

  const [savedPhones, setSavedPhones] = useState<SavedPhone[]>(() => loadSavedPhones());
  const [rememberedAccount, setRememberedAccount] = useState<string>(() =>
    loadRememberedAccount()
  );

  // Overlays inside the mobile frame
  const [oneClickOpen, setOneClickOpen] = useState(false);
  const [otherPhoneOpen, setOtherPhoneOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [consentDialogOpen, setConsentDialogOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [pendingPwdData, setPendingPwdData] = useState<{
    account: string;
    remember: boolean;
  } | null>(null);

  const [session, setSession] = useState<AuthSession | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const closeAllOverlays = () => {
    setOneClickOpen(false);
    setOtherPhoneOpen(false);
    setPrivacyOpen(false);
    setForgotOpen(false);
    setConsentDialogOpen(false);
    setPendingAction(null);
    setPendingPwdData(null);
  };

  const triggerConsentShake = () => {
    setConsentShake(false);
    window.requestAnimationFrame(() => {
      setConsentShake(true);
      window.setTimeout(() => setConsentShake(false), 1800);
    });
  };

  const handleOpenCloudSign = () => {
    closeAllOverlays();
    setPhoneError(null);
    setLoginMode('one-click');
    setScreen('phone');
    setOneClickOpen(false);
  };

  const finishLogin = (
    rawAccount: string,
    displayPhone: string,
    method: AuthSession['method'],
    codePrefix = '+86'
  ) => {
    closeAllOverlays();
    setSession({
      account: rawAccount,
      displayPhone,
      countryCode: codePrefix,
      method,
      loggedInAt: getCurrentTimeLabel(),
    });
    setScreen('success');
  };

  // Validate and trigger SMS flow
  const handleSendSmsClick = () => {
    const err = validatePhoneNumber(phone, countryCode);
    if (err) {
      setPhoneError(err);
      return;
    }
    setPhoneError(null);
    if (!agreed) {
      triggerConsentShake();
      setPendingAction({ type: 'send-sms' });
      setConsentDialogOpen(true);
      return;
    }
    setScreen('sms');
    showToast(`验证码已发送至 ${maskPhoneNumber(phone)}`);
  };

  // Trigger One-Click Auth Sheet (Screenshot 1)
  const handleOpenOneClick = () => {
    if (!agreed) {
      triggerConsentShake();
      setPendingAction({ type: 'one-click' });
      setConsentDialogOpen(true);
      return;
    }
    setOneClickOpen(true);
  };

  // Handle selecting a phone inside One-Click Auth Sheet
  const handleSelectSavedPhone = (item: SavedPhone) => {
    const updated = savedPhones.map((p) => ({
      ...p,
      isLastUsed: p.id === item.id,
      label: p.id === item.id ? '上次提供' : undefined,
    }));
    setSavedPhones(updated);
    persistSavedPhones(updated);
    setOneClickOpen(false);
    if (!agreed) {
      triggerConsentShake();
      setPendingAction({ type: 'complete-one-click', phone: item });
      setConsentDialogOpen(true);
      return;
    }
    finishLogin(item.rawPhone, item.masked, 'one-click', item.countryCode);
  };

  // Handle verifying a new phone via "使用其它号码"
  const handleOtherPhoneVerified = (newPhone: SavedPhone) => {
    const filtered = savedPhones
      .filter((p) => p.rawPhone !== newPhone.rawPhone)
      .map((p) => ({ ...p, isLastUsed: false, label: undefined }));
    const updated = [newPhone, ...filtered].slice(0, 3);
    setSavedPhones(updated);
    persistSavedPhones(updated);
    setOtherPhoneOpen(false);
    finishLogin(newPhone.rawPhone, newPhone.masked, 'one-click', newPhone.countryCode);
  };

  // Handle password login submission
  const handlePasswordSubmit = (account: string, remember: boolean) => {
    if (!agreed) {
      triggerConsentShake();
      setPendingPwdData({ account, remember });
      setPendingAction({ type: 'password-login' });
      setConsentDialogOpen(true);
      return;
    }
    if (remember) {
      setRememberedAccount(account);
      persistRememberedAccount(account);
    } else {
      setRememberedAccount('');
      persistRememberedAccount('');
    }
    const display = /^\d{7,}$/.test(account) ? maskPhoneNumber(account) : account;
    finishLogin(account, display, 'password', '+86');
  };

  // Resume pending action after agreeing to Privacy Policy
  const handleConfirmPrivacy = () => {
    setAgreed(true);
    setPrivacyOpen(false);
    setConsentDialogOpen(false);

    const action = pendingAction;
    const pwdData = pendingPwdData;
    setPendingAction(null);
    setPendingPwdData(null);

    if (action?.type === 'send-sms') {
      const err = validatePhoneNumber(phone, countryCode);
      if (!err) {
        setScreen('sms');
        showToast(`验证码已发送至 ${maskPhoneNumber(phone)}`);
      }
    } else if (action?.type === 'one-click') {
      setOneClickOpen(true);
    } else if (action?.type === 'switch-sms') {
      setLoginMode('sms');
      setPhoneError(null);
    } else if (action?.type === 'complete-one-click') {
      finishLogin(
        action.phone.rawPhone,
        action.phone.masked,
        'one-click',
        action.phone.countryCode
      );
    } else if (action?.type === 'password-login' && pwdData) {
      if (pwdData.remember) {
        setRememberedAccount(pwdData.account);
        persistRememberedAccount(pwdData.account);
      } else {
        setRememberedAccount('');
        persistRememberedAccount('');
      }
      const display = /^\d{7,}$/.test(pwdData.account)
        ? maskPhoneNumber(pwdData.account)
        : pwdData.account;
      finishLogin(pwdData.account, display, 'password', '+86');
    }
  };

  const isPortal = screen === 'portal';
  const isConfirm = screen === 'success';

  return (
    <div className="min-h-screen bg-white lg:bg-[#f3f5f9] flex flex-col lg:items-center lg:justify-center lg:px-6 lg:py-8">

      {/* Interactive Mobile App Canvas */}
      <main className="relative w-full min-h-screen lg:min-h-[800px] lg:h-[812px] lg:w-[390px] bg-white lg:rounded-[40px] lg:border lg:border-[#e2e6ed] lg:shadow-[0_24px_60px_rgba(24,39,75,0.08)] overflow-hidden flex flex-col shrink-0">
        {/* Top-left layered blue circles from screenshots (login views only) */}
        {!isPortal && !isConfirm && <TopLeftBackdropCircles />}

        {/* Status bar shown only in desktop preview frame */}
        <PreviewStatusBar variant={isPortal ? 'light' : 'dark'} />

        {/* Top navigation row with WeChat Mini Program capsule (non-portal views) */}
        {!isPortal && (
          <header
            className={`relative z-10 flex items-center justify-between px-4 pt-3 lg:pt-2 pb-2 shrink-0 ${
              isConfirm ? 'bg-white border-b border-[#eff0f3]' : ''
            }`}
          >
            {isConfirm ? (
              <button
                type="button"
                onClick={() => {
                  setSession(null);
                  setScreen('phone');
                  setOneClickOpen(true);
                }}
                aria-label="返回上一页"
                className="w-8 h-8 -ml-1 flex items-center justify-center rounded-full text-[#1f2329] hover:bg-black/[0.04] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  closeAllOverlays();
                  setScreen('portal');
                }}
                aria-label="返回交易平台首页"
                className="inline-flex items-center gap-0.5 h-8 pr-2.5 pl-1 -ml-1 rounded-full text-[13.5px] text-[#4e5969] hover:bg-black/[0.04] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                首页
              </button>
            )}

            {isConfirm && (
              <h1 className="absolute left-1/2 -translate-x-1/2 text-[17px] font-medium text-[#1f2329] pointer-events-none select-none">
                信息确认
              </h1>
            )}

            <MiniProgramCapsule
              onRestart={handleOpenCloudSign}
              onOpenPrivacy={() => setPrivacyOpen(true)}
            />
          </header>
        )}

        {/* Main Screen Content */}
        <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
          {screen === 'portal' && (
            <PortalHomeView
              onOpenCloudSign={handleOpenCloudSign}
              onNotice={showToast}
            />
          )}

          {screen !== 'portal' && (
            <div className="flex-1 flex flex-col overflow-y-auto thin-scroll">
          {screen === 'phone' && (
            <PhoneLoginView
              loginMode={loginMode}
              onLoginModeChange={(mode) => {
                setLoginMode(mode);
                setPhoneError(null);
              }}
              defaultMaskedPhone={savedPhones[0]?.masked ?? '151****9209'}
              countryCode={countryCode}
              onCountryCodeChange={setCountryCode}
              phone={phone}
              onPhoneChange={(val) => {
                setPhone(val);
                if (phoneError) setPhoneError(null);
              }}
              phoneError={phoneError}
              agreed={agreed}
              consentShake={consentShake}
              onToggleAgreed={() => setAgreed((v) => !v)}
              onOpenPrivacy={() => setPrivacyOpen(true)}
              onSendSms={handleSendSmsClick}
              onSwitchToPassword={() => setScreen('password')}
              onSkipLogin={() => setScreen('guest')}
              onOpenOneClick={handleOpenOneClick}
            />
          )}

          {screen === 'sms' && (
            <SmsVerifyView
              countryCode={countryCode}
              phone={phone}
              onBack={() => setScreen('phone')}
              onSuccess={() =>
                finishLogin(phone, maskPhoneNumber(phone), 'sms', countryCode)
              }
            />
          )}

          {screen === 'password' && (
            <PasswordLoginView
              initialAccount={rememberedAccount}
              agreed={agreed}
              consentShake={consentShake}
              onToggleAgreed={() => setAgreed((v) => !v)}
              onOpenPrivacy={() => setPrivacyOpen(true)}
              onOpenForgot={() => setForgotOpen(true)}
              onSwitchToSms={() => {
                setLoginMode('sms');
                setScreen('phone');
              }}
              onOpenOneClick={handleOpenOneClick}
              onSubmit={handlePasswordSubmit}
            />
          )}

          {screen === 'success' && (
            <InfoConfirmView
              onNext={(info) => {
                showToast(`已确认 ${info.name} 的身份信息`);
              }}
            />
          )}

          {screen === 'guest' && (
            <GuestHomeView
              onGoLogin={() => setScreen('phone')}
              onServiceNotice={(msg) => showToast(msg)}
            />
          )}
            </div>
          )}
        </div>

        {/* Bottom Home Indicator Bar (matching Screenshot 2 on login views) */}
        {!isPortal && !isConfirm && (
          <div
            className="relative z-10 h-6 flex items-center justify-center shrink-0 pointer-events-none select-none"
            aria-hidden="true"
          >
            <span className="w-[120px] h-[4.5px] rounded-full bg-[#1f2329]/22" />
          </div>
        )}

        {/* Interactive Overlays inside the mobile frame */}
        <OneClickAuthSheet
          open={oneClickOpen}
          savedPhones={savedPhones}
          onClose={() => setOneClickOpen(false)}
          onDeny={() => {
            setOneClickOpen(false);
            showToast('已取消授权');
          }}
          onSelectPhone={handleSelectSavedPhone}
          onUseOtherPhone={() => {
            setOneClickOpen(false);
            setOtherPhoneOpen(false);
            setPhoneError(null);
            setLoginMode('sms');
            setScreen('phone');
          }}
        />

        <OtherPhoneSheet
          open={otherPhoneOpen}
          onBack={() => {
            setOtherPhoneOpen(false);
            setOneClickOpen(true);
          }}
          onVerified={handleOtherPhoneVerified}
        />

        <ForgotPasswordSheet
          open={forgotOpen}
          onClose={() => setForgotOpen(false)}
          onResetComplete={(resetPhone) => {
            setForgotOpen(false);
            setRememberedAccount(resetPhone);
            persistRememberedAccount(resetPhone);
            showToast('密码已重置，请使用新密码登录');
          }}
        />

        <PrivacyPolicySheet
          open={privacyOpen}
          onClose={() => {
            setPrivacyOpen(false);
            setPendingAction(null);
            setPendingPwdData(null);
          }}
          onAgree={handleConfirmPrivacy}
        />

        <ConsentDialog
          open={consentDialogOpen}
          onCancel={() => {
            setConsentDialogOpen(false);
            setPendingAction(null);
            setPendingPwdData(null);
          }}
          onAgree={handleConfirmPrivacy}
          onViewPrivacy={() => {
            setConsentDialogOpen(false);
            setPrivacyOpen(true);
          }}
        />

        {/* Subtle centered toast */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] max-w-[260px] rounded-xl bg-[#1f2329]/88 px-4 py-2.5 text-center text-[13.5px] text-white shadow-lg animate-fade-in"
          >
            {toast}
          </div>
        )}
      </main>
    </div>
  );
}
