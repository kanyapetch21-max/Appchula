import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

interface LegalDisclaimerProps {
  compact?: boolean;
}

export const LegalDisclaimer: React.FC<LegalDisclaimerProps> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-xs text-amber-800 flex items-center space-x-2">
        <Info className="w-4 h-4 text-amber-600 flex-shrink-0" />
        <span>
          <strong>ข้อจำกัดความรับผิดชอบ:</strong> GreenProof เป็นแพลตฟอร์มติดตามหลักฐานดิจิทัล มิใช่หน่วยงานออกใบรับรองของรัฐ และไม่ตัดสินความผิดทางกฎหมาย
        </span>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 rounded-r-xl p-4 my-4 shadow-sm">
      <div className="flex items-start space-x-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <p className="font-semibold text-sm text-amber-950 mb-1">
            ข้อความชี้แจงสถานะและข้อจำกัดความรับผิดชอบ (GreenProof Statutory Disclaimer)
          </p>
          <ul className="list-disc pl-4 space-y-1 text-amber-800">
            <li>
              <strong>การแยกสถานะ:</strong> ผลการตรวจทานหลักฐานของ GreenProof เป็นกระบวนการตรวจสอบความสอดคล้องของเอกสารภายในระบบ โดยต้องแยกออกจากสถานะใบรับรองอย่างเป็นทางการของหน่วยงานผู้รับรองหรือหน่วยงานราชการ
            </li>
            <li>
              <strong>ไม่มีผลทางคดี:</strong> ระบบตรวจจับความผิดปกติอัตโนมัติ (Automated Verification Rules) มีไว้เพื่อช่วยผู้ประกอบการเฝ้าระวังความเสี่ยงเท่านั้น ห้ามสรุปอัตโนมัติว่าผู้ผลิตกระทำผิดกฎหมาย
            </li>
            <li>
              <strong>พระราชบัญญัติคุ้มครองผู้บริโภค พ.ศ. 2522:</strong> แพลตฟอร์มนี้ช่วยจัดเตรียมสำรับหลักฐาน (Evidence Package) และข้อมูลสำหรับการขอความเห็นตามมาตรา 29 เท่านั้น มิได้ทำหน้าที่อนุมัติคำโฆษณาแทนคณะกรรมการว่าด้วยการโฆษณา
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

