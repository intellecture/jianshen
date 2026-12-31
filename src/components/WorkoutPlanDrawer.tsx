import { useEffect, useState } from 'react';
import {
  CalendarCheck2,
  Check,
  CheckCircle2,
  Circle,
  ClipboardCopy,
  Dumbbell,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Trash2,
  X,
} from 'lucide-react';
import type { Exercise, MuscleSubgroup } from '../types';

interface WorkoutPlanDrawerProps {
  open: boolean;
  exercises: Exercise[];
  completedIds: string[];
  subgroupMap: Record<string, MuscleSubgroup>;
  onClose: () => void;
  onToggleComplete: (exerciseId: string) => void;
  onRemove: (exerciseId: string) => void;
  onClear: () => void;
  onOpenExercise: (exercise: Exercise) => void;
  onOpenPlanner: () => void;
}

export function WorkoutPlanDrawer({
  open,
  exercises,
  completedIds,
  subgroupMap,
  onClose,
  onToggleComplete,
  onRemove,
  onClear,
  onOpenExercise,
  onOpenPlanner,
}: WorkoutPlanDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [restRemaining, setRestRemaining] = useState<number>(0);
  const [restRunning, setRestRunning] = useState(false);

  useEffect(() => {
    if (!restRunning) return;
    if (restRemaining <= 0) {
      setRestRunning(false);
      return;
    }
    const timer = window.setInterval(() => {
      setRestRemaining((prev) => {
        if (prev <= 1) {
          setRestRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [restRunning, restRemaining]);

  if (!open) return null;

  const doneCount = exercises.filter((e) => completedIds.includes(e.id)).length;
  const progressPct = exercises.length > 0 ? Math.round((doneCount / exercises.length) * 100) : 0;

  const startTimer = (seconds: number) => {
    setRestRemaining(seconds);
    setRestRunning(true);
  };

  const formatSec = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleCopyPlan = async () => {
    const lines = [
      '【今日训练单 -- 精准练肌指南】',
      ...exercises.map((ex, i) => {
        const sub = subgroupMap[ex.subgroupId]?.name ?? '';
        const mark = completedIds.includes(ex.id) ? '[已完成] ' : '';
        return `${i + 1}. ${mark}${ex.name}（${sub} | ${ex.equipmentLabel}）-- ${ex.setsReps}`;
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
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="今日训练单"
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部栏 */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-emerald-400" />
            <div>
              <h2 className="text-base font-bold text-white">今日训练单（{exercises.length} 个动作）</h2>
              {exercises.length > 0 && (
                <p className="text-[11px] text-slate-400">
                  已完成 {doneCount} / {exercises.length}（{progressPct}%）
                </p>
              )}
            </div>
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

        {/* 完成进度条 + 组间休息倒计时条 */}
        {exercises.length > 0 && (
          <div className="space-y-3 border-b border-slate-800 bg-slate-950/60 px-5 py-3">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <Timer className="h-4 w-4 text-amber-400" />
                <span>组间休息：</span>
                <span
                  className={`font-mono text-sm font-bold ${
                    restRemaining > 0 && restRunning ? 'text-amber-300' : 'text-slate-400'
                  }`}
                >
                  {formatSec(restRemaining)}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {[60, 90, 120].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => startTimer(sec)}
                    className="rounded-md bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-200 transition hover:bg-amber-500/20 hover:text-amber-300"
                  >
                    {sec}s
                  </button>
                ))}
                {restRemaining > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setRestRunning((v) => !v)}
                      className="rounded-md bg-slate-800 p-1 text-slate-200 hover:bg-slate-700"
                      aria-label={restRunning ? '暂停计时' : '继续计时'}
                    >
                      {restRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRestRunning(false);
                        setRestRemaining(0);
                      }}
                      className="rounded-md bg-slate-800 p-1 text-slate-400 hover:bg-slate-700 hover:text-white"
                      aria-label="重置计时"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 动作清单 */}
        <div className="flex-1 overflow-y-auto p-5">
          {exercises.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 p-6 text-center">
              <Dumbbell className="h-8 w-8 text-slate-600" />
              <p className="mt-3 text-sm font-medium text-slate-300">训练单还是空的</p>
              <p className="mt-1 text-xs text-slate-500">
                可以手动勾选动作，或者一键生成今天专属的练背 / 练胸 / 练腿计划
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPlanner();
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
              >
                <CalendarCheck2 className="h-4 w-4" />
                定制今日训练计划
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {exercises.map((ex, index) => {
                const sub = subgroupMap[ex.subgroupId];
                const done = completedIds.includes(ex.id);
                return (
                  <div
                    key={ex.id}
                    className={`rounded-xl border p-3.5 transition ${
                      done
                        ? 'border-emerald-500/30 bg-emerald-500/5 opacity-80'
                        : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => onToggleComplete(ex.id)}
                          className={`mt-0.5 shrink-0 transition ${
                            done ? 'text-emerald-400' : 'text-slate-500 hover:text-emerald-300'
                          }`}
                          aria-label={done ? `取消勾选 ${ex.name}` : `标记完成 ${ex.name}`}
                        >
                          {done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenExercise(ex);
                          }}
                          className="text-left"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-500">#{index + 1}</span>
                            <span
                              className={`text-sm font-semibold transition ${
                                done
                                  ? 'text-slate-400 line-through'
                                  : 'text-white hover:text-emerald-300'
                              }`}
                            >
                              {ex.name}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-400">
                            {sub?.name} · {ex.equipmentLabel}
                          </p>
                          <p className="mt-1 text-xs font-medium text-emerald-400/90">{ex.setsReps}</p>
                        </button>
                      </div>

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

        {/* 底部操作条 */}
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
