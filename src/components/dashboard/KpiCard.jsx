import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

export default function KpiCard({
  title,
  value,
  subtitle,
  trend,
  icon: Icon,
  iconBg,
  warning = false,
  danger = false,
  showProgress = false,
  progressValue,
}) {
  return (
    <div
      className={`bg-white rounded-xl p-5 shadow-sm border transition-shadow hover:shadow-md ${
        danger
          ? 'border-red-200 bg-red-50'
          : warning
          ? 'border-amber-200'
          : 'border-slate-100'
      }`}
    >
      {/* 상단 아이콘 & 트렌드 */}
      <div className="flex items-start justify-between mb-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}
        >
          <Icon size={19} className="text-white" />
        </div>
        <div className="flex items-center gap-1">
          {trend !== undefined && (
            <div
              className={`flex items-center gap-1 text-xs font-semibold px-1.5 py-0.5 rounded-full ${
                trend >= 0
                  ? 'text-green-700 bg-green-100'
                  : 'text-red-700 bg-red-100'
              }`}
            >
              {trend >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {Math.abs(trend)}%
            </div>
          )}
          {(warning || danger) && !trend && (
            <AlertTriangle
              size={16}
              className={danger ? 'text-red-500' : 'text-amber-500'}
            />
          )}
        </div>
      </div>

      {/* 수치 */}
      <div
        className={`text-2xl font-bold mb-0.5 ${
          danger ? 'text-red-600' : 'text-slate-800'
        }`}
      >
        {value}
      </div>

      {/* 제목 */}
      <div className="text-sm font-medium text-slate-500 mb-1">{title}</div>

      {/* 부제목 */}
      {subtitle && (
        <div
          className={`text-xs font-medium ${
            danger ? 'text-red-500' : 'text-slate-400'
          }`}
        >
          {subtitle}
        </div>
      )}

      {/* 프로그레스 바 (사용률) */}
      {showProgress && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-slate-400 mb-1.5">
            <span>라이선스 사용률</span>
            <span className="font-semibold text-slate-600">{progressValue}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                progressValue >= 80
                  ? 'bg-green-500'
                  : progressValue >= 60
                  ? 'bg-amber-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${progressValue}%` }}
            />
          </div>
          {progressValue < 80 && (
            <div className="text-xs text-amber-600 mt-1.5 font-medium flex items-center gap-1">
              <AlertTriangle size={11} />
              80% 미만 — 라이선스 검토 권장
            </div>
          )}
        </div>
      )}
    </div>
  );
}
