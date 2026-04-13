import { CreditCard, TrendingUp, Calendar, CheckCircle, Clock } from 'lucide-react';
import { formatCurrency, getDday } from '../utils/formatCurrency';

/* 결제수단: 법인카드 / 세금계산서 */
const BILLING_HISTORY = [
  { id: 1, service: 'Slack',      logo: '💬', amount: 450000, date: '2026-03-15', method: '법인카드',   status: '완료' },
  { id: 2, service: 'GitHub',     logo: '🐙', amount: 380000, date: '2026-03-01', method: '법인카드',   status: '완료' },
  { id: 3, service: 'Notion',     logo: '📝', amount: 280000, date: '2026-03-20', method: '세금계산서', status: '완료' },
  { id: 4, service: 'Jira',       logo: '📋', amount: 350000, date: '2026-03-18', method: '법인카드',   status: '완료' },
  { id: 5, service: 'Salesforce', logo: '☁️', amount: 850000, date: '2026-03-15', method: '법인카드',   status: '완료' },
  { id: 6, service: 'Zoom',       logo: '📹', amount: 220000, date: '2026-03-10', method: '세금계산서', status: '완료' },
  { id: 7, service: 'Figma',      logo: '🎨', amount: 120000, date: '2026-03-25', method: '법인카드',   status: '완료' },
  { id: 8, service: 'Confluence', logo: '📚', amount: 180000, date: '2026-03-28', method: '세금계산서', status: '완료' },
];

const UPCOMING = [
  { id: 1, service: 'Slack',      logo: '💬', amount: 450000, date: '2026-04-15', method: '법인카드'   },
  { id: 2, service: 'Jira',       logo: '📋', amount: 350000, date: '2026-04-18', method: '법인카드'   },
  { id: 3, service: 'Notion',     logo: '📝', amount: 280000, date: '2026-04-20', method: '세금계산서' },
  { id: 4, service: 'Figma',      logo: '🎨', amount: 120000, date: '2026-04-25', method: '법인카드'   },
  { id: 5, service: 'Confluence', logo: '📚', amount: 180000, date: '2026-04-28', method: '세금계산서' },
];

const totalPaid     = BILLING_HISTORY.reduce((s, b) => s + b.amount, 0);
const totalUpcoming = UPCOMING.reduce((s, u) => s + u.amount, 0);

export default function Billing() {
  return (
    <div className="px-6 py-5 space-y-5">
      {/* KPI */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: CheckCircle, label: '이번 달 결제 완료', value: formatCurrency(totalPaid),    bg: 'bg-green-500'  },
          { icon: Clock,       label: '이번 달 결제 예정', value: formatCurrency(totalUpcoming), bg: 'bg-indigo-500' },
          { icon: TrendingUp,  label: '전월 대비 증감',    value: '+8.3%',                       bg: 'bg-amber-500'  },
        ].map(({ icon: Icon, label, value, bg }) => (
          <div key={label} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
              <Icon size={20} className="text-white" />
            </div>
            <div>
              <div className="text-xl font-bold text-slate-800">{value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* 결제 예정 */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
            <Calendar size={16} className="text-indigo-500" />
            <h2 className="font-semibold text-slate-800">이번 달 결제 예정</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {UPCOMING.map((item) => {
              const dday = getDday(item.date);
              const days = Math.ceil((new Date(item.date) - new Date()) / 86400000);
              return (
                <div key={item.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.logo}</span>
                    <div>
                      <div className="text-sm font-semibold text-slate-700">{item.service}</div>
                      <div className="text-xs text-slate-400">{item.date} · {item.method}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-800">{formatCurrency(item.amount)}</div>
                    <div className={`text-xs font-bold ${days <= 7 ? 'text-red-500' : days <= 14 ? 'text-amber-500' : 'text-slate-400'}`}>
                      {dday}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-between text-xs">
            <span className="text-slate-500">합계</span>
            <span className="font-bold text-slate-700">{formatCurrency(totalUpcoming)}</span>
          </div>
        </div>

        {/* 결제 내역 */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
            <CreditCard size={16} className="text-green-500" />
            <h2 className="font-semibold text-slate-800">지난달 결제 내역</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {BILLING_HISTORY.map((item) => (
              <div key={item.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{item.logo}</span>
                  <div>
                    <div className="text-sm font-semibold text-slate-700">{item.service}</div>
                    <div className="text-xs text-slate-400">{item.date} · {item.method}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-slate-800">{formatCurrency(item.amount)}</div>
                  <div className="flex items-center gap-1 justify-end mt-0.5">
                    <CheckCircle size={10} className="text-green-500" />
                    <span className="text-xs text-green-600 font-medium">{item.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-between text-xs">
            <span className="text-slate-500">합계</span>
            <span className="font-bold text-slate-700">{formatCurrency(totalPaid)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
