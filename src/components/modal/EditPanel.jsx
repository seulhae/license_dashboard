import { useState } from 'react';
import { X, Upload, Clock, Check } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

/* 상태: 활성 / 비활성 */
const STATUS_OPTIONS  = ['활성', '비활성'];
/* 결제수단: 법인카드 / 세금계산서 */
const PAYMENT_METHODS = ['법인카드', '세금계산서'];

export default function EditPanel({ license, onClose, onUpdate }) {
  const { teams } = useAppContext();

  const [form, setForm] = useState({
    teamId:          license.teamId,
    status:          license.status,
    type:            license.type,
    amount:          license.amount,
    nextBillingDate: license.nextBillingDate,
    paymentMethod:   license.paymentMethod,
    totalLicenses:   license.totalLicenses,
  });
  const [dragOver,     setDragOver]     = useState(false);
  const [attachments,  setAttachments]  = useState([]);
  const [saved,        setSaved]        = useState(false);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSave = () => {
    onUpdate(license.id, form);
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 800);
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    setAttachments((prev) => [...prev, ...files.map((f) => ({ name: f.name, size: f.size }))]);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    setAttachments((prev) => [...prev, ...files.map((f) => ({ name: f.name, size: f.size }))]);
  };

  const fmtSize = (b) => b < 1024 ? `${b}B` : b < 1048576 ? `${(b / 1024).toFixed(1)}KB` : `${(b / 1048576).toFixed(1)}MB`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white shadow-2xl flex flex-col h-full overflow-hidden">
        {/* 헤더 */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-xl">{license.logo}</div>
            <div>
              <h2 className="font-bold text-slate-800">{license.service}</h2>
              <p className="text-xs text-slate-400">상세 수정 패널</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* 콘텐츠 */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* 기본 정보 */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">기본 정보</h3>
            <div className="grid grid-cols-2 gap-3">
              {/* 소속 팀 */}
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">소속 팀</label>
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

              {/* 상태: 활성 / 비활성 */}
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">상태</label>
                <div className="flex gap-2">
                  {STATUS_OPTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => set('status', s)}
                      className={`flex-1 py-1.5 text-xs rounded-lg border font-medium transition-colors ${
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

              {/* 라이선스 유형 */}
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">라이선스 유형</label>
                <input
                  type="text"
                  value={form.type}
                  onChange={(e) => set('type', e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* 총 라이선스 수 */}
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">총 라이선스 수</label>
                <input
                  type="number"
                  min="1"
                  value={form.totalLicenses}
                  onChange={(e) => set('totalLicenses', parseInt(e.target.value) || 1)}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* 결제 정보 */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">결제 정보</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">월 금액 (₩)</label>
                <input
                  type="number"
                  value={form.amount}
                  onChange={(e) => set('amount', parseInt(e.target.value) || 0)}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">다음 결제일</label>
                <input
                  type="date"
                  value={form.nextBillingDate}
                  onChange={(e) => set('nextBillingDate', e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* 결제수단: 법인카드 / 세금계산서 */}
            <div className="mt-3">
              <label className="block text-xs font-medium text-slate-500 mb-1">결제 수단</label>
              <div className="flex gap-2">
                {PAYMENT_METHODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => set('paymentMethod', m)}
                    className={`flex-1 py-2 text-sm rounded-lg border font-medium transition-colors ${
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

          {/* 파일 업로드 */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">첨부 파일</h3>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleFileDrop}
              className={`border-2 border-dashed rounded-xl p-5 text-center transition-all ${
                dragOver ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Upload size={22} className={`mx-auto mb-2 ${dragOver ? 'text-indigo-400' : 'text-slate-300'}`} />
              <p className="text-xs text-slate-400 mb-1">파일을 드래그하거나</p>
              <label className="cursor-pointer">
                <span className="text-xs text-indigo-600 hover:underline font-medium">클릭하여 업로드</span>
                <input type="file" multiple className="hidden" onChange={handleFileInput} />
              </label>
            </div>
            {attachments.length > 0 && (
              <div className="mt-2 space-y-1.5">
                {attachments.map((f, i) => (
                  <div key={i} className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2">
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span>📎</span>
                      <span className="truncate">{f.name}</span>
                      <span className="text-slate-400 flex-shrink-0">({fmtSize(f.size)})</span>
                    </span>
                    <button
                      onClick={() => setAttachments((p) => p.filter((_, idx) => idx !== i))}
                      className="text-slate-300 hover:text-red-500 ml-2 flex-shrink-0 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 변경 이력 */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3 flex items-center gap-1.5">
              <Clock size={12} /> 변경 이력
            </h3>
            {license.history.length === 0 ? (
              <p className="text-xs text-slate-300 text-center py-4">변경 이력이 없습니다</p>
            ) : (
              <div className="space-y-2">
                {license.history.map((h, i) => (
                  <div key={i} className="flex gap-3 text-xs border-l-2 border-indigo-100 pl-3 py-1">
                    <div className="flex-shrink-0 text-slate-400 w-24">{h.date}</div>
                    <div className="text-slate-600 min-w-0 break-words">{h.change}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="px-6 py-4 border-t border-slate-100 flex gap-3 bg-slate-50 flex-shrink-0">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-sm text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-100 font-medium transition-colors"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className={`flex-1 py-2.5 text-sm rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
              saved ? 'bg-green-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {saved ? <><Check size={15} /> 저장됨</> : '저장'}
          </button>
        </div>
      </div>
    </div>
  );
}
