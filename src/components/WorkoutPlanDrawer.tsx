import { useState } from 'react';
import { Check, ClipboardCopy, Dumbbell, Trash2, X } from 'lucide-react';
import type { Exercise, MuscleSubgroup } from '../types';

interface WorkoutPlanDrawerProps {
  open: boolean;
  exercises: Exercise[];
  subgroupMap: Record<string, MuscleSubgroup>;
  onClose: () => void;
  onRemove: (exerciseId: string) => void;
  onClear: () => void;
  onOpenExercise: (exercise: Exercise) => void;
}

export function WorkoutPlanDrawer({
  open,
  exercises,
  subgroupMap,
  onClose,
  onRemove,
  onClear,
  onOpenExercise,
}: WorkoutPlanDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopyPlan = async () => {
    const lines = [
      '【今日训练单 -- 精准练肌指南】',
      ...exercises.map((ex, i) => {
        const sub = subgroupMap[ex.subgroupId]?.name ?? '';
        return `${i + 1}. ${ex.name}（${sub} | ${ex.equipmentLabel}）-- ${ex.setsReps}`;
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 忽略不支持剪贴板环境
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="今日训练单"
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white">今日训练单（{exercises.length} 个动作）</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="关闭训练单"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {exercises.length === 0 ? (
            <div className="flex h-60 flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 text-center">
              <Dumbbell className="h-8 w-8 text-slate-600" />
              <p className="mt-3 text-sm font-medium text-slate-300">训练单还是空的</p>
              <p className="mt-1 text-xs text-slate-500">点击任意动作卡片的「加入训练单」即可快速拼出今日计划</p>
            </div>
          ) : (
            <div className="space-y-3">
              {exercises.map((ex, index) => {
                const sub = subgroupMap[ex.subgroupId];
                return (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 transition hover:border-slate-700"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenExercise(ex);
                        }}
                        className="text-left"
                      >
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300">
                            {index + 1}
                          </span>
                          <span className="text-sm font-semibold text-white hover:text-emerald-300">
                            {ex.name}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">
                          {sub?.name} · {ex.equipmentLabel}
                        </p>
                        <p className="mt-1 text-xs font-medium text-emerald-400/90">{ex.setsReps}</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemove(ex.id)}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-800 hover:text-rose-400"
                        aria-label={`移除 ${ex.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {exercises.length > 0 && (
          <div className="flex items-center gap-2 border-t border-slate-800 p-4">
            <button
              type="button"
              onClick={handleCopyPlan}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              {copied ? <Check className="h-4 w-4" /> : <ClipboardCopy className="h-4 w-4" />}
              {copied ? '已复制训练计划' : '复制计划文本'}
            </button>
            <button
              type="button"
              onClick={onClear}
              className="rounded-xl border border-slate-700 px-3.5 py-2.5 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              清空
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
