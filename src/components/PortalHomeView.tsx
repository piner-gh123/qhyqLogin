import { useState } from 'react';
import {
  CalendarCheck,
  ChevronRight,
  FileSearch,
  FolderSearch,
  Home,
  PenTool,
  PlaySquare,
  ScanLine,
  ShieldCheck,
  Award,
  User,
  UserCheck,
  UserCog,
  Clock,
  Layers,
  Headphones,
  BookOpen,
} from 'lucide-react';

interface PortalHomeViewProps {
  onOpenCloudSign: () => void;
  onNotice: (message: string) => void;
}

interface GridAction {
  id: string;
  label: string;
  bg: string;
  shape: 'circle' | 'rounded' | 'plain';
  icon: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
}

const PRIMARY_GRID: GridAction[] = [
  { id: 'hall', label: '开标大厅', bg: 'bg-[#1c6ae4]', shape: 'circle', icon: FolderSearch },
  { id: 'cloud-sign', label: '云签章', bg: 'bg-gradient-to-br from-[#ffd633] to-[#f8b500]', shape: 'circle', icon: PenTool, highlight: true },
  { id: 'today', label: '今日开标', bg: 'bg-[#f05c38]', shape: 'rounded', icon: CalendarCheck },
  { id: 'expert', label: '专家业绩', bg: 'bg-[#2a86e8]', shape: 'plain', icon: UserCheck },
  { id: 'policy', label: '政策法规', bg: 'bg-[#3c7fe8]', shape: 'rounded', icon: ShieldCheck },
  { id: 'exam', label: '考试查询', bg: 'bg-[#2e73ec]', shape: 'rounded', icon: FileSearch },
  { id: 'leave', label: '评委请假', bg: 'bg-[#f2a32c]', shape: 'plain', icon: Clock },
  { id: 'cert', label: '证书领取', bg: 'bg-[#ebb638]', shape: 'rounded', icon: Award },
  { id: 'face', label: '人脸采集', bg: 'bg-[#3895f5]', shape: 'plain', icon: UserCog },
  { id: 'video', label: '视频学习', bg: 'bg-[#3675ea]', shape: 'rounded', icon: PlaySquare },
];

const SECONDARY_GRID: GridAction[] = [
  { id: 'guide', label: '办事指南', bg: 'bg-[#3b82f6]', shape: 'rounded', icon: BookOpen },
  { id: 'service', label: '在线客服', bg: 'bg-[#0ea5e9]', shape: 'circle', icon: Headphones },
  { id: 'archive', label: '交易档案', bg: 'bg-[#6366f1]', shape: 'rounded', icon: Layers },
  { id: 'cloud-sign-2', label: '云签章', bg: 'bg-gradient-to-br from-[#ffd633] to-[#f8b500]', shape: 'circle', icon: PenTool, highlight: true },
];

const ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: '青海省省级预算单位公务用车维修保养和装潢服务框架协议采购项目入围信息公告',
    date: '2023-03-14',
  },
  {
    id: 'ann-2',
    title: '青海省省级预算单位公务车辆加油服务框架协议采购项目征集公告',
    date: '2023-03-10',
  },
];

