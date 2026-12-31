import { ALL_EXERCISES } from '../data/allExercises';
import type { EquipmentType, Exercise } from '../types';

export type WorkoutFocusId =
  | 'back'
  | 'chest'
  | 'shoulders'
  | 'legs-glutes'
  | 'arms'
  | 'core'
  | 'push'
  | 'pull'
  | 'upper';

export type TrainingVenue = 'gym' | 'free-weight' | 'home';
export type TrainingDuration = 30 | 50 | 70;

export interface WorkoutFocusOption {
  id: WorkoutFocusId;
  label: string;
  subtitle: string;
  category: '单部位专攻' | '经典分化';
  warmup: string[];
  cooldown: string[];
  /** 按科学训练顺序（先大肌群复合、后孤立与收尾）排列的细分肌群槽位 */
  slotOrder: { subgroupId: string; restSeconds: number; role: '复合主打' | '精准强化' | '收尾雕琢' }[];
}

export interface PlannedExerciseItem {
  slotIndex: number;
  subgroupId: string;
  exercise: Exercise;
  restSeconds: number;
  role: '复合主打' | '精准强化' | '收尾雕琢';
  alternativeCount: number;
}

export interface GeneratedWorkoutPlan {
  focus: WorkoutFocusOption;
  venue: TrainingVenue;
  duration: TrainingDuration;
  estimatedMinutes: number;
  totalSets: number;
  items: PlannedExerciseItem[];
}

