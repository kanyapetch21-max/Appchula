import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { 
  ShieldCheck, 
  Bell, 
  RotateCcw, 
  UserCheck, 
  Building2, 
  QrCode, 
  Check, 
  ExternalLink 
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentUser, 
    setCurrentRole, 
    notifications, 
    setActivePage, 
    resetAllData 
  } = useApp();

  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const rolesList: { role: UserRole; title: string; desc: string; badge: string; color: string }[] = [
    { 
      role: 'consumer', 
      title: 'Consumer (ผู้บริโภค)', 
      desc: 'สแกน QR Code ดูข้อมูล Passport ไม่ต้องล็อกอิน', 
      badge: 'Public',
      color: 'bg-blue-100 text-blue-800 border-blue-300' 
    },
    { 
      role: 'manufacturer', 
      title: 'Manufacturer (ผู้ผลิต)', 
      desc: 'ลงทะเบียนสินค้า, ล็อตการผลิต, บันทึกวัตถุดิบ', 
      badge: 'Creator',
      color: 'bg-emerald-100 text-emerald-800 border-emerald-300' 
    },
    { 
      role: 'verifier', 
      title: 'Verifier (ผู้ตรวจทาน)', 
      desc: 'ตรวจทานเอกสาร, เช็กความสอดคล้อง, บันทึกผล', 
      badge: 'Auditor',
      color: 'bg-purple-100 text-purple-800 border-purple-300' 
    },
    { 
      role: 'admin', 
      title: 'Administrator (ผู้ดูแลระบบ)', 
      desc: 'จัดการสิทธิ์, กฎการตรวจทาน, ฐานข้อมูลกฎหมาย', 
      badge: 'System',
      color: 'bg-amber-100 text-amber-800 border-amber-300' 
    },
  ];

  const handleRoleSelect = (role: UserRole) => {
    setCurrentRole(role);
    setRoleMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => setActivePage('dashboard')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                  GREENPROOF
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                  BEYOND CERTIFICATION
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Digital Environmental Product Passport & Continuous Verification Platform
              </p>
            </div>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center space-x-3">
            
            {/* Consumer Quick View Pill */}
            <button
              onClick={() => {
                setCurrentRole('consumer');
                setActivePage('passport');
              }}
              className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>โหมดสแกน QR ของผู้บริโภค</span>
            </button>

            {/* Notification Bell */}
            <button
              onClick={() => setActivePage('notifications')}
              className="relative p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="การแจ้งเตือนและข้อตรวจพบ"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-sm animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-all text-left shadow-sm"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs uppercase shadow-sm">
                  {currentUser.role[0]}
                </div>
                <div className="hidden sm:block">
                  <div className="text-xs font-semibold text-slate-900 flex items-center space-x-1">
                    <span>{currentUser.name}</span>
                  </div>
                  <div className="text-[10px] text-emerald-600 font-medium capitalize">
                    {currentUser.role} • {currentUser.organization.slice(0, 18)}...
                  </div>
                </div>
                <UserCheck className="w-4 h-4 text-slate-400" />
              </button>

              {/* Dropdown Menu */}
              {roleMenuOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white shadow-2xl border border-slate-100 p-2 z-50">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <p className="text-xs font-semibold text-slate-900">สลับประเภทผู้ใช้งาน (Role Switcher)</p>
                    <p className="text-[11px] text-slate-500">จำลองมุมมองและสิทธิ์การใช้งาน 4 ประเภทตามโจทย์</p>
                  </div>
                  <div className="space-y-1">
                    {rolesList.map(r => (
                      <button
                        key={r.role}
                        onClick={() => handleRoleSelect(r.role)}
                        className={`w-full text-left p-2.5 rounded-xl flex items-start justify-between transition-colors ${
                          currentUser.role === r.role ? 'bg-emerald-50/80 border border-emerald-200' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-bold text-slate-900">{r.title}</span>
                            <span className={`text-[10px] px-1.5 py-0.2 rounded border font-semibold ${r.color}`}>
                              {r.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">{r.desc}</p>
                        </div>
                        {currentUser.role === r.role && (
                          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Reset Demo Button */}
            <button
              onClick={() => {
                if (window.confirm('คุณต้องการรีเซ็ตข้อมูลตัวอย่างทั้งหมดกลับสู่ค่าเริ่มต้นหรือไม่?')) {
                  resetAllData();
                }
              }}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              title="รีเซ็ตข้อมูลสาธิต"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};

