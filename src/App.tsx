import { useMemo, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  CalendarCheck2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Dumbbell,
  PlayCircle,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import { BODY_CATALOG } from './data/bodyCatalog';
import { ALL_EXERCISES } from './data/allExercises';
import type { EquipmentType, Exercise, MuscleSubgroup } from './types';
import {
  type AnatomyViewMode,
  BodyAnatomyMap,
  getRecommendedViewMode,
} from './components/BodyAnatomyMap';
import { ExerciseDetailModal } from './components/ExerciseDetailModal';
import { WorkoutPlanDrawer } from './components/WorkoutPlanDrawer';
import { WorkoutPlannerModal } from './components/WorkoutPlannerModal';
import { type CustomVideoOverride, loadCustomVideos, saveCustomVideo } from './utils/video';

const EQUIPMENT_FILTERS: { id: EquipmentType | 'all'; label: string }[] = [
  { id: 'all', label: '全部器械' },
  { id: 'cable', label: '龙门架 / 拉力器' },
  { id: 'gym-machine', label: '固定器械' },
  { id: 'free-weight', label: '自由重量' },
  { id: 'bodyweight', label: '居家徒手' },
];

const PLAN_STORAGE_KEY = 'muscle-guide-today-plan-v1';
const COMPLETED_STORAGE_KEY = 'muscle-guide-completed-plan-v1';

function loadStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedSubgroupId, setSelectedSubgroupId] = useState<string>('back-mid-rhomboids');
  const [anatomyViewMode, setAnatomyViewMode] = useState<AnatomyViewMode>('back-detail');
  const [expandedRegionIds, setExpandedRegionIds] = useState<string[]>(['back', 'chest']);
  const [equipmentFilter, setEquipmentFilter] = useState<EquipmentType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null);
  const [planIds, setPlanIds] = useState<string[]>(() => loadStringArray(PLAN_STORAGE_KEY));
  const [completedIds, setCompletedIds] = useState<string[]>(() => loadStringArray(COMPLETED_STORAGE_KEY));
  const [planDrawerOpen, setPlanDrawerOpen] = useState(false);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [customVideos, setCustomVideos] = useState<Record<string, CustomVideoOverride>>(() => loadCustomVideos());

  const subgroupMap = useMemo(() => {
    const map: Record<string, MuscleSubgroup> = {};
    for (const region of BODY_CATALOG) {
      for (const sub of region.subgroups) {
        map[sub.id] = sub;
      }
    }
    return map;
  }, []);

  const totalSubgroups = useMemo(() => Object.keys(subgroupMap).length, [subgroupMap]);

  const selectedSubgroup = subgroupMap[selectedSubgroupId] ?? BODY_CATALOG[0].subgroups[0];

  const currentRegion = useMemo(
    () => BODY_CATALOG.find((r) => r.id === selectedSubgroup.regionId) ?? BODY_CATALOG[0],
    [selectedSubgroup.regionId],
  );

  const isSearching = searchQuery.trim().length > 0;

  const displayedExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_EXERCISES.filter((ex) => {
      if (equipmentFilter !== 'all' && ex.equipment !== equipmentFilter) {
        return false;
      }
      if (q) {
        const subName = subgroupMap[ex.subgroupId]?.name.toLowerCase() ?? '';
        const regionName =
          BODY_CATALOG.find((r) => r.id === subgroupMap[ex.subgroupId]?.regionId)?.name.toLowerCase() ?? '';
        return (
          ex.name.toLowerCase().includes(q) ||
          ex.englishName.toLowerCase().includes(q) ||
          ex.tagline.toLowerCase().includes(q) ||
          subName.includes(q) ||
          regionName.includes(q) ||
          ex.referenceCreators.some((c) => c.toLowerCase().includes(q))
        );
      }
      return ex.subgroupId === selectedSubgroupId;
    });
  }, [equipmentFilter, searchQuery, selectedSubgroupId, subgroupMap]);

  const planExercises = useMemo(
    () => planIds.map((id) => ALL_EXERCISES.find((e) => e.id === id)).filter((e): e is Exercise => Boolean(e)),
    [planIds],
  );

  const selectSubgroup = (subId: string, syncView = true) => {
    setSelectedSubgroupId(subId);
    setSearchQuery('');
    const sub = subgroupMap[subId];
    if (sub && !expandedRegionIds.includes(sub.regionId)) {
      setExpandedRegionIds((prev) => [...prev, sub.regionId]);
    }
    if (syncView) {
      setAnatomyViewMode(getRecommendedViewMode(subId));
    }
  };

  const toggleRegion = (regionId: string) => {
    setExpandedRegionIds((prev) =>
      prev.includes(regionId) ? prev.filter((id) => id !== regionId) : [...prev, regionId],
    );
  };

  const handleTogglePlan = (exerciseId: string) => {
    setPlanIds((prev) => {
      const next = prev.includes(exerciseId) ? prev.filter((id) => id !== exerciseId) : [...prev, exerciseId];
      try {
        localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // 忽略本地存储异常
      }
      return next;
    });
  };

  const handleToggleComplete = (exerciseId: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(exerciseId) ? prev.filter((id) => id !== exerciseId) : [...prev, exerciseId];
      try {
        localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // 忽略本地存储异常
      }
      return next;
    });
  };

  const handleApplyGeneratedPlan = (exerciseIds: string[]) => {
    setPlanIds(exerciseIds);
    setCompletedIds([]);
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(exerciseIds));
      localStorage.removeItem(COMPLETED_STORAGE_KEY);
    } catch {
      // 忽略本地存储异常
    }
    setPlanDrawerOpen(true);
  };

  const handleClearPlan = () => {
    setPlanIds([]);
    setCompletedIds([]);
    try {
      localStorage.removeItem(PLAN_STORAGE_KEY);
      localStorage.removeItem(COMPLETED_STORAGE_KEY);
    } catch {
      // 忽略本地存储异常
    }
  };

  const handleSaveCustomVideo = (exerciseId: string, override: CustomVideoOverride | null) => {
    setCustomVideos(saveCustomVideo(exerciseId, override));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20">
              <Dumbbell className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">精准练肌指南</h1>
              <p className="text-[11px] text-slate-400">
                全身 7 大部位 · {totalSubgroups} 细分肌群 · {ALL_EXERCISES.length} 个黄金动作精讲
              </p>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2.5 sm:max-w-md">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜部位、动作或博主（如 上胸 / 臀推 / 谭成义）"
                className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-500 transition focus:border-emerald-500 focus:outline-none sm:text-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => setPlannerOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-emerald-500/20 transition hover:bg-emerald-500 sm:text-sm"
            >
              <CalendarCheck2 className="h-4 w-4" />
              <span>定制计划</span>
            </button>

            <button
              type="button"
              onClick={() => setPlanDrawerOpen(true)}
              className="relative inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300 sm:text-sm"
            >
              <ClipboardList className="h-4 w-4 text-emerald-400" />
              <span className="hidden sm:inline">今日训练单</span>
              {planIds.length > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[11px] font-bold text-slate-950">
                  {planIds.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 主体布局 */}
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[270px_1fr]">
        {/* 左侧全身 7 大部位导航树 */}
        <aside className="order-2 lg:order-1">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                全身 7 大部位目录
              </h2>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                全量已上线
              </span>
            </div>

            <nav className="space-y-1.5" aria-label="全身肌群目录">
              {BODY_CATALOG.map((region) => {
                const expanded = expandedRegionIds.includes(region.id);
                const isCurrentRegion = region.id === currentRegion.id && !isSearching;
                return (
                  <div
                    key={region.id}
                    className={`rounded-xl border bg-slate-950/40 ${
                      isCurrentRegion ? 'border-emerald-500/35' : 'border-slate-800/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleRegion(region.id)}
                      className="flex w-full items-center justify-between px-3 py-2.5 text-left transition hover:bg-slate-800/40"
                    >
                      <div className="flex items-center gap-2">
                        {expanded ? (
                          <ChevronDown className="h-4 w-4 text-slate-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-slate-500" />
                        )}
                        <span className="text-sm font-semibold text-white">{region.name}</span>
                        <span className="text-[11px] text-slate-500">{region.subgroups.length} 细分</span>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isCurrentRegion ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-emerald-500/45'
                        }`}
                      />
                    </button>

                    {expanded && (
                      <div className="space-y-1 border-t border-slate-800/60 px-2 py-2">
                        {region.subgroups.map((sub) => {
                          const active = sub.id === selectedSubgroupId && !isSearching;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => selectSubgroup(sub.id, true)}
                              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                                active
                                  ? 'bg-emerald-500/15 font-semibold text-emerald-300 ring-1 ring-emerald-500/30'
                                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                              }`}
                            >
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: sub.accentColor ?? '#10b981' }}
                              />
                              <span className="truncate">{sub.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* 右侧主内容区 */}
        <main className="order-1 space-y-6 lg:order-2">
          {/* 解剖交互区 + 当前部位概览 */}
          <section className="rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950 p-5 sm:p-6">
            <div className="grid items-center gap-6 md:grid-cols-[1.05fr_1fr]">
              {/* 交互式全身 / 背部解剖图 */}
              <div className="rounded-xl border border-slate-800/70 bg-slate-950/60 p-3">
                <BodyAnatomyMap
                  selectedSubgroupId={selectedSubgroupId}
                  viewMode={anatomyViewMode}
                  onChangeViewMode={setAnatomyViewMode}
                  onSelectSubgroup={(id) => selectSubgroup(id, false)}
                />
              </div>

              {/* 当前选中细分部位讲解 + 同大部位快捷切换 */}
              <div className="flex flex-col justify-between space-y-4">
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-medium text-emerald-300">
                      {currentRegion.name}（{currentRegion.subgroups.length} 细分）
                    </span>
                    <span>快捷切换同部位细分肌群</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {currentRegion.subgroups.map((sub) => {
                      const active = sub.id === selectedSubgroupId;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => selectSubgroup(sub.id, true)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                            active
                              ? 'bg-white text-slate-950 shadow'
                              : 'border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-slate-500 hover:text-white'
                          }`}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: sub.accentColor }}
                          />
                          {sub.name.split('（')[0]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: selectedSubgroup.accentColor ?? '#10b981' }}
                      />
                      <h2 className="text-xl font-bold text-white sm:text-2xl">{selectedSubgroup.name}</h2>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">{selectedSubgroup.englishName}</p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{selectedSubgroup.summary}</p>
                </div>

                <div className="space-y-2.5">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                      <Target className="h-3.5 w-3.5" />
                      生物力学功能
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{selectedSubgroup.biomechanics}</p>
                  </div>

                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      核心训练口诀
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">{selectedSubgroup.trainingTip}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 黄金动作列表区 */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {isSearching
                    ? `搜索「${searchQuery}」的结果（${displayedExercises.length} 个动作）`
                    : `${selectedSubgroup.name} -- 精选 3 个黄金动作`}
                </h3>
                <p className="text-xs text-slate-400">
                  全部配备 1--5 分钟中文动作精讲短视频与 3 步发力细节，支持按器械筛选
                </p>
              </div>

              {/* 器械筛选 */}
              <div className="flex flex-wrap gap-1.5">
                {EQUIPMENT_FILTERS.map((item) => {
                  const active = equipmentFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setEquipmentFilter(item.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        active
                          ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {displayedExercises.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-10 text-center">
                <p className="text-sm text-slate-300">当前筛选条件下暂无匹配动作</p>
                <button
                  type="button"
                  onClick={() => {
                    setEquipmentFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-3 rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-emerald-300 hover:bg-slate-700"
                >
                  重置筛选条件
                </button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-3">
                {displayedExercises.map((ex) => {
                  const inPlan = planIds.includes(ex.id);
                  const sub = subgroupMap[ex.subgroupId];
                  const hasCustom = Boolean(customVideos[ex.id]);
                  return (
                    <article
                      key={ex.id}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/70 p-4 transition hover:border-emerald-500/40 hover:bg-slate-900"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-300">
                            NO.{ex.rank}
                          </span>
                          <div className="flex flex-wrap items-center justify-end gap-1.5">
                            <span className="whitespace-nowrap rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                              {ex.equipmentLabel}
                            </span>
                            <span className="whitespace-nowrap rounded bg-slate-800 px-2 py-0.5 text-[11px] text-amber-300/90">
                              {ex.difficulty}
                            </span>
                          </div>
                        </div>

                        <h4 className="mt-3 text-base font-bold text-white group-hover:text-emerald-300">
                          {ex.name}
                        </h4>
                        <p className="text-[11px] text-slate-500">
                          {isSearching && sub ? `${sub.name} · ` : ''}
                          {ex.englishName}
                        </p>

                        <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{ex.tagline}</p>

                        <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
                          <p className="text-[11px] font-medium text-emerald-300">发力要点</p>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
                            {ex.mindMuscleCue}
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-1">
                          {ex.referenceCreators.map((c) => (
                            <span
                              key={c}
                              className="rounded-full bg-slate-800/90 px-2 py-0.5 text-[10px] text-slate-400"
                            >
                              {c}
                            </span>
                          ))}
                          {hasCustom && (
                            <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] text-cyan-300">
                              已自定义视频
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-2 border-t border-slate-800/80 pt-3">
                        <button
                          type="button"
                          onClick={() => setActiveExercise(ex)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
                        >
                          <PlayCircle className="h-4 w-4" />
                          <span>视频与精讲</span>
                          {ex.video.durationLabel && !hasCustom && (
                            <span className="rounded bg-slate-950/30 px-1.5 py-0.5 text-[10px] font-medium text-emerald-100">
                              {ex.video.durationLabel}
                            </span>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTogglePlan(ex.id)}
                          className={`inline-flex items-center justify-center rounded-xl p-2 transition ${
                            inPlan
                              ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                          }`}
                          title={inPlan ? '从今日训练单移除' : '加入今日训练单'}
                          aria-label={inPlan ? `从今日训练单移除 ${ex.name}` : `加入今日训练单 ${ex.name}`}
                        >
                          {inPlan ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      </div>

      {/* 定制今日训练计划弹窗 */}
      <WorkoutPlannerModal
        open={plannerOpen}
        subgroupMap={subgroupMap}
        onClose={() => setPlannerOpen(false)}
        onApplyToPlan={handleApplyGeneratedPlan}
        onOpenExercise={(ex) => setActiveExercise(ex)}
      />

      {/* 今日训练单抽屉 */}
      <WorkoutPlanDrawer
        open={planDrawerOpen}
        exercises={planExercises}
        completedIds={completedIds}
        subgroupMap={subgroupMap}
        onClose={() => setPlanDrawerOpen(false)}
        onToggleComplete={handleToggleComplete}
        onRemove={handleTogglePlan}
        onClear={handleClearPlan}
        onOpenExercise={(ex) => setActiveExercise(ex)}
        onOpenPlanner={() => setPlannerOpen(true)}
      />

      {/* 视频 + 文字精讲详情弹窗（置于最顶层，支持从计划弹窗/训练单内直接打开） */}
      <ExerciseDetailModal
        exercise={activeExercise}
        subgroup={activeExercise ? subgroupMap[activeExercise.subgroupId] : undefined}
        isInPlan={activeExercise ? planIds.includes(activeExercise.id) : false}
        customVideo={activeExercise ? customVideos[activeExercise.id] : undefined}
        onClose={() => setActiveExercise(null)}
        onTogglePlan={handleTogglePlan}
        onSaveCustomVideo={handleSaveCustomVideo}
      />
    </div>
  );
}