export const WORKOUT_FOCUS_OPTIONS: WorkoutFocusOption[] = [
  {
    id: 'back',
    label: '练背日',
    subtitle: '宽度 + 厚度 + 下背',
    category: '单部位专攻',
    warmup: [
      '胸椎伸展与泡沫轴滚揉上背、腋下大圆肌各 60 秒',
      '弹力带肩内旋 / 沉肩激活 2 组 × 15 次，唤醒背阔肌发力感',
      '第 1 个下拉动作先做 2 组极轻重量热身组（12--15 次）',
    ],
    cooldown: [
      '双手抓立柱向后沉臀，充分拉长两侧背阔肌与大圆肌 30 秒 × 2 组',
      '跪姿婴儿式（Child Pose）放松下背竖脊肌与脊柱 45 秒',
    ],
    slotOrder: [
      { subgroupId: 'back-lats', restSeconds: 90, role: '复合主打' },
      { subgroupId: 'back-mid-rhomboids', restSeconds: 90, role: '复合主打' },
      { subgroupId: 'back-teres-major', restSeconds: 75, role: '精准强化' },
      { subgroupId: 'back-lower-erectors', restSeconds: 90, role: '精准强化' },
      { subgroupId: 'back-mid-rhomboids', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'back-lats', restSeconds: 60, role: '收尾雕琢' },
      { subgroupId: 'back-upper-traps', restSeconds: 60, role: '收尾雕琢' },
    ],
  },
  {
    id: 'chest',
    label: '练胸日',
    subtitle: '上胸 + 中胸 + 下胸',
    category: '单部位专攻',
    warmup: [
      '弹力带或轻绳索肩外旋 2 组 × 15 次，保护肩袖防推举肩痛',
      '肩胛骨绕环与空杆 / 轻哑铃卧推热身 2 组 × 12 次',
    ],
    cooldown: [
      '门框 / 立柱扶手单侧胸大肌拉伸（高、中、低三角度）每侧 30 秒',
      '轻度手臂后展放松三角肌前束 30 秒',
    ],
    slotOrder: [
      { subgroupId: 'chest-upper', restSeconds: 120, role: '复合主打' },
      { subgroupId: 'chest-mid', restSeconds: 120, role: '复合主打' },
      { subgroupId: 'chest-lower', restSeconds: 90, role: '精准强化' },
      { subgroupId: 'chest-mid', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'chest-upper', restSeconds: 60, role: '收尾雕琢' },
      { subgroupId: 'chest-lower', restSeconds: 60, role: '收尾雕琢' },
      { subgroupId: 'arms-triceps', restSeconds: 60, role: '收尾雕琢' },
    ],
  },
  {
    id: 'shoulders',
    label: '练肩日',
    subtitle: '前中后束 3D 球肩',
    category: '单部位专攻',
    warmup: [
      'YTWL 字母热身 + 弹力带肩外旋 2 组，把肩袖彻底热透再推举',
      '轻哑铃肩胛平面推举热身 2 组 × 15 次',
    ],
    cooldown: [
      '单臂横过胸前拉伸三角肌后束每侧 30 秒',
      '双手背后交扣轻展胸肩，放松三角肌前束与斜方肌上束 30 秒',
    ],
    slotOrder: [
      { subgroupId: 'shoulders-rotator', restSeconds: 45, role: '复合主打' },
      { subgroupId: 'shoulders-front', restSeconds: 120, role: '复合主打' },
      { subgroupId: 'shoulders-side', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'shoulders-rear', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'shoulders-side', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'shoulders-rear', restSeconds: 60, role: '收尾雕琢' },
      { subgroupId: 'back-upper-traps', restSeconds: 60, role: '收尾雕琢' },
    ],
  },
  {
    id: 'legs-glutes',
    label: '练腿臀日',
    subtitle: '股四 + 腘绳肌 + 臀 + 小腿',
    category: '单部位专攻',
    warmup: [
      '动态髋关节绕环、世界最伟大拉伸每侧 5 次，激活髋踝活动度',
      '徒手深蹲 2 组 × 15 次 + 弹力带蚌式开合每侧 15 次唤醒臀中肌',
    ],
    cooldown: [
      '站姿单腿抓脚踝拉伸股四头肌每侧 30 秒',
      '坐姿前屈拉伸腘绳肌 + 鸽子式（Pigeon Pose）放松臀大肌每侧 40 秒',
    ],
    slotOrder: [
      { subgroupId: 'legs-quads', restSeconds: 120, role: '复合主打' },
      { subgroupId: 'glutes-maximus', restSeconds: 120, role: '复合主打' },
      { subgroupId: 'legs-hamstrings', restSeconds: 90, role: '精准强化' },
      { subgroupId: 'legs-quads', restSeconds: 75, role: '精准强化' },
      { subgroupId: 'glutes-medius', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'legs-adductors', restSeconds: 60, role: '收尾雕琢' },
      { subgroupId: 'legs-calves', restSeconds: 60, role: '收尾雕琢' },
    ],
  },
  {
    id: 'arms',
    label: '练手臂日',
    subtitle: '二头 + 三头 + 肱肌 + 前臂',
    category: '单部位专攻',
    warmup: [
      '手腕、手肘顺逆时针各绕环 20 次，滑润肘关节',
      '极轻重量绳索下压 + 绳索弯举各 2 组 × 15 次把手臂充血热开',
    ],
    cooldown: [
      '单手过顶屈肘轻拉肘尖，拉伸肱三头肌长头每侧 30 秒',
      '扶墙伸直手臂向后展，拉伸肱二头肌与前臂屈肌每侧 30 秒',
    ],
    slotOrder: [
      { subgroupId: 'arms-triceps', restSeconds: 75, role: '复合主打' },
      { subgroupId: 'arms-biceps', restSeconds: 75, role: '复合主打' },
      { subgroupId: 'arms-triceps', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'arms-biceps', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'arms-brachialis', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'arms-forearms', restSeconds: 45, role: '收尾雕琢' },
      { subgroupId: 'arms-forearms', restSeconds: 45, role: '收尾雕琢' },
    ],
  },
  {
    id: 'core',
    label: '核心专项日',
    subtitle: '腹直肌 + 侧腹 + 深层稳定',
    category: '单部位专攻',
    warmup: [
      '猫牛式脊柱灵活度练习 10 次，放松胸腰椎',
      '仰卧腹式深呼吸 10 次，提前找到下背压地的腹横肌发力感',
    ],
    cooldown: [
      '俯卧眼镜蛇式（Cobra Stretch）轻缓拉伸腹直肌 30 秒 × 2 组',
      '仰卧抱膝左右轻摆放松下背部 30 秒',
    ],
    slotOrder: [
      { subgroupId: 'core-abs', restSeconds: 60, role: '复合主打' },
      { subgroupId: 'core-tva', restSeconds: 60, role: '复合主打' },
      { subgroupId: 'core-obliques', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'core-abs', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'core-obliques', restSeconds: 45, role: '收尾雕琢' },
      { subgroupId: 'core-tva', restSeconds: 45, role: '收尾雕琢' },
      { subgroupId: 'back-lower-erectors', restSeconds: 60, role: '收尾雕琢' },
    ],
  },
  {
    id: 'push',
    label: '三分化 · 推日',
    subtitle: '胸 + 肩前中束 + 三头',
    category: '经典分化',
    warmup: [
      '弹力带肩外旋 + YTWL 肩袖热身 2 组，全面保护肩关节',
      '首个卧推渐进空杆热身 2 组 × 12 次',
    ],
    cooldown: [
      '扶柱拉伸胸大肌 + 过顶拉伸三头长头，每侧各 30 秒',
    ],
    slotOrder: [
      { subgroupId: 'chest-upper', restSeconds: 120, role: '复合主打' },
      { subgroupId: 'chest-mid', restSeconds: 90, role: '复合主打' },
      { subgroupId: 'shoulders-front', restSeconds: 90, role: '精准强化' },
      { subgroupId: 'shoulders-side', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'arms-triceps', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'chest-lower', restSeconds: 60, role: '收尾雕琢' },
      { subgroupId: 'arms-triceps', restSeconds: 60, role: '收尾雕琢' },
    ],
  },
  {
    id: 'pull',
    label: '三分化 · 拉日',
    subtitle: '背 + 肩后束 + 二头',
    category: '经典分化',
    warmup: [
      '泡沫轴放松上背与腋下 60 秒 + 轻重量沉肩下拉热身 2 组 × 15 次',
      '手腕与肘部绕环活动 30 秒',
    ],
    cooldown: [
      '扶立柱拉伸背阔肌与大圆肌每侧 30 秒，伸臂拉伸二头肌 30 秒',
    ],
    slotOrder: [
      { subgroupId: 'back-lats', restSeconds: 90, role: '复合主打' },
      { subgroupId: 'back-mid-rhomboids', restSeconds: 90, role: '复合主打' },
      { subgroupId: 'back-teres-major', restSeconds: 75, role: '精准强化' },
      { subgroupId: 'shoulders-rear', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'arms-biceps', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'arms-brachialis', restSeconds: 60, role: '收尾雕琢' },
      { subgroupId: 'back-lower-erectors', restSeconds: 75, role: '收尾雕琢' },
    ],
  },
  {
    id: 'upper',
    label: '上下肢 · 上肢日',
    subtitle: '胸背对抗 + 肩臂全覆盖',
    category: '经典分化',
    warmup: [
      '弹力带肩外旋 2 组 × 15 次 + 胸椎旋转拉伸 1 分钟',
      '推拉首个复合动作各做 1--2 组轻重量激活',
    ],
    cooldown: [
      '扶柱拉伸胸肌与背阔肌，过顶拉伸三头与二头各 30 秒',
    ],
    slotOrder: [
      { subgroupId: 'chest-upper', restSeconds: 120, role: '复合主打' },
      { subgroupId: 'back-lats', restSeconds: 90, role: '复合主打' },
      { subgroupId: 'back-mid-rhomboids', restSeconds: 90, role: '精准强化' },
      { subgroupId: 'shoulders-side', restSeconds: 60, role: '精准强化' },
      { subgroupId: 'arms-triceps', restSeconds: 60, role: '收尾雕琢' },
      { subgroupId: 'arms-biceps', restSeconds: 60, role: '收尾雕琢' },
      { subgroupId: 'shoulders-rear', restSeconds: 60, role: '收尾雕琢' },
    ],
  },
];

