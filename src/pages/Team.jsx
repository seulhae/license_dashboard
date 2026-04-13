import { Users, BarChart2, Package } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const TEAMS = [
  {
    id: 1,
    name: '기술팀',
    color: 'bg-indigo-500',
    lightColor: 'bg-indigo-50',
    textColor: 'text-indigo-700',
    head: '김개발',
    members: 32,
    licenses: [
      { service: 'Slack',  logo: '💬', amount: 450000, users: 45, total: 50 },
      { service: 'GitHub', logo: '🐙', amount: 380000, users: 32, total: 35 },
      { service: 'Figma',  logo: '🎨', amount: 120000, users: 2,  total: 20 },
      { service: 'Jira',   logo: '📋', amount: 350000, users: 28, total: 30 },
    ],
  },
  {
    id: 2,
    name: '인사팀',
    color: 'bg-emerald-500',
    lightColor: 'bg-emerald-50',
    textColor: 'text-emerald-700',
    head: '이인사',
    members: 15,
    licenses: [
      { service: 'Zoom',        logo: '📹', amount: 220000, users: 5,  total: 30 },
      { service: 'Confluence',  logo: '📚', amount: 180000, users: 3,  total: 25 },
      { service: 'Salesforce',  logo: '☁️', amount: 850000, users: 12, total: 15 },
    ],
  },
  {
    id: 3,
    name: '전체 공용',
    color: 'bg-amber-500',
    lightColor: 'bg-amber-50',
    textColor: 'text-amber-700',
    head: '전사',
    members: 60,
    licenses: [
      { service: 'Notion', logo: '📝', amount: 280000, users: 38, total: 50 },
    ],
  },
];

export default function Team() {
  return (
    <div className="px-6 py-5 space-y-5">
      {/* 요약 카드 */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Users,    label: '전체 구성원', value: '60명' },
          { icon: Package,  label: '팀 수',       value: '3개'  },
          { icon: BarChart2,label: '팀별 라이선스', value: '8종' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
              <Icon size={18} className="text-slate-500" />
            </div>
            <div>
              <div className="text-xl font-bold text-slate-800">{value}</div>
              <div className="text-xs text-slate-500">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 팀별 카드 */}
      <div className="space-y-4">
        {TEAMS.map((team) => {
          const totalCost = team.licenses.reduce((s, l) => s + l.amount, 0);
          const totalLicenses = team.licenses.reduce((s, l) => s + l.total, 0);
          const totalUsers = team.licenses.reduce((s, l) => s + l.users, 0);
          const usageRate = Math.round((totalUsers / totalLicenses) * 100);

          return (
            <div key={team.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              {/* 팀 헤더 */}
              <div className={`px-6 py-4 border-b border-slate-100 flex items-center justify-between ${team.lightColor}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 ${team.color} rounded-xl flex items-center justify-center`}>
                    <Users size={16} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{team.name}</h3>
                    <p className="text-xs text-slate-500">팀장: {team.head} · {team.members}명</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-slate-800">{formatCurrency(totalCost)}<span className="text-xs font-normal text-slate-400">/월</span></div>
                  <div className="text-xs text-slate-500 mt-0.5">사용률 {usageRate}%</div>
                </div>
              </div>

              {/* 라이선스 목록 */}
              <div className="divide-y divide-slate-50">
                {team.licenses.map((lic) => {
                  const rate = Math.round((lic.users / lic.total) * 100);
                  return (
                    <div key={lic.service} className="px-6 py-3.5 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                      <span className="text-xl flex-shrink-0">{lic.logo}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-semibold text-slate-700">{lic.service}</span>
                          <span className="text-xs text-slate-500">{lic.users}/{lic.total}명 사용</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${rate >= 80 ? 'bg-green-500' : rate >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                            style={{ width: `${rate}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 w-24">
                        <div className="text-sm font-bold text-slate-800">{formatCurrency(lic.amount)}</div>
                        <div className={`text-xs font-medium ${rate >= 80 ? 'text-green-600' : rate >= 50 ? 'text-amber-600' : 'text-red-600'}`}>{rate}%</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
