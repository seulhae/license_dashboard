import { useState } from 'react';
import { Bell, Shield, User, CreditCard, Save, Check } from 'lucide-react';

function SectionCard({ icon: Icon, title, children }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100 bg-slate-50">
        <Icon size={16} className="text-indigo-500" />
        <h2 className="font-semibold text-slate-700 text-sm">{title}</h2>
      </div>
      <div className="px-6 py-5 space-y-4">{children}</div>
    </div>
  );
}

function Toggle({ label, desc, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-1">
      <div>
        <div className="text-sm font-medium text-slate-700">{label}</div>
        {desc && <div className="text-xs text-slate-400 mt-0.5">{desc}</div>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${checked ? 'bg-indigo-500' : 'bg-slate-200'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </button>
    </div>
  );
}

function Field({ label, type = 'text', defaultValue, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
        {label}
      </label>
      <input
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700"
      />
    </div>
  );
}

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    paymentBefore7:  true,
    paymentBefore3:  true,
    inactiveLicense: true,
    weeklyReport:    false,
    monthlyReport:   true,
  });
  const [security, setSecurity] = useState({
    twoFactor:  false,
    sessionLog: true,
  });

  const toggleNotif  = (key) => (val) => setNotifications((p) => ({ ...p, [key]: val }));
  const toggleSec    = (key) => (val) => setSecurity((p) => ({ ...p, [key]: val }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="px-6 py-5 space-y-5 max-w-2xl">
      {/* 계정 정보 */}
      <SectionCard icon={User} title="계정 정보">
        <div className="grid grid-cols-2 gap-4">
          <Field label="이름"   defaultValue="관리자" />
          <Field label="이메일" type="email" defaultValue="admin@company.com" />
          <Field label="회사명" defaultValue="주식회사 테크" />
          <Field label="부서"   defaultValue="IT운영팀" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">권한 수준</label>
          <div className="flex gap-2">
            {['관리자', '경영진', '일반 사용자'].map((role) => (
              <button
                key={role}
                className={`px-4 py-2 text-sm rounded-lg border font-medium transition-colors ${
                  role === '관리자'
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 text-slate-500 hover:border-slate-300'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>
      </SectionCard>

      {/* 알림 설정 */}
      <SectionCard icon={Bell} title="알림 설정">
        <Toggle
          label="결제 7일 전 알림"
          desc="구독 결제 예정일 7일 전에 이메일로 알립니다"
          checked={notifications.paymentBefore7}
          onChange={toggleNotif('paymentBefore7')}
        />
        <Toggle
          label="결제 3일 전 알림"
          desc="구독 결제 예정일 3일 전에 이메일 + 앱 푸시로 알립니다"
          checked={notifications.paymentBefore3}
          onChange={toggleNotif('paymentBefore3')}
        />
        <Toggle
          label="비활성 라이선스 감지 알림"
          desc="비활성 상태 라이선스 발생 시 알립니다"
          checked={notifications.inactiveLicense}
          onChange={toggleNotif('inactiveLicense')}
        />
        <Toggle
          label="주간 리포트"
          desc="매주 월요일 오전 9시에 주간 요약 리포트를 전송합니다"
          checked={notifications.weeklyReport}
          onChange={toggleNotif('weeklyReport')}
        />
        <Toggle
          label="월간 리포트"
          desc="매월 1일에 월간 비용 분석 리포트를 전송합니다"
          checked={notifications.monthlyReport}
          onChange={toggleNotif('monthlyReport')}
        />
      </SectionCard>

      {/* 보안 설정 */}
      <SectionCard icon={Shield} title="보안 설정">
        <Toggle
          label="2단계 인증 (2FA)"
          desc="로그인 시 추가 인증 단계를 요구합니다"
          checked={security.twoFactor}
          onChange={toggleSec('twoFactor')}
        />
        <Toggle
          label="세션 로그 기록"
          desc="관리자 접속 이력을 30일간 보관합니다"
          checked={security.sessionLog}
          onChange={toggleSec('sessionLog')}
        />
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">세션 만료 시간</label>
          <select className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-48">
            <option>1시간</option>
            <option>4시간</option>
            <option defaultValue>8시간</option>
            <option>24시간</option>
          </select>
        </div>
      </SectionCard>

      {/* 결제 수단 (법인카드 / 세금계산서) */}
      <SectionCard icon={CreditCard} title="결제 수단">
        <div className="space-y-3">
          {[
            { label: '법인카드',   detail: '****  ****  ****  1234',    badge: '기본' },
            { label: '세금계산서', detail: '사업자번호: 123-45-67890', badge: null  },
          ].map(({ label, detail, badge }) => (
            <div
              key={label}
              className="flex items-center justify-between p-3.5 border border-slate-200 rounded-xl hover:border-indigo-200 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center">
                  <CreditCard size={16} className="text-slate-500" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    {label}
                    {badge && (
                      <span className="px-1.5 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-bold rounded">
                        {badge}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-400">{detail}</div>
                </div>
              </div>
              <button className="text-xs text-slate-400 hover:text-red-500 transition-colors">삭제</button>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* 저장 */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            saved ? 'bg-green-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? '저장 완료!' : '변경사항 저장'}
        </button>
      </div>
    </div>
  );
}
