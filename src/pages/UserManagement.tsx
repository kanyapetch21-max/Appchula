import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, UserRole } from '../types';
import { INITIAL_USERS } from '../data/initialData';
import { 
  Users, 
  Building, 
  ShieldCheck, 
  Key, 
  UserPlus, 
  Lock, 
  Trash2, 
  Check, 
  FileLock2, 
  AlertCircle,
  LogOut,
  Mail,
  UserCheck
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const UserManagement: React.FC = () => {
  const { currentUser, setCurrentRole } = useApp();

  const [members, setMembers] = useState<User[]>(INITIAL_USERS);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<UserRole>('manufacturer');
  const [newMemberTitle, setNewMemberTitle] = useState('เจ้าหน้าที่ฝ่ายควบคุมคุณภาพ (QA)');

  // Company Profile State
  const [companyName, setCompanyName] = useState('GreenPack Solutions Co., Ltd.');
  const [taxId, setTaxId] = useState('0105558123456');
  const [address, setAddress] = useState('88/3 หมู่ 3 นิคมอุตสาหกรรมมาบตาพุด ต.มาบตาพุด อ.เมือง จ.ระยอง 21150');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: `USR-${Date.now().toString().slice(-4)}`,
      name: newMemberName,
      email: newMemberEmail,
      role: newMemberRole,
      organization: companyName,
      organizationId: 'COMP-001',
      title: newMemberTitle
    };

    setMembers(prev => [...prev, newUser]);
    setShowAddMemberModal(false);
    setNewMemberName('');
    setNewMemberEmail('');
  };

  const handleSaveCompany = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                การจัดการบัญชีและองค์กร (Account & Organization Management)
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                Multi-Tenant Isolated
              </span>
            </div>
            <p className="text-xs text-slate-500">
              PAGE 10 — จัดการข้อมูลบริษัท สมาชิกในองค์กร กำหนดสิทธิ์ และระบบรักษาความลับของเอกสารภายใน
            </p>
          </div>
        </div>

        {/* Current Active Account Indicator */}
        <div className="flex items-center space-x-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold">
            {currentUser.name[0]}
          </div>
          <div>
            <div className="font-bold text-slate-900">{currentUser.name}</div>
            <div className="text-[10px] text-emerald-700 capitalize">
              สิทธิ์: {currentUser.role} • {currentUser.organization.slice(0, 16)}...
            </div>
          </div>
        </div>
      </div>

      <LegalDisclaimer compact={true} />

      {/* Security & Access Isolation Banner */}
      <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-start space-x-3 text-xs shadow-md">
        <FileLock2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-emerald-300">
            นโยบายการแบ่งแยกข้อมูลและการรักษาความลับ (Data Isolation & Access Control):
          </span>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            ระบบ GreenProof กำหนดให้ผู้ผลิตแต่ละบริษัทไม่สามารถเข้าถึงเอกสารภายใน เช่น สูตรการผลิต, ใบส่งของ, หรือราคาวัตถุดิบของบริษัทอื่นได้ ผู้ตรวจทานและผู้ดูแลระบบจะได้รับอนุญาตให้เข้าถึงเฉพาะเอกสารที่ยื่นเพื่อการตรวจทานเท่านั้น
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Company Profile (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
                <Building className="w-4 h-4 text-emerald-600" />
                <span>ข้อมูลบริษัทผู้ผลิต (Company Profile)</span>
              </h2>
              <p className="text-xs text-slate-400">ข้อมูลองค์กรและสถานที่ตั้งโรงงานที่ได้รับการรับรอง</p>
            </div>
            {savedSuccess && (
              <span className="text-xs font-bold text-emerald-600 flex items-center space-x-1">
                <Check className="w-3.5 h-3.5" />
                <span>บันทึกข้อมูลแล้ว</span>
              </span>
            )}
          </div>

          <form onSubmit={handleSaveCompany} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                ชื่อบริษัท / นิติบุคคล <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">เลขประจำตัวผู้เสียภาษีอากร</label>
                <input
                  type="text"
                  value={taxId}
                  onChange={e => setTaxId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">รหัสองค์กร (Organization ID)</label>
                <div className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-500">
                  COMP-001 (Verified Enterprise)
                </div>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">ที่ตั้งสำนักงานใหญ่ / โรงงานหลัก</label>
              <textarea
                rows={2}
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => alert('ฟังก์ชันขอรีเซ็ตรหัสผ่านถูกส่งไปยังอีเมลของผู้ดูแลระบบแล้ว')}
                className="text-xs text-slate-600 hover:text-slate-900 flex items-center space-x-1"
              >
                <Key className="w-3.5 h-3.5" />
                <span>เปลี่ยนรหัสผ่าน (Change Password)</span>
              </button>

              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors shadow-sm"
              >
                บันทึกการเปลี่ยนแปลง
              </button>
            </div>
          </form>
        </div>

        {/* Team Members & Roles (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">สมาชิกในระบบและบทบาท ({members.length})</h2>
              <p className="text-xs text-slate-400">กำหนดสิทธิ์และบทบาทหน้าที่</p>
            </div>
            <button
              onClick={() => setShowAddMemberModal(true)}
              className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 flex items-center space-x-1 text-xs font-semibold"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>เพิ่มผู้ใช้</span>
            </button>
          </div>

          <div className="space-y-3">
            {members.map(member => (
              <div 
                key={member.id} 
                className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
                  currentUser.id === member.id ? 'bg-emerald-50/60 border-emerald-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-slate-900 flex items-center space-x-1.5">
                    <span>{member.name}</span>
                    {currentUser.id === member.id && (
                      <span className="text-[9px] bg-emerald-600 text-white px-1.5 py-0.2 rounded font-mono font-bold">
                        YOU
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500">{member.title || member.role}</div>
                  <div className="text-[10px] text-slate-400 font-mono">{member.email}</div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-white border border-slate-200 text-slate-700">
                    {member.role}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <button
              onClick={() => alert('คำขอลบบัญชีตามข้อกำหนด PDPA ถูกส่งเข้าคิวพิจารณา')}
              className="text-rose-600 hover:underline flex items-center space-x-1 text-[11px]"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>ขอให้ลบบัญชี (Delete Account Request)</span>
            </button>
          </div>

        </div>

      </div>

      {/* Add Member Modal */}
      {showAddMemberModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">เพิ่มสมาชิกใหม่ในองค์กร</h3>
              <button 
                onClick={() => setShowAddMemberModal(false)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddMember} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">ชื่อ-นามสกุล</label>
                <input
                  type="text"
                  required
                  value={newMemberName}
                  onChange={e => setNewMemberName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">อีเมล</label>
                <input
                  type="email"
                  required
                  value={newMemberEmail}
                  onChange={e => setNewMemberEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ตำแหน่ง</label>
                <input
                  type="text"
                  required
                  value={newMemberTitle}
                  onChange={e => setNewMemberTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">กำหนดสิทธิ์ (Role)</label>
                <select
                  value={newMemberRole}
                  onChange={e => setNewMemberRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                >
                  <option value="manufacturer">Manufacturer (ลงทะเบียนสินค้า/ล็อต)</option>
                  <option value="verifier">Verifier (ผู้ตรวจทานหลักฐาน)</option>
                  <option value="admin">Administrator (ผู้ดูแลระบบ)</option>
                  <option value="consumer">Consumer (ผู้บริโภคทั่วไป)</option>
                </select>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddMemberModal(false)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
                >
                  บันทึกสมาชิก
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