export function PortalHomeView({ onOpenCloudSign, onNotice }: PortalHomeViewProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'profile'>('home');
  const [gridPage, setGridPage] = useState<0 | 1>(0);

  const handleActionClick = (item: GridAction) => {
    if (item.id === 'cloud-sign' || item.id === 'cloud-sign-2') {
      onOpenCloudSign();
      return;
    }
    onNotice(`暂未接入「${item.label}」，请点击「云签章」体验登录流程`);
  };

  return (
    <div className="relative flex-1 flex flex-col bg-[#f4f6fa] overflow-hidden animate-view-enter">
      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto thin-scroll">
        {activeTab === 'home' ? (
          <>
            {/* Scenic Qinghai Hero Banner */}
            <section className="relative overflow-hidden bg-gradient-to-b from-[#6ab4eb] via-[#4ea0df] to-[#2e78be] px-4 pt-10 lg:pt-11 pb-12 text-white">
              {/* Layered stylized Qinghai lake & mountain vector landscape */}
              <svg
                className="pointer-events-none absolute inset-0 w-full h-full object-cover"
                viewBox="0 0 390 220"
                preserveAspectRatio="xMidYMax slice"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="qhSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6ebcf5" />
                    <stop offset="52%" stopColor="#5aa7e5" />
                    <stop offset="100%" stopColor="#357bc1" />
                  </linearGradient>
                  <linearGradient id="qhLake" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#267ec9" />
                    <stop offset="100%" stopColor="#1b5ea3" />
                  </linearGradient>
                  <linearGradient id="qhGrass" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#77c357" />
                    <stop offset="100%" stopColor="#4c9c3d" />
                  </linearGradient>
                </defs>
                <rect width="390" height="220" fill="url(#qhSky)" />
                {/* Soft clouds */}
                <ellipse cx="75" cy="48" rx="68" ry="18" fill="#ffffff" fillOpacity="0.22" />
                <ellipse cx="320" cy="42" rx="75" ry="20" fill="#ffffff" fillOpacity="0.18" />
                <ellipse cx="215" cy="70" rx="90" ry="16" fill="#ffffff" fillOpacity="0.12" />
                {/* Distant mountains */}
                <path
                  d="M0 148 Q55 112 118 134 T250 124 Q320 112 390 132 L390 220 L0 220 Z"
                  fill="#83b4df"
                  fillOpacity="0.55"
                />
                {/* Turquoise lake */}
                <path
                  d="M0 146 Q105 140 205 147 T390 144 L390 220 L0 220 Z"
                  fill="url(#qhLake)"
                />
                {/* Lush grassland shoreline */}
                <path
                  d="M0 164 Q80 152 175 162 T390 156 L390 220 L0 220 Z"
                  fill="url(#qhGrass)"
                />
                {/* Gentle sunlit foreground highlight */}
                <path
                  d="M0 178 Q120 164 260 176 T390 169 L390 220 L0 220 Z"
                  fill="#3b8e36"
                  fillOpacity="0.45"
                />
              </svg>

              {/* Top User Pill & QR Scanner Row */}
              <div className="relative z-10 flex items-center justify-between mb-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className="inline-flex items-center gap-2 h-8 pl-1 pr-3.5 rounded-full bg-[#2e87e8]/80 backdrop-blur-sm border border-white/25 hover:bg-[#2e87e8] transition-colors cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-[#d9ebff] text-[#3a7ee0] flex items-center justify-center shrink-0">
                    <User className="w-3.5 h-3.5 fill-current" />
                  </span>
                  <span className="text-[13px] font-medium text-white whitespace-nowrap">
                    承宁
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNotice('扫码功能请在登录后使用')}
                  aria-label="扫一扫"
                  className="w-9 h-9 flex items-center justify-center rounded-full text-white/95 hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ScanLine className="w-5 h-5 stroke-[2]" />
                </button>
              </div>

              {/* Center Platform Headline */}
              <div className="relative z-10 text-center pb-3">
                <p className="text-[12px] tracking-[0.14em] text-white/95 font-medium drop-shadow-[0_1px_2px_rgba(12,62,120,0.45)]">
                  公共资源智慧移动交易平台
                </p>
                <h1
                  className="mt-1.5 text-[27px] font-extrabold tracking-[0.06em] text-white leading-tight"
                  style={{
                    textShadow:
                      '0 2px 10px rgba(18, 76, 152, 0.55), 0 0 1px rgba(20, 88, 178, 0.9)',
                  }}
                >
                  青海省公共资源交易
                </h1>
                <p className="mt-1.5 text-[11px] text-white/92 font-medium drop-shadow-[0_1px_2px_rgba(12,62,120,0.45)]">
                  青海省数据局（青海省政务服务监督管理局）
                </p>
              </div>
            </section>

            {/* Floating Latest Announcement Bar */}
            <div className="relative z-10 -mt-9 px-3.5 mb-2">
              <button
                type="button"
                onClick={() =>
                  onNotice('青海省省级预算单位公务车辆加油服务框架协议采购公告')
                }
                className="w-full rounded-[14px] bg-gradient-to-r from-[#2e67de] to-[#3f82ef] px-4 py-3.5 text-left text-white shadow-[0_8px_20px_rgba(46,103,222,0.22)] flex items-center justify-between gap-3 hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-[16px] font-bold leading-snug tracking-[0.02em]">
                    最新公告
                  </div>
                  <div className="mt-1 text-[12.5px] text-white/90 truncate">
                    青海省省级预算单位公务车辆加油服务框架协议...
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/90 shrink-0" />
              </button>
            </div>

            {/* 5x2 Quick Services Grid */}
            <section className="bg-white px-3 pt-4 pb-3.5 mb-3">
              <div className="grid grid-cols-5 gap-y-5 gap-x-1">
                {(gridPage === 0 ? PRIMARY_GRID : SECONDARY_GRID).map((item) => {
                  const Icon = item.icon;
                  const iconBoxClass =
                    item.shape === 'circle'
                      ? `${item.bg} rounded-full text-white shadow-[0_4px_10px_rgba(0,0,0,0.08)]`
                      : item.shape === 'rounded'
                      ? `${item.bg} rounded-[12px] text-white shadow-[0_4px_10px_rgba(0,0,0,0.07)]`
                      : `${item.bg} rounded-full text-white shadow-[0_4px_10px_rgba(0,0,0,0.07)]`;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleActionClick(item)}
                      className={`group flex flex-col items-center gap-2 py-1 rounded-xl transition-transform active:scale-95 cursor-pointer ${
                        item.highlight ? 'relative' : ''
                      }`}
                    >
                      <span
                        className={`w-[42px] h-[42px] flex items-center justify-center transition-transform group-hover:scale-105 ${iconBoxClass} ${
                          item.highlight
                            ? 'ring-2 ring-[#ffe37a] ring-offset-2 ring-offset-white'
                            : ''
                        }`}
                      >
                        <Icon className="w-[21px] h-[21px] stroke-[2]" />
                      </span>
                      <span
                        className={`text-[11.5px] leading-none whitespace-nowrap ${
                          item.highlight
                            ? 'font-semibold text-[#1f2329]'
                            : 'font-normal text-[#3c434d]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Carousel pagination dots */}
              <div className="mt-4 flex items-center justify-center gap-1.5">
                <button
                  type="button"
                  aria-label="第一页功能"
                  onClick={() => setGridPage(0)}
                  className={`h-[3px] rounded-full transition-all cursor-pointer ${
                    gridPage === 0 ? 'w-4 bg-[#2e6fe6]' : 'w-2.5 bg-[#d5dbe5]'
                  }`}
                />
                <button
                  type="button"
                  aria-label="第二页功能"
                  onClick={() => setGridPage(1)}
                  className={`h-[3px] rounded-full transition-all cursor-pointer ${
                    gridPage === 1 ? 'w-4 bg-[#2e6fe6]' : 'w-2.5 bg-[#d5dbe5]'
                  }`}
                />
              </div>
            </section>

            {/* 业务办理 Section */}
            <section className="mx-3 mb-3 rounded-[14px] bg-white px-4 pt-4 pb-4">
              <h2 className="text-[16px] font-bold text-[#1f2329] mb-3.5">业务办理</h2>
              <button
                type="button"
                onClick={onOpenCloudSign}
                className="relative w-full h-[94px] rounded-[12px] overflow-hidden bg-gradient-to-r from-[#87c3ff] via-[#5ba6ff] to-[#6899ff] px-5 flex items-center justify-between text-left hover:brightness-[1.03] active:scale-[0.99] transition-all cursor-pointer"
              >
                {/* Clean geometric vector graphic matching screenshot's mobile cert illustration */}
                <svg
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-[150px] h-[94px]"
                  viewBox="0 0 150 94"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="96" cy="56" r="46" fill="#ffffff" fillOpacity="0.18" />
                  <circle cx="96" cy="56" r="32" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" />
                  <ellipse cx="96" cy="60" rx="26" ry="12" fill="#e6f2ff" fillOpacity="0.65" />
                  <path d="M96 18 L112 34 L96 50 L80 34 Z" fill="#5e5ce6" fillOpacity="0.88" />
                  <path d="M96 32 L116 42 L96 52 L76 42 Z" fill="#22d3ee" fillOpacity="0.92" />
                  <rect x="64" y="42" width="18" height="24" rx="3" transform="rotate(-18 64 42)" fill="#ffffff" fillOpacity="0.72" />
                  <rect x="108" y="34" width="18" height="24" rx="3" transform="rotate(14 108 34)" fill="#ffffff" fillOpacity="0.6" />
                </svg>

                <div className="relative z-10">
                  <div className="text-[16px] font-bold text-white tracking-[0.02em] drop-shadow-[0_1px_2px_rgba(35,98,200,0.3)]">
                    移动证书办理
                  </div>
                  <div className="mt-1 text-[12px] text-white/90">
                    在线管理 轻松使用
                  </div>
                </div>
              </button>
            </section>

            {/* 通知公告 Section */}
            <section className="mx-3 mb-4 rounded-[14px] bg-white px-4 pt-4 pb-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[16px] font-bold text-[#1f2329]">通知公告</h2>
                <button
                  type="button"
                  onClick={() => onNotice('已展示最新公告列表')}
                  className="inline-flex items-center text-[13px] text-[#86909c] hover:text-[#4e5969] cursor-pointer"
                >
                  更多
                  <ChevronRight className="w-4 h-4 -mr-1" />
                </button>
              </div>

              <div className="space-y-2.5">
                {ANNOUNCEMENTS.map((ann) => (
                  <button
                    key={ann.id}
                    type="button"
                    onClick={() => onNotice(ann.title)}
                    className="w-full rounded-[10px] bg-[#f4f6fa] px-3.5 py-3 text-left hover:bg-[#edf1f7] transition-colors cursor-pointer"
                  >
                    <div className="text-[13.5px] font-medium text-[#272e3b] leading-[1.5] line-clamp-2">
                      {ann.title}
                    </div>
                    <div className="mt-2 text-[11.5px] text-[#86909c] tabular-nums">
                      {ann.date}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : (
          /* Clean 个人空间 Tab */
          <div className="px-4 pt-12 pb-6">
            <div className="rounded-2xl bg-gradient-to-r from-[#2e67de] to-[#4a8ef3] px-5 py-6 text-white mb-4 flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-full bg-white/90 text-[#3478e5] flex items-center justify-center shrink-0">
                <User className="w-6 h-6" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[17px] font-bold">承宁</div>
                <div className="text-[12.5px] text-white/85 mt-0.5">
                  青海省公共资源交易平台用户
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white divide-y divide-[#eff1f5] px-4">
              <button
                type="button"
                onClick={onOpenCloudSign}
                className="w-full py-4 flex items-center justify-between text-[15px] text-[#1f2329] cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#ffd026] text-white flex items-center justify-center">
                    <PenTool className="w-4 h-4" />
                  </span>
                  云签章 / 标证通授权
                </span>
                <ChevronRight className="w-4 h-4 text-[#b8bec9]" />
              </button>
              <button
                type="button"
                onClick={() => onNotice('证书记录请通过「云签章」登录后查看')}
                className="w-full py-4 flex items-center justify-between text-[15px] text-[#1f2329] cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#e8f1ff] text-[#3478e5] flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </span>
                  我的数字证书
                </span>
                <ChevronRight className="w-4 h-4 text-[#b8bec9]" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Tab Bar matching screenshot */}
      <nav
        aria-label="底部导航"
        className="shrink-0 bg-white border-t border-[#e8ebf0] grid grid-cols-2 h-[54px] select-none"
      >
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
            activeTab === 'home' ? 'text-[#2e6fe6]' : 'text-[#4e5969]'
          }`}
        >
          <Home className={`w-[20px] h-[20px] ${activeTab === 'home' ? 'fill-[#2e6fe6]' : ''}`} />
          <span className="text-[11px] font-medium leading-none">首页</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
            activeTab === 'profile' ? 'text-[#2e6fe6]' : 'text-[#4e5969]'
          }`}
        >
          <User className="w-[20px] h-[20px]" />
          <span className="text-[11px] font-medium leading-none">个人空间</span>
        </button>
      </nav>
    </div>
  );
}
