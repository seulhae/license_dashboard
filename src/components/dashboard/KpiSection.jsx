import { Package, AlertCircle, BarChart2, Wallet } from 'lucide-react';
import KpiCard from './KpiCard';
import { formatCurrency } from '../../utils/formatCurrency';

export default function KpiSection({ kpiData }) {
  const { total, totalChange, unused, usageRate, monthlyCost, monthlyChange } = kpiData;

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {/* 총 라이선스 */}
      <KpiCard
        title="총 라이선스"
        value={total}
        subtitle={`전월 대비 +${totalChange}건 증가`}
        trend={totalChange}
        icon={Package}
        iconBg="bg-indigo-500"
      />

      {/* 미사용 라이선스 (비활성 기준) */}
      <KpiCard
        title="미사용 라이선스"
        value={unused}
        subtitle="비활성 상태 · 비용 낭비 중"
        icon={AlertCircle}
        iconBg="bg-red-500"
        danger={unused > 0}
      />

      {/* 라이선스 사용률 */}
      <KpiCard
        title="라이선스 사용률"
        value={`${usageRate}%`}
        icon={BarChart2}
        iconBg={usageRate >= 80 ? 'bg-green-500' : 'bg-amber-500'}
        warning={usageRate < 80}
        showProgress
        progressValue={usageRate}
      />

      {/* 월 구독 비용 */}
      <KpiCard
        title="월 구독 비용"
        value={formatCurrency(monthlyCost)}
        subtitle={`전월 대비 +${monthlyChange}%`}
        trend={monthlyChange}
        icon={Wallet}
        iconBg="bg-violet-500"
      />
    </div>
  );
}
