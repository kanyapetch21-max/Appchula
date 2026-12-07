import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  PackagePlus, 
  Layers, 
  FileCheck2, 
  QrCode, 
  History, 
  Scale, 
  Bell, 
  Users, 
  RefreshCw,
  Sparkles,
  HelpCircle
} from 'lucide-react';

export const Sidebar: React.FC<{ mobileOpen?: boolean; onNavigate?: () => void }> = ({ mobileOpen = false, onNavigate }) => {
  const { activePage, setActivePage, currentUser, notifications } = useApp();

  const unreadAlerts = notifications.filter(n => !n.read).length;

  const navItems = [
    {
      id: 'dashboard',
      pageNumber: 'PAGE 1',
      label: 'Home & Dashboard',
      sublabel: 'หน้าหลักและภาพรวม',
      icon: LayoutDashboard,
      roles: ['manufacturer', 'verifier', 'admin']
    },
    {
      id: 'products',
      pageNumber: 'PAGE 2',
      label: 'Product Registration',
      sublabel: 'ลงทะเบียนผลิตภัณฑ์',
      icon: PackagePlus,
      roles: ['manufacturer', 'admin']
    },
    {
      id: 'batches',
      pageNumber: 'PAGE 3',
      label: 'Batch Tracking',
      sublabel: 'ติดตามการผลิตรายล็อต',
      icon: Layers,
      roles: ['manufacturer', 'verifier', 'admin']
    },
    {
      id: 'evidence',
      pageNumber: 'PAGE 4',
      label: 'Evidence Verification',
      sublabel: 'ศูนย์ตรวจทานหลักฐาน',
      icon: FileCheck2,
      roles: ['manufacturer', 'verifier', 'admin']
    },
    {
      id: 'passport',
      pageNumber: 'PAGE 5',
      label: 'QR Code & DPP Passport',
      sublabel: 'พาสปอร์ตสินค้าดิจิทัล',
      icon: QrCode,
      roles: ['consumer', 'manufacturer', 'verifier', 'admin']
    },
    {
      id: 'continuous',
      pageNumber: 'PAGE 6',
      label: 'Continuous Verification',
      sublabel: 'การติดตามสถานะต่อเนื่อง',
      icon: RefreshCw,
      roles: ['manufacturer', 'verifier', 'admin']
    },
    {
      id: 'transparency',
      pageNumber: 'PAGE 7',
      label: 'Transparency History',
      sublabel: 'ประวัติและ Audit Trail',
      icon: History,
      roles: ['manufacturer', 'verifier', 'admin', 'consumer']
    },
    {
      id: 'compliance',
      pageNumber: 'PAGE 8',
      label: 'Legal Compliance',
      sublabel: 'กฎหมายคุ้มครองผู้บริโภค',
      icon: Scale,
      roles: ['manufacturer', 'verifier', 'admin']
    },
    {
      id: 'notifications',
      pageNumber: 'PAGE 9',
      label: 'Alerts & Notifications',
      sublabel: 'การแจ้งเตือนและการเตือนภัย',
      icon: Bell,
      badge: unreadAlerts > 0 ? unreadAlerts : undefined,
      roles: ['manufacturer', 'verifier', 'admin']
    },
    {
      id: 'account',
      pageNumber: 'PAGE 10',
      label: 'Account & Users',
      sublabel: 'จัดการบัญชีและองค์กร',
      icon: Users,
      roles: ['manufacturer', 'admin']
    }
  ];

  // Filter items allowed for role or show with indicator
  const visibleItems = navItems.filter(item => item.roles.includes(currentUser.role));

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 flex flex-col h-screen transition-transform md:sticky md:top-16 md:z-auto md:h-[calc(100vh-4rem)] md:w-64 md:translate-x-0 select-none ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      
      {/* Role Indicator Banner */}
      <div className="p-3.5 mx-3 mt-3 rounded-xl bg-slate-50 border border-slate-200/80">
        <div className="text-[10px] font-bold tracking-wider uppercase text-slate-500 mb-0.5">
          กำลังทำงานในฐานะ (Current Role)
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-800 capitalize">
            {currentUser.role}
          </span>
          <span className="text-[10px] text-slate-500">
            ({currentUser.organization.slice(0, 14)}...)
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {visibleItems.map(item => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => { setActivePage(item.id); onNavigate?.(); }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all group ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 font-semibold'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center space-x-3 min-w-0">
                <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-emerald-600'}`} />
                <div className="min-w-0">
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xs truncate">{item.label}</span>
                  </div>
                  <div className={`text-[10px] truncate ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>
                    {item.pageNumber} • {item.sublabel}
                  </div>
                </div>
              </div>

              {item.badge !== undefined && (
                <span className={`px-1.5 py-0.5 text-[10px] rounded-full font-bold ${
                  isActive ? 'bg-white text-emerald-700' : 'bg-rose-500 text-white'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer System Info */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50 text-[11px] text-slate-500">
        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
          <span>GreenProof v1.0 MVP</span>
          <span className="font-mono text-emerald-600">Active Node</span>
        </div>
        <p className="text-[10px] leading-tight text-slate-500">
          From Certified Once to Continuous Evidence.
        </p>
      </div>

    </aside>
  );
};

