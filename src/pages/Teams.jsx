import { useState } from 'react';
import { Plus, Trash2, Users, AlertTriangle, Package, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

/* 팀 삭제 확인 모달 */
function ConfirmDeleteModal({ team, licenseCount, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 백드롭 */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* 모달 */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6">
        {/* 아이콘 */}
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle size={24} className="text-red-600" />
        </div>

        <h2 className="text-center text-lg font-bold text-slate-800 mb-1">
          팀을 삭제하시겠습니까?
        </h2>
        <p className="text-center text-sm text-slate-500 mb-5">
          <span className="font-semibold text-slate-700">"{team.name}"</span> 팀을 삭제합니다.
        </p>

        {licenseCount > 0 && (
          <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5">
            <AlertTriangle size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              이 팀에 소속된{' '}
              <span className="font-bold">{licenseCount}개의 라이선스</span>가{' '}
              <span className="font-bold">'미지정'</span> 상태로 변경됩니다.
            </p>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
          >
            취소
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-red-500 rounded-xl hover:bg-red-600 transition-colors"
          >
            삭제
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Teams() {
  const { teams, licenses, addTeam, deleteTeam } = useAppContext();

  const [newName,       setNewName]       = useState('');
  const [addError,      setAddError]      = useState('');
  const [confirmTarget, setConfirmTarget] = useState(null); // 삭제 확인 대상 팀

  /* 팀에 속한 라이선스 수 */
  const licenseCount = (teamId) => licenses.filter((l) => l.teamId === teamId).length;

  /* 팀 추가 */
  const handleAdd = () => {
    const result = addTeam(newName);
    if (result.success) {
      setNewName('');
      setAddError('');
    } else {
      setAddError(result.error);
    }
  };

  /* 삭제 버튼 클릭 → 확인 모달 열기 */
  const handleDeleteClick = (team) => {
    setConfirmTarget(team);
  };

  /* 삭제 확인 */
  const handleConfirmDelete = () => {
    if (confirmTarget) {
      deleteTeam(confirmTarget.id);
      setConfirmTarget(null);
    }
  };

  /* 전체 통계 */
  const totalLicenses = licenses.length;
  const usedTeamIds   = new Set(licenses.map((l) => l.teamId).filter(Boolean));

  return (
    <div className="px-6 py-5 space-y-5">
      {/* 요약 카드 */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Users,   label: '등록된 팀 수',    value: `${teams.length}개`,      bg: 'bg-indigo-500'  },
          { icon: Package, label: '전체 라이선스',   value: `${totalLicenses}개`,     bg: 'bg-emerald-500' },
          { icon: Users,   label: '라이선스 보유 팀', value: `${usedTeamIds.size}개`, bg: 'bg-amber-500'   },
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

      {/* 팀 추가 폼 */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
        <h2 className="font-semibold text-slate-800 mb-1">새 팀/부서 추가</h2>
        <p className="text-xs text-slate-400 mb-4">추가한 팀은 라이선스 등록 및 필터에 즉시 반영됩니다.</p>
        <div className="flex gap-3">
          <input
            type="text"
            value={newName}
            onChange={(e) => { setNewName(e.target.value); setAddError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="팀 이름 입력 (예: 마케팅팀)"
            className="flex-1 text-sm border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors flex-shrink-0"
          >
            <Plus size={16} />
            추가
          </button>
        </div>
        {addError && (
          <div className="flex items-center gap-2 mt-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            <AlertTriangle size={14} className="flex-shrink-0" />
            {addError}
          </div>
        )}
      </div>

      {/* 팀 목록 */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        {/* 테이블 헤더 */}
        <div className="grid grid-cols-12 gap-4 px-5 py-3 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          <div className="col-span-5">팀명</div>
          <div className="col-span-3 text-center">소속 라이선스</div>
          <div className="col-span-2 text-center">상태</div>
          <div className="col-span-2 text-right">액션</div>
        </div>

        {/* 팀 리스트 */}
        {teams.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-300">
            <Users size={36} className="mb-3" />
            <p className="text-sm text-slate-400 font-medium">등록된 팀이 없습니다</p>
            <p className="text-xs text-slate-300 mt-1">위 입력창에서 팀을 추가해주세요</p>
          </div>
        ) : (
          teams.map((team, idx) => {
            const count = licenseCount(team.id);
            const inUse = count > 0;
            const tagColors = [
              'bg-indigo-100 text-indigo-700',
              'bg-emerald-100 text-emerald-700',
              'bg-amber-100 text-amber-700',
              'bg-violet-100 text-violet-700',
              'bg-cyan-100 text-cyan-700',
            ];
            const tagColor = tagColors[idx % tagColors.length];

            return (
              <div
                key={team.id}
                className="grid grid-cols-12 gap-4 items-center px-5 py-4 border-b border-slate-50 hover:bg-slate-50 transition-colors last:border-b-0"
              >
                {/* 팀명 */}
                <div className="col-span-5 flex items-center gap-3">
                  <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users size={16} className="text-slate-500" />
                  </div>
                  <div>
                    <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-semibold ${tagColor} mb-0.5`}>
                      {team.name}
                    </span>
                    <div className="text-xs text-slate-400">ID: {team.id}</div>
                  </div>
                </div>

                {/* 라이선스 수 */}
                <div className="col-span-3 text-center">
                  <span className={`text-sm font-bold ${inUse ? 'text-indigo-600' : 'text-slate-400'}`}>
                    {count}개
                  </span>
                </div>

                {/* 상태 배지 */}
                <div className="col-span-2 flex justify-center">
                  {inUse ? (
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                      사용 중
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-xs font-semibold rounded-full">
                      미사용
                    </span>
                  )}
                </div>

                {/* 삭제 버튼 */}
                <div className="col-span-2 flex items-center justify-end">
                  <button
                    onClick={() => handleDeleteClick(team)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors bg-red-50 text-red-600 hover:bg-red-100"
                    title="팀 삭제"
                  >
                    <Trash2 size={12} />
                    삭제
                  </button>
                </div>
              </div>
            );
          })
        )}

        {/* 하단 안내 */}
        {teams.length > 0 && (
          <div className="px-5 py-3 bg-slate-50 border-t border-slate-100">
            <p className="text-xs text-slate-400">
              총 <span className="font-semibold text-slate-600">{teams.length}</span>개 팀 ·
              라이선스가 소속된 팀을 삭제하면 해당 라이선스는 <span className="font-semibold text-slate-600">'미지정'</span>으로 변경됩니다
            </p>
          </div>
        )}
      </div>

      {/* 삭제 확인 모달 */}
      {confirmTarget && (
        <ConfirmDeleteModal
          team={confirmTarget}
          licenseCount={licenseCount(confirmTarget.id)}
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmTarget(null)}
        />
      )}
    </div>
  );
}