function getAllowedEquipment(venue: TrainingVenue): Set<EquipmentType> {
  if (venue === 'gym') {
    return new Set<EquipmentType>(['gym-machine', 'free-weight', 'cable', 'bodyweight']);
  }
  if (venue === 'free-weight') {
    return new Set<EquipmentType>(['free-weight', 'bodyweight']);
  }
  return new Set<EquipmentType>(['bodyweight', 'free-weight']);
}

function getSlotCount(duration: TrainingDuration): number {
  if (duration === 30) return 4;
  if (duration === 50) return 6;
  return 7;
}

function getCandidates(subgroupId: string, venue: TrainingVenue): Exercise[] {
  const allowed = getAllowedEquipment(venue);
  const allInSub = ALL_EXERCISES.filter((e) => e.subgroupId === subgroupId);

  if (venue === 'home') {
    // 居家模式优先徒手，其次自由重量，最后兜底全部
    const bodyweight = allInSub.filter((e) => e.equipment === 'bodyweight');
    const freeWeight = allInSub.filter((e) => e.equipment === 'free-weight');
    const rest = allInSub.filter((e) => e.equipment !== 'bodyweight' && e.equipment !== 'free-weight');
    return [...bodyweight, ...freeWeight, ...rest];
  }

  const preferred = allInSub.filter((e) => allowed.has(e.equipment));
  const fallback = allInSub.filter((e) => !allowed.has(e.equipment));
  return [...preferred, ...fallback];
}

