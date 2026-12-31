export type EquipmentType = 'gym-machine' | 'free-weight' | 'cable' | 'bodyweight';

export type DifficultyLevel = '新手友好' | '进阶推荐' | '高阶精准';

export type VideoPlatform = 'bilibili' | 'youtube';

export interface VideoReference {
  platform: VideoPlatform;
  /** B站 BV 号（如 BV1xx411c7mD）或 YouTube 11 位 ID */
  videoId?: string;
  /** 建议起始播放秒数 */
  startSeconds?: number;
  /** 建议结束播放秒数（YouTube 支持） */
  endSeconds?: number;
  /** 视频时长标注（如 01:25） */
  durationLabel?: string;
  /** 推荐博主名称 */
  creator: string;
  /** 视频标题说明 */
  title: string;
  /** 备用直达搜索关键词（当用户想看更多博主或外链受限时一键打开） */
  searchQuery: string;
}

export interface Exercise {
  id: string;
  name: string;
  englishName: string;
  subgroupId: string;
  rank: 1 | 2 | 3;
  equipment: EquipmentType;
  equipmentLabel: string;
  difficulty: DifficultyLevel;
  /** 一句话核心定位 */
  tagline: string;
  /** 目标发力感描述 */
  mindMuscleCue: string;
  /** 3 步标准动作轨迹 */
  executionSteps: string[];
  /** 呼吸节奏 */
  breathing: string;
  /** 常见代偿与避坑 */
  commonMistakes: string[];
  /** 推荐组数与次数 */
  setsReps: string;
  /** 主推教学视频 */
  video: VideoReference;
  /** 权威参考来源标签（如 谭成义 / 凯圣王 / Jeff Nippard） */
  referenceCreators: string[];
}

export interface MuscleSubgroup {
  id: string;
  name: string;
  englishName: string;
  regionId: string;
  /** 一句话解剖定位与视觉作用 */
  summary: string;
  /** 核心生物力学功能 */
  biomechanics: string;
  /** 训练核心原则 */
  trainingTip: string;
  /** 是否已完成首期内容上线 */
  available: boolean;
  /** 徽章颜色主题 */
  accentColor?: string;
}

export interface BodyRegion {
  id: string;
  name: string;
  englishName: string;
  available: boolean;
  subgroups: MuscleSubgroup[];
}
