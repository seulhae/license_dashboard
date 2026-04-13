import { CreditCard, AlertCircle } from 'lucide-react';
import { formatCurrency, getDday } from '../../utils/formatCurrency';

export default function PaymentWidget({ payments }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-slate-800">결제 예정</h3>
          <p className="text-xs text-slate-400 mt-0.5">30일 이내</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <CreditCard size={14} />
          <span>{payments.length}건</span>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {payments.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-24 text-slate-300">
            <CreditCard size={28} className="mb-2" />
            <p className="text-sm">예정된 결제 없음</p>
          </div>
        ) : (
          payments.map((payment) => {
            const dday = getDday(payment.nextPayment);
            const isUrgent = payment.daysUntil <= 7;
            const isWarning = payment.daysUntil <= 14;

            return (
              <div
                key={payment.id}
                className={`flex items-center justify-between p-2.5 rounded-lg transition-colors ${
                  isUrgent ? 'bg-red-50' : isWarning ? 'bg-amber-50' : 'bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-base shadow-sm flex-shrink-0">
                    {payment.logo}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-700">
                      {payment.service}
                    </div>
                    <div className="text-xs text-slate-400">{payment.nextPayment}</div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <div className="text-sm font-semibold text-slate-800">
                    {formatCurrency(payment.amount)}
                  </div>
                  <div
                    className={`text-xs font-bold ${
                      isUrgent
                        ? 'text-red-600'
                        : isWarning
                        ? 'text-amber-600'
                        : 'text-slate-400'
                    }`}
                  >
                    {isUrgent && <AlertCircle size={10} className="inline mr-0.5" />}
                    {dday}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
