import { useState, useMemo, useCallback } from 'react';
import { useAppContext } from '../context/AppContext';

/* ── 비용 추이 (정적 더미) ── */
export const COST_TREND = [
  { month: '10월', cost: 2100000, projected: 2150000 },
  { month: '11월', cost: 2350000, projected: 2300000 },
  { month: '12월', cost: 2480000, projected: 2400000 },
  { month: '1월',  cost: 2300000, projected: 2350000 },
  { month: '2월',  cost: 2650000, projected: 2600000 },
  { month: '3월',  cost: 2830000, projected: 2750000 },
];

const CHART_COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export const useLicenseData = () => {
  const { teams, licenses, addLicense, updateLicense, revokeLicense, bulkRevoke } =
    useAppContext();

  const [filters, setFilters] = useState({
    period: '월별',
    teamId: 'all',        // 'all' | number
    paymentMethod: '전체',  // '전체' | '법인카드' | '세금계산서'
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  /* ── 필터링 + 팀명 주입 ── */
  const filteredLicenses = useMemo(() => {
    return licenses
      .filter((l) => {
        const matchesTeam =
          filters.teamId === 'all' || l.teamId === filters.teamId;
        const matchesPayment =
          filters.paymentMethod === '전체' || l.paymentMethod === filters.paymentMethod;
        const matchesSearch = l.service
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        return matchesTeam && matchesPayment && matchesSearch;
      })
      .map((l) => ({
        ...l,
        teamName: teams.find((t) => t.id === l.teamId)?.name ?? '미지정',
      }));
  }, [licenses, teams, filters, searchQuery]);

  /* ── KPI (비활성 = 미사용) ── */
  const kpiData = useMemo(() => {
    const total = licenses.length;
    const unused = licenses.filter((l) => l.status === '비활성').length;
    const active = total - unused;
    const usageRate = total > 0 ? Math.round((active / total) * 100) : 0;
    const monthlyCost = licenses.reduce((s, l) => s + l.amount, 0);
    return { total, totalChange: 12, unused, usageRate, monthlyCost, monthlyChange: 8.3 };
  }, [licenses]);

  /* ── 결제 예정 (30일 이내) ── */
  const upcomingPayments = useMemo(() => {
    const today = new Date();
    return licenses
      .map((l) => ({
        id: l.id,
        service: l.service,
        logo: l.logo,
        amount: l.amount,
        nextPayment: l.nextBillingDate,
        daysUntil: Math.ceil(
          (new Date(l.nextBillingDate) - today) / (1000 * 60 * 60 * 24)
        ),
      }))
      .filter((p) => p.daysUntil <= 30)
      .sort((a, b) => a.daysUntil - b.daysUntil);
  }, [licenses]);

  /* ── 도넛 차트: 팀별 비용 (동적) ── */
  const deptData = useMemo(() => {
    return teams
      .map((team, i) => ({
        name: team.name,
        value: licenses
          .filter((l) => l.teamId === team.id)
          .reduce((s, l) => s + l.amount, 0),
        color: CHART_COLORS[i % CHART_COLORS.length],
      }))
      .filter((d) => d.value > 0);
  }, [teams, licenses]);

  /* ── 선택 관리 ── */
  const toggleSelect = useCallback((id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  }, []);

  const toggleSelectAll = useCallback(
    (items) => {
      if (selectedIds.length === items.length) setSelectedIds([]);
      else setSelectedIds(items.map((l) => l.id));
    },
    [selectedIds]
  );

  return {
    filteredLicenses,
    kpiData,
    upcomingPayments,
    deptData,
    filters,
    setFilters,
    searchQuery,
    setSearchQuery,
    selectedIds,
    setSelectedIds,
    toggleSelect,
    toggleSelectAll,
    addLicense,
    updateLicense,
    revokeLicense,
    bulkRevoke,
  };
};
