export type AuthScreen =
  | 'portal'
  | 'phone'
  | 'sms'
  | 'password'
  | 'success'
  | 'guest';

export type LoginMethod = 'one-click' | 'sms' | 'password';

export type PendingAction =
  | { type: 'send-sms' }
  | { type: 'one-click' }
  | { type: 'switch-sms' }
  | { type: 'complete-one-click'; phone: SavedPhone }
  | { type: 'password-login' }
  | null;

export interface CountryCodeOption {
  code: string;
  label: string;
  digits: number;
}

export interface SavedPhone {
  id: string;
  countryCode: string;
  rawPhone: string;
  masked: string;
  isLastUsed: boolean;
  label?: string;
}

export interface AuthSession {
  account: string;
  displayPhone: string;
  countryCode: string;
  method: LoginMethod;
  loggedInAt: string;
}

export const COUNTRY_CODES: CountryCodeOption[] = [
  { code: '+86', label: '中国大陆', digits: 11 },
  { code: '+852', label: '中国香港', digits: 8 },
  { code: '+853', label: '中国澳门', digits: 8 },
  { code: '+886', label: '中国台湾', digits: 9 },
];

export const DEFAULT_DEMO_CODE = '123456';

const STORAGE_PHONES_KEY = 'bzt_saved_phones_v1';
const STORAGE_REMEMBER_KEY = 'bzt_remembered_account_v1';

export const DEFAULT_SAVED_PHONES: SavedPhone[] = [
  {
    id: 'default-151',
    countryCode: '+86',
    rawPhone: '15152089209',
    masked: '151****9209',
    isLastUsed: true,
    label: '上次提供',
  },
];

export function maskPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 11) {
    return `${digits.slice(0, 3)}****${digits.slice(7)}`;
  }
  if (digits.length >= 7) {
    return `${digits.slice(0, 2)}****${digits.slice(-2)}`;
  }
  return digits;
}

export function validatePhoneNumber(phone: string, countryCode: string): string | null {
  const digits = phone.replace(/\D/g, '');
  if (!digits) {
    return '请输入手机号';
  }
  if (countryCode === '+86') {
    if (!/^1[3-9]\d{9}$/.test(digits)) {
      return '请输入正确的11位手机号';
    }
    return null;
  }
  const option = COUNTRY_CODES.find((c) => c.code === countryCode);
  const expected = option?.digits ?? 8;
  if (digits.length !== expected) {
    return `请输入${expected}位有效手机号`;
  }
  return null;
}

export function loadSavedPhones(): SavedPhone[] {
  try {
    const raw = localStorage.getItem(STORAGE_PHONES_KEY);
    if (!raw) return DEFAULT_SAVED_PHONES;
    const parsed = JSON.parse(raw) as SavedPhone[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_SAVED_PHONES;
    }
    return parsed;
  } catch {
    return DEFAULT_SAVED_PHONES;
  }
}

export function persistSavedPhones(phones: SavedPhone[]): void {
  try {
    localStorage.setItem(STORAGE_PHONES_KEY, JSON.stringify(phones));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadRememberedAccount(): string {
  try {
    return localStorage.getItem(STORAGE_REMEMBER_KEY) ?? '';
  } catch {
    return '';
  }
}

export function persistRememberedAccount(account: string): void {
  try {
    if (account) {
      localStorage.setItem(STORAGE_REMEMBER_KEY, account);
    } else {
      localStorage.removeItem(STORAGE_REMEMBER_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function formatLoginMethod(method: LoginMethod): string {
  switch (method) {
    case 'one-click':
      return '微信一键登录';
    case 'sms':
      return '短信验证码登录';
    case 'password':
      return '账号密码登录';
  }
}
