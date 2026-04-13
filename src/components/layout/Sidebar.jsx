import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  List,
  CreditCard,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: '대시보드',    path: '/'         },
  { icon: List,            label: '라이선스 목록', path: '/licenses' },
  { icon: CreditCard,      label: '결제 관리',    path: '/billing'  },
  { icon: Users,           label: '팀/부서 관리',  path: '/teams'    },
  { icon: Settings,        label: '설정',         path: '/settings' },
];

export default function Sidebar() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <div
      className={`flex flex-col bg-slate-900 text-white flex-shrink-0 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-56'
      } min-h-screen`}
    >
      {/* 로고 */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-700 min-h-[65px]">
        {!collapsed && (
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">
              L
            </div>
            <span className="font-bold text-sm whitespace-nowrap">LicenseHub</span>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-sm font-bold mx-auto">
            L
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-400 hover:text-white transition-colors flex-shrink-0 ml-1"
          title={collapsed ? '메뉴 펼치기' : '메뉴 접기'}
        >
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </div>

      {/* 네비게이션 */}
      <nav className="flex-1 py-3">
        {NAV_ITEMS.map(({ icon: Icon, label, path }) => {
          const active = isActive(path);
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              title={collapsed ? label : undefined}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors cursor-pointer ${
                active
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && (
                <span className="whitespace-nowrap font-medium">{label}</span>
              )}
              {active && !collapsed && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-300 flex-shrink-0" />
              )}
            </button>
          );
        })}
      </nav>

      {/* 사용자 */}
      <div className="border-t border-slate-700 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-400 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
            관
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <div className="text-xs font-semibold truncate">관리자</div>
              <div className="text-xs text-slate-400 truncate">admin@company.com</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
