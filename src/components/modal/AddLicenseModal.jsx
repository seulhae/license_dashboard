import { useState } from 'react';
import { X, Search, Bell, Calendar } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const SUGGESTED_SERVICES = [
  { name: 'Slack',             logo: '💬' },
  { name: 'Notion',            logo: '📝' },
  { name: 'Figma',             logo: '🎨' },
  { name: 'GitHub',            logo: '🐙' },
  { name: 'Zoom',              logo: '📹' },
  { name: 'Jira',              logo: '📋' },
  { name: 'Google Workspace',  logo: '📧' },
  { name: 'Microsoft 365',     logo: '💼' },
  { name: 'Salesforce',        logo: '☁️' },
  { name: 'HubSpot',           logo: '🔶' },
  { name: 'Asana',             logo: '🎯' },
  { name: 'Linear',            logo: '⚡' },
];

/* 결제수단: 법인카드 / 세금계산서 */
const PAYMENT_METHODS = ['법인카드', '세금계산서'];
/* 상태: 활성 / 비활성 */
const STATUS_OPTIONS = ['활성', '비활성'];

export default function AddLicenseModal({ onClose, onAdd }) {
  const { teams } = useAppContext();

  const [search,   setSearch]   = useState('');
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({
    teamId:         teams[0]?.id ?? null,
    status:         '활성',
    type:           '',
    amount:         '',
    nextBillingDate:'',
    paymentCycle:   '월별',
    paymentMethod:  '법인카드',
    totalLicenses:  '10',
    notifyBefore:   true,
    notifyExpiry:   true,
  });

  const filtered = SUGGESTED_SERVICES.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selected) return;
    onAdd({
      service:        selected.name,
      logo:           selected.logo,
      teamId:         Number(form.teamId),
      status:         form.status,
      type:           form.type || '기본 플랜',
      amount:         parseInt(form.amount.replace(/[^0-9]/g, ''), 10) || 0,
      nextBillingDate:form.nextBillingDate || new Date().toISOString().slice(0, 10),
      totalLicenses:  parseInt(form.totalLicenses) || 10,
      paymentMethod:  form.paymentMethod,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden flex flex-col max-h-[90vh]">
        {/* 헤더 */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 flex-shrink-0">
          <div>
            <h2 className="font-bold text-slate-800 text-lg">라이선스 추가</h2>
            <p className="text-xs text-slate-400 mt-0.5">새 SaaS 구독을 등록합니다</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1">
          <div className="px-6 py-5 space-y-5">
            {/* 서비스 선택 */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">서비스 선택 *</label>
              <div className="relative mb-3">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="서비스명 검색..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="grid grid-cols-6 gap-2">
                {filtered.map((service) => (
                  <button
                    key={service.name}
                    type="button"
                    onClick={() => setSelected(service)}
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl border text-xs transition-all ${
                      selected?.name === service.name
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-500'
                    }`}
                  >
                    <span className="text-xl leading-none">{service.logo}</span>
                    <span className="truncate w-full text-center">{service.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
              {selected && (
                <p className="mt-2 text-xs text-indigo-600 font-medium">
                  {selected.logo} {selected.name} 선택됨
                </p>
              )}
            </div>

            {/* 팀 & 상태 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">소속 팀</label>
                <select
                  value={form.teamId ?? ''}
                  onChange={(e) => set('teamId', Number(e.target.value))}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {teams.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">상태</label>
                <div className="flex gap-2">
                  {STATUS_OPTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => set('status', s)}
                      className={`flex-1 py-2 text-sm rounded-lg border font-medium transition-colors ${
                        form.status === s
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 유형 & 라이선스 수 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">라이선스 유형</label>
                <input
                  type="text"
                  placeholder="예: 팀 플랜"
                  value={form.type}
                  onChange={(e) => set('type', e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">총 라이선스 수</label>
                <input
                  type="number"
                  min="1"
                  value={form.totalLicenses}
                  onChange={(e) => set('totalLicenses', e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* 금액 & 결제일 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">월 구독 금액</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">₩</span>
                  <input
                    type="text"
                    placeholder="0"
                    value={form.amount}
                    onChange={(e) => set('amount', e.target.value)}
                    className="w-full pl-7 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">다음 결제일</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="date"
                    value={form.nextBillingDate}
                    onChange={(e) => set('nextBillingDate', e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* 결제 주기 & 결제수단 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">결제 주기</label>
                <div className="flex gap-2">
                  {['월별', '연간'].map((cycle) => (
                    <button
                      key={cycle}
                      type="button"
                      onClick={() => set('paymentCycle', cycle)}
                      className={`flex-1 py-2 text-sm rounded-lg border font-medium transition-colors ${
                        form.paymentCycle === cycle
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      {cycle}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">결제 수단</label>
                <div className="flex gap-2">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => set('paymentMethod', m)}
                      className={`flex-1 py-2 text-xs rounded-lg border font-medium transition-colors ${
                        form.paymentMethod === m
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 알림 */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1">
                <Bell size={12} /> 알림 설정
              </label>
              <div className="space-y-2.5">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.notifyBefore}
                    onChange={(e) => set('notifyBefore', e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-slate-600">결제 7일 전 알림</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.notifyExpiry}
                    onChange={(e) => set('notifyExpiry', e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-slate-600">비활성 라이선스 감지 시 알림</span>
                </label>
              </div>
            </div>
          </div>

          {/* 하단 버튼 */}
          <div className="px-6 py-4 border-t border-slate-100 flex gap-3 bg-slate-50 flex-shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-sm text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-100 font-medium transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!selected}
              className="flex-1 py-2.5 text-sm bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed font-semibold transition-colors"
            >
              라이선스 추가
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
