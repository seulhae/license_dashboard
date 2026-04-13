import { useState, useEffect } from 'react';
import { TrendingDown, Lightbulb } from 'lucide-react';
import FilterBar    from '../components/layout/FilterBar';
import KpiSection   from '../components/dashboard/KpiSection';
import CostChart    from '../components/dashboard/CostChart';
import DonutChart   from '../components/dashboard/DonutChart';
import PaymentWidget from '../components/dashboard/PaymentWidget';
import LicenseTable  from '../components/table/LicenseTable';
import AddLicenseModal from '../components/modal/AddLicenseModal';
import EditPanel       from '../components/modal/EditPanel';
import { useLicenseData, COST_TREND } from '../hooks/useLicenseData';
import { formatCurrency } from '../utils/formatCurrency';

export default function Dashboard() {
  const [showAddModal,    setShowAddModal]    = useState(false);
  const [editingLicense,  setEditingLicense]  = useState(null);

  const {
    filteredLicenses,
    kpiData,
    upcomingPayments,
    deptData,
    filters,
    setFilters,
    searchQuery,
    setSearchQuery,
    selectedIds,
    toggleSelect,
    toggleSelectAll,
    addLicense,
    updateLicense,
    revokeLicense,
    bulkRevoke,
  } = useLicenseData();

  /* Header의 "라이선스 추가" 버튼과 연결 */
  useEffect(() => {
    const handler = () => setShowAddModal(true);
    window.addEventListener('open-add-license-modal', handler);
    return () => window.removeEventListener('open-add-license-modal', handler);
  }, []);

  const handleFilterChange = (newFilter) =>
    setFilters((prev) => ({ ...prev, ...newFilter }));

  const estimatedSavings = kpiData.unused * 180000;

  return (
    <div className="flex flex-col">
      {/* 필터 바 */}
      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* 메인 콘텐츠 */}
      <div className="px-6 py-5 space-y-5">
        {/* 인사이트 배너 */}
        {kpiData.unused > 0 && (
          <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-5 py-3.5">
            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <Lightbulb size={16} className="text-amber-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-bold text-amber-800">비용 절감 인사이트</span>
                <span className="px-1.5 py-0.5 bg-amber-200 text-amber-800 text-xs font-bold rounded-full">
                  비활성 {kpiData.unused}건
                </span>
              </div>
              <p className="text-sm text-amber-700">
                비활성 라이선스 <strong>{kpiData.unused}개</strong>가 감지되었습니다.
                불필요한 구독을 정리하면 월{' '}
                <strong className="text-amber-900">{formatCurrency(estimatedSavings)}</strong>{' '}
                절감이 가능합니다.
              </p>
            </div>
            <TrendingDown size={18} className="text-amber-500 flex-shrink-0 mt-1" />
          </div>
        )}

        {/* KPI 카드 (4개) */}
        <KpiSection kpiData={kpiData} />

        {/* 차트 영역 */}
        <div className="grid grid-cols-12 gap-4" style={{ minHeight: '280px' }}>
          <div className="col-span-5">
            <CostChart data={COST_TREND} />
          </div>
          <div className="col-span-3">
            <DonutChart data={deptData} />
          </div>
          <div className="col-span-4">
            <PaymentWidget payments={upcomingPayments} />
          </div>
        </div>

        {/* 라이선스 테이블 */}
        <LicenseTable
          licenses={filteredLicenses}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onToggleSelectAll={toggleSelectAll}
          onUpdate={updateLicense}
          onRevoke={revokeLicense}
          onEdit={setEditingLicense}
          onBulkRevoke={bulkRevoke}
        />
      </div>

      {/* 모달: 추가 */}
      {showAddModal && (
        <AddLicenseModal
          onClose={() => setShowAddModal(false)}
          onAdd={(lic) => { addLicense(lic); setShowAddModal(false); }}
        />
      )}

      {/* 슬라이드 패널: 수정 */}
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
