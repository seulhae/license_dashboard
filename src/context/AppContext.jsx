import { createContext, useContext, useState, useCallback, useMemo } from 'react';

export const AppContext = createContext(null);

/* ── 초기 팀 데이터 ── */
const INITIAL_TEAMS = [
  { id: 1, name: '기술팀' },
  { id: 2, name: '인사팀' },
  { id: 3, name: '디자인팀' },
];

/* ── 초기 라이선스 데이터 ── */
const INITIAL_LICENSES = [
  {
    id: 1, service: 'Slack', logo: '💬', teamId: 1,
    status: '활성', type: '비즈니스 플랜', paymentMethod: '법인카드',
    amount: 450000, nextBillingDate: '2026-04-15',
    totalLicenses: 50, activeUsers: 45,
    history: [{ date: '2026-03-15', change: '금액 변경: ₩420,000 → ₩450,000' }],
  },
  {
    id: 2, service: 'Notion', logo: '📝', teamId: 1,
    status: '활성', type: '팀 플랜', paymentMethod: '세금계산서',
    amount: 280000, nextBillingDate: '2026-04-20',
    totalLicenses: 50, activeUsers: 38, history: [],
  },
  {
    id: 3, service: 'Figma', logo: '🎨', teamId: 3,
    status: '비활성', type: '프로 플랜', paymentMethod: '법인카드',
    amount: 120000, nextBillingDate: '2026-04-25',
    totalLicenses: 20, activeUsers: 2, history: [],
  },
  {
    id: 4, service: 'GitHub', logo: '🐙', teamId: 1,
    status: '활성', type: '팀 플랜', paymentMethod: '법인카드',
    amount: 380000, nextBillingDate: '2026-05-01',
    totalLicenses: 35, activeUsers: 32, history: [],
  },
  {
    id: 5, service: 'Zoom', logo: '📹', teamId: 2,
    status: '비활성', type: '비즈니스 플랜', paymentMethod: '세금계산서',
    amount: 220000, nextBillingDate: '2026-05-10',
    totalLicenses: 30, activeUsers: 5, history: [],
  },
  {
    id: 6, service: 'Jira', logo: '📋', teamId: 1,
    status: '활성', type: '스탠다드 플랜', paymentMethod: '법인카드',
    amount: 350000, nextBillingDate: '2026-04-18',
    totalLicenses: 30, activeUsers: 28, history: [],
  },
  {
    id: 7, service: 'Confluence', logo: '📚', teamId: 2,
    status: '비활성', type: '스탠다드 플랜', paymentMethod: '세금계산서',
    amount: 180000, nextBillingDate: '2026-04-28',
    totalLicenses: 25, activeUsers: 3, history: [],
  },
  {
    id: 8, service: 'Salesforce', logo: '☁️', teamId: 2,
    status: '활성', type: '엔터프라이즈', paymentMethod: '법인카드',
    amount: 850000, nextBillingDate: '2026-05-15',
    totalLicenses: 15, activeUsers: 12, history: [],
  },
];

/* ── Provider ── */
export function AppProvider({ children }) {
  const [teams, setTeams] = useState(INITIAL_TEAMS);
  const [licenses, setLicenses] = useState(INITIAL_LICENSES);

  /* ── 팀 액션 ── */
  const addTeam = useCallback(
    (name) => {
      const trimmed = name.trim();
      if (!trimmed) return { success: false, error: '팀 이름을 입력해주세요.' };
      if (teams.some((t) => t.name === trimmed))
        return { success: false, error: '이미 존재하는 팀 이름입니다.' };
      setTeams((prev) => [...prev, { id: Date.now(), name: trimmed }]);
      return { success: true };
    },
    [teams]
  );

  const deleteTeam = useCallback(
    (id) => {
      setTeams((prev) => prev.filter((t) => t.id !== id));
      /* 소속 라이선스의 teamId를 null(미지정)로 초기화 */
      setLicenses((prev) =>
        prev.map((l) => (l.teamId === id ? { ...l, teamId: null } : l))
      );
      return { success: true };
    },
    []
  );

  /* ── 라이선스 액션 ── */
  const addLicense = useCallback((license) => {
    setLicenses((prev) => [
      ...prev,
      {
        ...license,
        id: Date.now(),
        activeUsers: 0,
        history: [{ date: new Date().toLocaleDateString('ko-KR'), change: '라이선스 추가됨' }],
      },
    ]);
  }, []);

  const updateLicense = useCallback((id, updates) => {
    setLicenses((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              ...updates,
              history: [
                {
                  date: new Date().toLocaleDateString('ko-KR'),
                  change: Object.entries(updates)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(', '),
                },
                ...l.history,
              ],
            }
          : l
      )
    );
  }, []);

  const revokeLicense = useCallback((id) => {
    setLicenses((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const bulkRevoke = useCallback((ids) => {
    setLicenses((prev) => prev.filter((l) => !ids.includes(l.id)));
  }, []);

  const value = useMemo(
    () => ({
      teams,
      licenses,
      addTeam,
      deleteTeam,
      addLicense,
      updateLicense,
      revokeLicense,
      bulkRevoke,
    }),
    [teams, licenses, addTeam, deleteTeam, addLicense, updateLicense, revokeLicense, bulkRevoke]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/* ── 커스텀 훅 ── */
export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext는 AppProvider 내부에서 사용해야 합니다.');
  return ctx;
};
