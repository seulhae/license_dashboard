import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, Plus, X } from 'lucide-react';

/* ── 라우트별 페이지 메타 ── */
const PAGE_META = {
  '/':          { title: '라이선스 현황',  subtitle: '2026년 4월 기준 · 전체 SaaS 구독 현황' },
  '/licenses':  { title: '라이선스 목록',  subtitle: '등록된 전체 SaaS 라이선스 관리' },
  '/billing':   { title: '결제 관리',      subtitle: '구독 결제 내역 및 예정 현황' },
  '/teams':     { title: '팀/부서 관리',   subtitle: '조직별 라이선스 배분 및 관리' },
  '/settings':  { title: '설정',           subtitle: '알림·계정·권한 설정' },
};

/* ── 더미 알림 ── */
const DUMMY_NOTIFICATIONS = [
  { id: 1, icon: '💬', service: 'Slack',      message: '결제 예정일이 2일 남았습니다.',  dday: 'D-2',  urgent: true  },
  { id: 2, icon: '📋', service: 'Jira',       message: '결제 예정일이 5일 남았습니다.',  dday: 'D-5',  urgent: false },
  { id: 3, icon: '📝', service: 'Notion',     message: '결제 예정일이 7일 남았습니다.',  dday: 'D-7',  urgent: false },
  { id: 4, icon: '🎨', service: 'Figma',      message: '비활성 상태입니다. 검토 바랍니다.', dday: null, urgent: true  },
  { id: 5, icon: '📚', service: 'Confluence', message: '비활성 상태입니다. 검토 바랍니다.', dday: null, urgent: false },
];

export default function Header() {
  const location = useLocation();
  const navigate  = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dismissed, setDismissed] = useState([]);
  const dropdownRef = useRef(null);

  const meta        = PAGE_META[location.pathname] ?? PAGE_META['/'];
  const isDashboard = location.pathname === '/';

  const activeNotifications = DUMMY_NOTIFICATIONS.filter((n) => !dismissed.includes(n.id));

  /* 외부 클릭 시 닫기 */
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const dismiss = (id, e) => {
    e.stopPropagation();
    setDismissed((prev) => [...prev, id]);
  };

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between flex-shrink-0 z-10">
      {/* 페이지 제목 */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">{meta.title}</h1>
        <p className="text-sm text-slate-400 mt-0.5">{meta.subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* ── 알림 드롭다운 ── */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((p) => !p)}
            className={`relative p-2 rounded-lg transition-colors ${
              dropdownOpen
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
            title="알림"
          >
            <Bell size={20} />
            {activeNotifications.length > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5">
                {activeNotifications.length}
              </span>
            )}
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden z-50">
              {/* 드롭다운 헤더 */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
                <div className="flex items-center gap-2">
                  <Bell size={14} className="text-slate-500" />
                  <span className="text-sm font-semibold text-slate-700">알림</span>
                  {activeNotifications.length > 0 && (
                    <span className="px-1.5 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                      {activeNotifications.length}
                    </span>
                  )}
                </div>
                <button
                  onClick={() =>
                    setDismissed(DUMMY_NOTIFICATIONS.map((n) => n.id))
                  }
                  className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
                >
                  모두 읽음
                </button>
              </div>

              {/* 알림 목록 */}
              <div className="max-h-72 overflow-y-auto">
                {activeNotifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 text-slate-300">
                    <Bell size={28} className="mb-2" />
                    <p className="text-sm">새 알림이 없습니다</p>
                  </div>
                ) : (
                  activeNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`flex items-start gap-3 px-4 py-3 border-b border-slate-50 transition-colors ${
                        n.urgent ? 'bg-red-50' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="w-8 h-8 bg-white rounded-lg border border-slate-100 flex items-center justify-center text-sm flex-shrink-0 shadow-sm">
                        {n.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-xs font-semibold text-slate-700">
                            {n.service}
                          </span>
                          {n.dday && (
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                                n.urgent
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-amber-100 text-amber-700'
                              }`}
                            >
                              {n.dday}
                            </span>
                          )}
                          {!n.dday && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">
                              비활성
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">{n.message}</p>
                      </div>
                      <button
                        onClick={(e) => dismiss(n.id, e)}
                        className="text-slate-300 hover:text-slate-500 flex-shrink-0 transition-colors"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {activeNotifications.length > 0 && (
                <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50">
                  <button
                    onClick={() => { navigate('/billing'); setDropdownOpen(false); }}
                    className="text-xs text-indigo-600 hover:underline font-medium"
                  >
                    결제 관리에서 전체 보기 →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 라이선스 추가 버튼 (대시보드에서만) */}
        {isDashboard && (
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent('open-add-license-modal'))
            }
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
          >
            <Plus size={16} />
            라이선스 추가
          </button>
        )}
      </div>
    </header>
  );
}
