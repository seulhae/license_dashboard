import { Trash2, ChevronDown } from 'lucide-react';
import TableRow from './TableRow';

const COLUMNS = ['서비스명', '부서', '상태', '라이선스 유형', '금액', '다음 결제일', '액션'];

export default function LicenseTable({
  licenses,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onUpdate,
  onRevoke,
  onEdit,
  onBulkRevoke,
}) {
  const allSelected = licenses.length > 0 && selectedIds.length === licenses.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < licenses.length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      {/* 일괄 액션 바 */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between px-5 py-3 bg-indigo-50 border-b border-indigo-100">
          <span className="text-sm font-semibold text-indigo-700">
            {selectedIds.length}개 선택됨
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onBulkRevoke(selectedIds)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-lg hover:bg-red-700 transition-colors"
            >
              <Trash2 size={13} />
              일괄 회수
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="px-4 py-3 text-left w-10">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = someSelected;
                  }}
                  onChange={() => onToggleSelectAll(licenses)}
                  className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </th>
              {COLUMNS.map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap"
                >
                  <span className="flex items-center gap-1">
                    {col}
                    {['금액', '다음 결제일'].includes(col) && (
                      <ChevronDown size={12} className="text-slate-300" />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {licenses.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-16 text-center">
                  <div className="flex flex-col items-center text-slate-300">
                    <div className="text-4xl mb-3">📋</div>
                    <p className="text-sm font-medium text-slate-400">
                      표시할 라이선스가 없습니다
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      필터 조건을 변경하거나 새 라이선스를 추가하세요
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              licenses.map((license) => (
                <TableRow
                  key={license.id}
                  license={license}
                  selected={selectedIds.includes(license.id)}
                  onToggleSelect={onToggleSelect}
                  onUpdate={onUpdate}
                  onRevoke={onRevoke}
                  onEdit={onEdit}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 하단 정보 */}
      <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between bg-slate-50">
        <span className="text-xs text-slate-400">
          총{' '}
          <span className="font-semibold text-slate-600">{licenses.length}</span>개 라이선스
          · 금액/유형/결제일 셀 클릭 시 인라인 수정
        </span>
        <span className="text-xs text-slate-400">
          {selectedIds.length > 0 && `${selectedIds.length}개 선택됨`}
        </span>
      </div>
    </div>
  );
}
