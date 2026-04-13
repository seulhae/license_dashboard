import { Search, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const PERIODS         = ['월별', '분기별'];
const PAYMENT_METHODS = ['전체', '법인카드', '세금계산서'];

export default function FilterBar({ filters, onFilterChange, searchQuery, onSearchChange }) {
  const { teams } = useAppContext();

  /* teamId 필터 변환: select value는 string이므로 'all' or Number */
  const handleTeamChange = (e) => {
    const val = e.target.value;
    onFilterChange({ teamId: val === 'all' ? 'all' : Number(val) });
  };

  return (
    <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center gap-4 flex-wrap flex-shrink-0">
      {/* 기간 필터 */}
      <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
        {PERIODS.map((period) => (
          <button
            key={period}
            onClick={() => onFilterChange({ period })}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors font-medium ${
              filters.period === period
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* 조직 필터 — teams 기반 동적 생성 */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-400 font-medium">조직</span>
        <select
          value={filters.teamId === 'all' ? 'all' : String(filters.teamId)}
          onChange={handleTeamChange}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
        >
          <option value="all">전체</option>
          {teams.map((t) => (
            <option key={t.id} value={String(t.id)}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      {/* 결제수단 필터 */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-400 font-medium">결제수단</span>
        <select
          value={filters.paymentMethod}
          onChange={(e) => onFilterChange({ paymentMethod: e.target.value })}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
        >
          {PAYMENT_METHODS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      {/* 검색 */}
      <div className="relative ml-auto">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="서비스명 검색..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 pr-8 py-1.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 w-52"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
