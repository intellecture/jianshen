import { useMemo, useState } from 'react';
import {
  CalendarCheck2,
  Check,
  ClipboardCopy,
  Clock,
  Flame,
  PlayCircle,
  RefreshCw,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import type { Exercise, MuscleSubgroup } from '../types';
import {
  type GeneratedWorkoutPlan,
  type TrainingDuration,
  type TrainingVenue,
  WORKOUT_FOCUS_OPTIONS,
  type WorkoutFocusId,
  generateWorkoutPlan,
  swapPlannedExercise,
} from '../utils/planGenerator';

interface WorkoutPlannerModalProps {
  open: boolean;
  subgroupMap: Record<string, MuscleSubgroup>;
  onClose: () => void;
  onApplyToPlan: (exerciseIds: string[]) => void;
  onOpenExercise: (exercise: Exercise) => void;
}

const VENUE_OPTIONS: { id: TrainingVenue; label: string; hint: string }[] = [
  { id: 'gym', label: '健身房全器械', hint: '最全面高效' },
  { id: 'free-weight', label: '哑铃 / 杠铃', hint: '自由重量为主' },
  { id: 'home', label: '居家徒手', hint: '优先零器械' },
];

const DURATION_OPTIONS: { id: TrainingDuration; label: string; hint: string }[] = [
  { id: 30, label: '30 分钟', hint: '4 动作轻量激活' },
  { id: 50, label: '50 分钟', hint: '6 动作标准增肌' },
  { id: 70, label: '70 分钟', hint: '7 动作高阶拉满' },
];

export function WorkoutPlannerModal({
  open,
  subgroupMap,
  onClose,
  onApplyToPlan,
  onOpenExercise,
}: WorkoutPlannerModalProps) {
  const [focusId, setFocusId] = useState<WorkoutFocusId>('back');
  const [venue, setVenue] = useState<TrainingVenue>('gym');
  const [duration, setDuration] = useState<TrainingDuration>(50);
  const [plan, setPlan] = useState<GeneratedWorkoutPlan>(() => generateWorkoutPlan('back', 'gym', 50));
  const [copied, setCopied] = useState(false);

  const singleFocuses = useMemo(
    () => WORKOUT_FOCUS_OPTIONS.filter((o) => o.category === '单部位专攻'),
    [],
  );
  const splitFocuses = useMemo(
    () => WORKOUT_FOCUS_OPTIONS.filter((o) => o.category === '经典分化'),
    [],
  );

  if (!open) return null;

  const rebuild = (nextFocus: WorkoutFocusId, nextVenue: TrainingVenue, nextDuration: TrainingDuration) => {
    setFocusId(nextFocus);
    setVenue(nextVenue);
    setDuration(nextDuration);
    setPlan(generateWorkoutPlan(nextFocus, nextVenue, nextDuration));
  };

  const handleSwap = (slotIndex: number) => {
    setPlan((prev) => swapPlannedExercise(prev, slotIndex));
  };

  const handleCopyFullPlan = async () => {
    const venueLabel = VENUE_OPTIONS.find((v) => v.id === venue)?.label ?? '';
    const lines = [
      `【${plan.focus.label}完整训练计划 -- 精准练肌指南】`,
      `场地：${venueLabel} | 预计时长：约 ${plan.estimatedMinutes} 分钟 | 总计约 ${plan.totalSets} 组`,
      '',
      '一、练前热身（约 5 分钟）',
      ...plan.focus.warmup.map((w, i) => `${i + 1}. ${w}`),
      '',
      '二、正式训练（按科学顺序执行）',
      ...plan.items.map((item, idx) => {
        const subName = subgroupMap[item.subgroupId]?.name.split('（')[0] ?? '';
        return `${idx + 1}. [${item.role}] ${item.exercise.name}（${subName} · ${item.exercise.equipmentLabel}）-- ${item.exercise.setsReps} | 组间休息 ${item.restSeconds} 秒`;
      }),
      '',
      '三、练后拉伸放松',
      ...plan.focus.cooldown.map((c, i) => `${i + 1}. ${c}`),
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] backdrop-blur-sm sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="定制今日训练计划"
    >
      <div
        className="relative flex h-full w-full flex-col overflow-hidden bg-slate-900 shadow-2xl sm:h-auto sm:max-h-[92vh] sm:max-w-4xl sm:rounded-2xl sm:border sm:border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部标题栏 */}
        <div className="relative z-20 flex shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <CalendarCheck2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">定制今日训练计划</h2>
              <p className="text-xs text-slate-400">选好目标部位、场地与时长，自动按科学顺序生成可执行方案</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="关闭计划定制"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 主体可滚动内容 */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {/* 1. 目标部位选择 */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">1. 今天练什么？</span>
              <span className="text-[11px] text-slate-500">支持单部位专攻与推 / 拉 / 上肢分化</span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {singleFocuses.map((opt) => {
                const active = opt.id === focusId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => rebuild(opt.id, venue, duration)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition ${
                      active
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-white shadow'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="text-sm font-bold">{opt.label}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{opt.subtitle}</div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {splitFocuses.map((opt) => {
                const active = opt.id === focusId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => rebuild(opt.id, venue, duration)}
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      active
                        ? 'border-cyan-500/60 bg-cyan-500/15 text-white shadow'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="text-xs font-bold sm:text-sm">{opt.label}</div>
                    <div className="mt-0.5 truncate text-[11px] text-slate-400">{opt.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. 场地与时长选择 */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="text-xs font-semibold text-slate-300">2. 训练场地 / 器械</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {VENUE_OPTIONS.map((opt) => {
                  const active = opt.id === venue;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => rebuild(focusId, opt.id, duration)}
                      className={`rounded-xl border px-2.5 py-2 text-center transition ${
                        active
                          ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                          : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="mt-0.5 text-[10px] opacity-75">{opt.hint}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-300">3. 计划时长 / 容量</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {DURATION_OPTIONS.map((opt) => {
                  const active = opt.id === duration;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => rebuild(focusId, venue, opt.id)}
                      className={`rounded-xl border px-2.5 py-2 text-center transition ${
                        active
                          ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                          : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="mt-0.5 text-[10px] opacity-75">{opt.hint}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 计划总览条 */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span className="text-sm font-bold text-white">{plan.focus.label}方案已就绪</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-200">
              <span>{plan.items.length} 个动作</span>
              <span>约 {plan.totalSets} 组</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />约 {plan.estimatedMinutes} 分钟
              </span>
            </div>
          </div>

          {/* 练前热身 */}
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <Flame className="h-4 w-4" />
              第 1 阶段：练前热身激活（约 5 分钟）
            </div>
            <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-300">
              {plan.focus.warmup.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          {/* 正式训练动作列表 */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-300">
                第 2 阶段：正式训练（先大肌群复合、后孤立收尾）
              </h3>
              <span className="text-[11px] text-slate-500">器械被占可点右侧「换一个」</span>
            </div>

            <div className="space-y-2.5">
              {plan.items.map((item, idx) => {
                const sub = subgroupMap[item.subgroupId];
                return (
                  <div
                    key={`${item.slotIndex}-${item.exercise.id}`}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300">
                          {idx + 1}
                        </span>
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-sky-300">
                          {item.role}
                        </span>
                        {sub && (
                          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
                            {sub.name.split('（')[0]}
                          </span>
                        )}
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
                          {item.exercise.equipmentLabel}
                        </span>
                      </div>

                      <div className="mt-1.5 text-sm font-bold text-white">{item.exercise.name}</div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                        <span className="font-medium text-emerald-300">{item.exercise.setsReps}</span>
                        <span className="text-slate-400">组间休息 {item.restSeconds} 秒</span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenExercise(item.exercise)}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/90 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-500"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        看视频
                      </button>
                      {item.alternativeCount > 0 && (
                        <button
                          type="button"
                          onClick={() => handleSwap(item.slotIndex)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-slate-500 hover:text-white"
                          title="器械被占用？换一个同细分部位动作"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                          换一个
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 练后拉伸 */}
          <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-300">
              <Wind className="h-4 w-4" />
              第 3 阶段：练后拉伸放松（约 3 分钟）
            </div>
            <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-300">
              {plan.focus.cooldown.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 底部操作条 */}
        <div className="relative z-20 flex shrink-0 flex-wrap items-center gap-2.5 border-t border-slate-800 bg-slate-900 px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => {
              onApplyToPlan(plan.items.map((item) => item.exercise.id));
              onClose();
            }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            <CalendarCheck2 className="h-4 w-4" />
            一键导入今日训练单（开始打卡）
          </button>

          <button
            type="button"
            onClick={handleCopyFullPlan}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <ClipboardCopy className="h-4 w-4" />}
            {copied ? '已复制完整计划' : '复制文字版'}
          </button>
        </div>
      </div>
    </div>
  );
}
