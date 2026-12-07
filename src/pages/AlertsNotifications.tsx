import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bell, 
  AlertTriangle, 
  Clock, 
  Layers, 
  FileText, 
  CheckCircle2, 
  RefreshCw, 
  Filter, 
  Check, 
  ArrowRight,
  AlertOctagon,
  MessageSquare
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const AlertsNotifications: React.FC = () => {
  const { 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead, 
    setActivePage, 
    setSelectedBatchId 
  } = useApp();

  const [filterType, setFilterType] = useState<string>('all');

  const filteredNotifs = notifications.filter(n => {
    if (filterType === 'all') return true;
    if (filterType === 'unread') return !n.read;
    return n.type === filterType;
  });

  const handleNotificationClick = (n: any) => {
    markNotificationRead(n.id);
    if (n.targetId && n.targetId.startsWith('BATCH-')) {
      setSelectedBatchId(n.targetId);
    }
    if (n.targetPage) {
      setActivePage(n.targetPage);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'claim_mismatch':
        return <AlertTriangle className="w-5 h-5 text-rose-600" />;
      case 'allocation_conflict':
        return <AlertOctagon className="w-5 h-5 text-rose-600" />;
      case 'cert_expiring':
        return <Clock className="w-5 h-5 text-amber-500" />;
      case 'reverification_due':
        return <RefreshCw className="w-5 h-5 text-cyan-600" />;
      case 'doc_requested':
        return <MessageSquare className="w-5 h-5 text-amber-600" />;
      default:
        return <Bell className="w-5 h-5 text-emerald-600" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
            <Bell className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                ศูนย์การแจ้งเตือนและการเตือนภัย (Alerts & Notifications Hub)
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800">
                Action Required
              </span>
            </div>
            <p className="text-xs text-slate-500">
              PAGE 9 — แจ้งเตือนสัดส่วนไม่ตรง, ใบรับรองใกล้หมดอายุ, ใช้วัตถุดิบซ้ำ, และคำขอเอกสารเพิ่มเติม
            </p>
          </div>
        </div>

        <button
          onClick={markAllNotificationsRead}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition-colors"
        >
          <Check className="w-4 h-4" />
          <span>ทำเครื่องหมายว่าอ่านทั้งหมดแล้ว</span>
        </button>
      </div>

      <LegalDisclaimer compact={true} />

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setFilterType('all')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
            filterType === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          ทั้งหมด ({notifications.length})
        </button>
        <button
          onClick={() => setFilterType('unread')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
            filterType === 'unread' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          ยังไม่ได้อ่าน ({notifications.filter(n => !n.read).length})
        </button>
        <button
          onClick={() => setFilterType('claim_mismatch')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
            filterType === 'claim_mismatch' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50'
          }`}
        >
          Claim–Batch Mismatch
        </button>
        <button
          onClick={() => setFilterType('allocation_conflict')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
            filterType === 'allocation_conflict' ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-purple-700 border-purple-200 hover:bg-purple-50'
          }`}
        >
          Material Conflict
        </button>
        <button
          onClick={() => setFilterType('cert_expiring')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
            filterType === 'cert_expiring' ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-amber-700 border-amber-200 hover:bg-amber-50'
          }`}
        >
          Certificate Expiry
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        {filteredNotifs.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">
            ไม่มีรายการแจ้งเตือนตามเงื่อนไขที่เลือก
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredNotifs.map(notif => (
              <div
                key={notif.id}
                onClick={() => handleNotificationClick(notif)}
                className={`p-4 flex items-start justify-between cursor-pointer transition-colors group ${
                  notif.read ? 'bg-white hover:bg-slate-50/80' : 'bg-rose-50/30 hover:bg-rose-50/60 font-medium'
                }`}
              >
                <div className="flex items-start space-x-3.5">
                  <div className="p-2 rounded-xl bg-white shadow-sm border border-slate-200/80 flex-shrink-0 group-hover:scale-105 transition-transform">
                    {getIcon(notif.type)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-900">{notif.title}</span>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                      {notif.message}
                    </p>
                    <span className="text-[10px] text-slate-400 block pt-0.5">
                      {new Date(notif.timestamp).toLocaleString('th-TH')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs text-emerald-600 font-semibold group-hover:translate-x-1 transition-transform flex-shrink-0">
                  <span className="hidden sm:inline">เปิดดูรายการ</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

