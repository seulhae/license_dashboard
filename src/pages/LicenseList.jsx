import { useState } from 'react';
import { Search, Download, Plus } from 'lucide-react';
import LicenseTable    from '../components/table/LicenseTable';
import EditPanel       from '../components/modal/EditPanel';
import AddLicenseModal from '../components/modal/AddLicenseModal';
import { useLicenseData } from '../hooks/useLicenseData';
import { useAppContext }  from '../context/AppContext';

/* 상태 필터: 활성 / 비활성 */
const STATUS_OPTIONS = ['전체', '활성', '비활성'];

export default function LicenseList() {
  const { licenses } = useAppContext();

  const [showAddModal,   setShowAddModal]   = useState(false);
  const [editingLicense, setEditingLicense] = useState(null);
  const [localSearch,    setLocalSearch]    = useState('');
  const [statusFilter,   setStatusFilter]   = useState('전체');

  const {
    selectedIds,
    toggleSelect,
    toggleSelectAll,
    updateLicense,
    revokeLicense,
    bulkRevoke,
    addLicense,
  } = useLicenseData();

  /* 팀명 주입 + 로컬 필터 */
  const { teams } = useAppContext();
  const filtered = licenses
    .filter((l) => {
      const matchSearch = l.service.toLowerCase().includes(localSearch.toLowerCase());
      const matchStatus = statusFilter === '전체' || l.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .map((l) => ({
      ...l,
      teamName: teams.find((t) => t.id === l.teamId)?.name ?? '미지정',
    }));

  /* 상태별 통계 */
  const stats = {
    total:    licenses.length,
    active:   licenses.filter((l) => l.status === '활성').length,
    inactive: licenses.filter((l) => l.status === '비활성').length,
  };

  return (
    <div className="px-6 py-5 space-y-5">
      {/* 상태 통계 */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: '전체',   value: stats.total,    color: 'text-slate-700',  bg: 'bg-slate-100'  },
          { label: '활성',   value: stats.active,   color: 'text-green-700',  bg: 'bg-green-100'  },
          { label: '비활성', value: stats.inactive, color: 'text-red-700',    bg: 'bg-red-100'    },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className="bg-white rounded-xl px-5 py-4 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center`}>
              <span className={`text-lg font-bold ${color}`}>{value}</span>
            </div>
            <span className="text-sm font-medium text-slate-600">{label} 라이선스</span>
          </div>
        ))}
      </div>

      {/* 툴바 */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm px-5 py-3.5 flex items-center gap-3 flex-wrap">
        {/* 검색 */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="서비스명 검색..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-9 pr-4 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-52"
          />
        </div>

        {/* 상태 필터 탭 */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt}
              onClick={() => setStatusFilter(opt)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                statusFilter === opt
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
            <Download size={14} />
            내보내기
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition-colors"
          >
            <Plus size={14} />
            라이선스 추가
          </button>
        </div>
      </div>

      {/* 테이블 */}
      <LicenseTable
        licenses={filtered}
        selectedIds={selectedIds}
        onToggleSelect={toggleSelect}
        onToggleSelectAll={toggleSelectAll}
        onUpdate={updateLicense}
        onRevoke={revokeLicense}
        onEdit={setEditingLicense}
        onBulkRevoke={bulkRevoke}
      />

      {/* 모달 */}
      {showAddModal && (
        <AddLicenseModal
          onClose={() => setShowAddModal(false)}
          onAdd={(lic) => { addLicense(lic); setShowAddModal(false); }}
        />
      )}
      {editingLicense && (
        <EditPanel
          license={editingLicense}
          onClose={() => setEditingLicense(null)}
          onUpdate={(id, updates) => { updateLicense(id, updates); setEditingLicense(null); }}
        />
      )}
    </div>
  );
}