function estimateSets(setsReps: string): number {
  const match = setsReps.match(/(\d+)\s*(?:--\s*(\d+))?\s*组/);
  if (!match) return 3;
  return Number(match[2] ?? match[1]);
}

export function generateWorkoutPlan(
  focusId: WorkoutFocusId,
  venue: TrainingVenue,
  duration: TrainingDuration,
): GeneratedWorkoutPlan {
  const focus = WORKOUT_FOCUS_OPTIONS.find((f) => f.id === focusId) ?? WORKOUT_FOCUS_OPTIONS[0];
  const targetCount = getSlotCount(duration);
  const slots = focus.slotOrder.slice(0, targetCount);

  const usedExerciseIds = new Set<string>();
  const items: PlannedExerciseItem[] = [];

  slots.forEach((slot, idx) => {
    const candidates = getCandidates(slot.subgroupId, venue);
    const chosen = candidates.find((c) => !usedExerciseIds.has(c.id)) ?? candidates[0];
    if (!chosen) return;
    usedExerciseIds.add(chosen.id);
    items.push({
      slotIndex: idx,
      subgroupId: slot.subgroupId,
      exercise: chosen,
      restSeconds: slot.restSeconds,
      role: slot.role,
      alternativeCount: Math.max(0, candidates.length - 1),
    });
  });

  const totalSets = items.reduce((sum, item) => sum + estimateSets(item.exercise.setsReps), 0);
  const estimatedMinutes = Math.round(
    6 + items.reduce((sum, item) => sum + estimateSets(item.exercise.setsReps) * ((item.restSeconds + 45) / 60), 0),
  );

  return {
    focus,
    venue,
    duration,
    estimatedMinutes,
    totalSets,
    items,
  };
}

/**
 * 原地替换同一细分肌群的备选动作（器械被占时一键切换）
 */
export function swapPlannedExercise(
  plan: GeneratedWorkoutPlan,
  slotIndex: number,
): GeneratedWorkoutPlan {
  const target = plan.items[slotIndex];
  if (!target) return plan;

  const candidates = getCandidates(target.subgroupId, plan.venue);
  if (candidates.length <= 1) return plan;

  const otherUsedIds = new Set(
    plan.items.filter((_, idx) => idx !== slotIndex).map((item) => item.exercise.id),
  );

  const currentPos = candidates.findIndex((c) => c.id === target.exercise.id);
  let nextExercise: Exercise | null = null;

  // 优先找未被其他槽位占用的下一个备选
  for (let offset = 1; offset <= candidates.length; offset++) {
    const candidate = candidates[(currentPos + offset) % candidates.length];
    if (!otherUsedIds.has(candidate.id) && candidate.id !== target.exercise.id) {
      nextExercise = candidate;
      break;
    }
  }

  if (!nextExercise) {
    nextExercise = candidates[(currentPos + 1) % candidates.length];
  }

  const nextItems = plan.items.map((item, idx) =>
    idx === slotIndex ? { ...item, exercise: nextExercise! } : item,
  );
  const totalSets = nextItems.reduce((sum, item) => sum + estimateSets(item.exercise.setsReps), 0);

  return {
    ...plan,
    totalSets,
    items: nextItems,
  };
}
