import { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

/* ── 상태: 활성 / 비활성 ── */
const STATUS_CONFIG = {
  '활성':  { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500'  },
  '비활성': { bg: 'bg-red-100',   text: 'text-red-700',   dot: 'bg-red-500'    },
};

const TEAM_TAG_COLORS = [
  'bg-indigo-100 text-indigo-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-700',
  'bg-violet-100 text-violet-700',
  'bg-cyan-100 text-cyan-700',
];

/* ── 인라인 입력 컴포넌트 ── */
function InlineInput({ value, onChange, onSave, onCancel, type = 'text', className = '' }) {
  return (
    <div className="flex items-center gap-1">
      <input
        autoFocus
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSave();
          if (e.key === 'Escape') onCancel();
        }}
        className={`text-sm border border-indigo-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 ${className}`}
      />
      <button onClick={onSave}   className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors" title="저장 (Enter)"><Check size={13} /></button>
      <button onClick={onCancel} className="p-1 text-red-500  hover:bg-red-50  rounded transition-colors" title="취소 (Esc)"><X size={13} /></button>
    </div>
  );
}

export default function TableRow({ license, selected, onToggleSelect, onUpdate, onRevoke, onEdit }) {
  const [editingField, setEditingField] = useState(null);
  const [editValue,    setEditValue]    = useState('');
  const [showRevoke,   setShowRevoke]   = useState(false);

  const statusCfg = STATUS_CONFIG[license.status] ?? STATUS_CONFIG['비활성'];

  const startEdit = (field, current) => { setEditingField(field); setEditValue(String(current)); };
  const cancelEdit = () => setEditingField(null);
  const saveEdit = () => {
    if (!editingField) return;
    const updates = {};
    if (editingField === 'amount') {
      updates.amount = parseInt(editValue.replace(/[^0-9]/g, ''), 10) || license.amount;
    } else {
      updates[editingField] = editValue;
    }
    onUpdate(license.id, updates);
    setEditingField(null);
  };

  /* 팀 태그 색상: teamId 기반 순환 */
  const tagColor = TEAM_TAG_COLORS[(license.teamId ?? 0) % TEAM_TAG_COLORS.length];

  return (
    <>
      <tr className={`border-b border-slate-100 transition-colors ${selected ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}>
        {/* 체크박스 */}
        <td className="px-4 py-3">
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onToggleSelect(license.id)}
            className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
          />
        </td>

        {/* 서비스명 */}
        <td className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">
              {license.logo}
            </div>
            <span className="font-semibold text-slate-800 text-sm">{license.service}</span>
          </div>
        </td>

        {/* 부서 (팀명) */}
        <td className="px-4 py-3">
          <span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${tagColor}`}>
            {license.teamName}
          </span>
        </td>

        {/* 상태: 활성 / 비활성 */}
        <td className="px-4 py-3">
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusCfg.bg} ${statusCfg.text}`}>
            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusCfg.dot}`} />
            {license.status}
          </div>
        </td>

        {/* 라이선스 유형 — 인라인 수정 */}
        <td className="px-4 py-3">
          {editingField === 'type' ? (
            <InlineInput value={editValue} onChange={setEditValue} onSave={saveEdit} onCancel={cancelEdit} className="w-32" />
          ) : (
            <span
              onClick={() => startEdit('type', license.type)}
              className="text-sm text-slate-600 cursor-pointer hover:text-indigo-600 hover:underline underline-offset-2"
              title="클릭하여 수정"
            >
              {license.type}
            </span>
          )}
        </td>

        {/* 금액 — 인라인 수정 */}
        <td className="px-4 py-3">
          {editingField === 'amount' ? (
            <InlineInput value={editValue} onChange={setEditValue} onSave={saveEdit} onCancel={cancelEdit} className="w-28" />
          ) : (
            <span
              onClick={() => startEdit('amount', license.amount)}
              className="text-sm font-semibold text-slate-800 cursor-pointer hover:text-indigo-600 hover:underline underline-offset-2"
              title="클릭하여 수정"
            >
              {formatCurrency(license.amount)}
            </span>
          )}
        </td>

        {/* 다음 결제일 — 인라인 수정 */}
        <td className="px-4 py-3">
          {editingField === 'nextBillingDate' ? (
            <InlineInput type="date" value={editValue} onChange={setEditValue} onSave={saveEdit} onCancel={cancelEdit} className="w-36" />
          ) : (
            <span
              onClick={() => startEdit('nextBillingDate', license.nextBillingDate)}
              className="text-sm text-slate-600 cursor-pointer hover:text-indigo-600 hover:underline underline-offset-2"
              title="클릭하여 수정"
            >
              {license.nextBillingDate}
            </span>
          )}
        </td>

        {/* 액션 */}
        <td className="px-4 py-3">
          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(license)}
              className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="상세 수정"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => setShowRevoke(true)}
              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="라이선스 회수"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </td>
      </tr>

      {/* 회수 확인 모달 */}
      {showRevoke && (
        <tr>
          <td colSpan={8} className="p-0">
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <div className="bg-white rounded-2xl p-6 shadow-2xl w-96 mx-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Trash2 size={22} className="text-red-600" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg text-center mb-1">라이선스 회수</h3>
                <p className="text-slate-500 text-sm text-center mb-1">
                  <span className="font-semibold text-slate-700">{license.service}</span> 라이선스를 회수하시겠습니까?
                </p>
                <p className="text-slate-400 text-xs text-center mb-6">이 작업은 되돌릴 수 없습니다.</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowRevoke(false)}
                    className="flex-1 py-2.5 text-sm border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 font-medium transition-colors"
                  >
                    취소
                  </button>
                  <button
                    onClick={() => { onRevoke(license.id); setShowRevoke(false); }}
                    className="flex-1 py-2.5 text-sm bg-red-600 text-white rounded-xl hover:bg-red-700 font-medium transition-colors"
                  >
                    회수 확인
                  </button>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
