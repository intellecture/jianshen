import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  ExternalLink,
  Link2,
  RotateCcw,
  Search,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import type { Exercise, MuscleSubgroup } from '../types';
import {
  type CustomVideoOverride,
  getBilibiliSearchUrl,
  getEmbedUrl,
  getWatchUrl,
  getYoutubeSearchUrl,
  parseVideoUrl,
} from '../utils/video';

interface ExerciseDetailModalProps {
  exercise: Exercise | null;
  subgroup?: MuscleSubgroup;
  isInPlan: boolean;
  customVideo?: CustomVideoOverride;
  onClose: () => void;
  onTogglePlan: (exerciseId: string) => void;
  onSaveCustomVideo: (exerciseId: string, override: CustomVideoOverride | null) => void;
}

export function ExerciseDetailModal({
  exercise,
  subgroup,
  isInPlan,
  customVideo,
  onClose,
  onTogglePlan,
  onSaveCustomVideo,
}: ExerciseDetailModalProps) {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    setShowCustomInput(false);
    setUrlInput(customVideo?.rawUrl ?? '');
    setUrlError('');
  }, [exercise?.id, customVideo?.rawUrl]);

  useEffect(() => {
    if (!exercise) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [exercise, onClose]);

  if (!exercise) return null;

  const activeVideo = customVideo
    ? {
        platform: customVideo.platform,
        videoId: customVideo.videoId,
        startSeconds: customVideo.startSeconds,
        endSeconds: undefined,
      }
    : exercise.video;

  const embedUrl = getEmbedUrl(activeVideo);
  const watchUrl = getWatchUrl(activeVideo);
  const bilibiliSearchUrl = getBilibiliSearchUrl(exercise.video.searchQuery);
  const youtubeSearchUrl = getYoutubeSearchUrl(`${exercise.englishName} Jeff Nippard`);

  const handleApplyCustomUrl = () => {
    const parsed = parseVideoUrl(urlInput);
    if (!parsed) {
      setUrlError('未能识别有效链接，请粘贴包含 BV 号的 B站链接或 YouTube 视频链接。');
      return;
    }
    onSaveCustomVideo(exercise.id, parsed);
    setUrlError('');
    setShowCustomInput(false);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${exercise.name} 视频与动作精讲`}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部标题栏 */}
        <div className="relative z-20 flex shrink-0 items-start justify-between gap-4 border-b border-slate-800 bg-slate-900 px-5 py-4 sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-300">
                黄金动作 #{exercise.rank}
              </span>
              {subgroup && (
                <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                  {subgroup.name}
                </span>
              )}
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                {exercise.equipmentLabel}
              </span>
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-amber-300/90">
                {exercise.difficulty}
              </span>
            </div>
            <h2 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">{exercise.name}</h2>
            <p className="text-xs text-slate-400">{exercise.englishName}</p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onTogglePlan(exercise.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                isInPlan
                  ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {isInPlan ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
              {isInPlan ? '已在训练单' : '加入训练单'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              aria-label="关闭弹窗"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 可滚动主体 */}
        <div className="relative z-10 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {/* 视频播放区 */}
          <div className="isolate overflow-hidden rounded-xl border border-slate-800 bg-black">
            {embedUrl ? (
              <div className="relative aspect-video w-full">
                <iframe
                  src={embedUrl}
                  title={exercise.video.title}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="flex aspect-video w-full items-center justify-center text-sm text-slate-400">
                暂未配置内嵌视频，请点击下方按钮前往平台搜索或粘贴自定义链接
              </div>
            )}

            {/* 视频信息与操作条 */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-950/90 px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2 text-slate-300">
                <span className="rounded bg-slate-800 px-1.5 py-0.5 font-medium text-emerald-300">
                  {activeVideo.platform === 'bilibili' ? 'B站精讲' : 'YouTube 精讲'}
                </span>
                {!customVideo && exercise.video.durationLabel && (
                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-medium text-emerald-300">
                    约 {exercise.video.durationLabel}
                  </span>
                )}
                <span className="font-medium text-white">
                  {customVideo ? '已替换为你自定义的视频链接' : exercise.video.creator}
                </span>
                {!customVideo && <span className="hidden text-slate-400 sm:inline">-- {exercise.video.title}</span>}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {watchUrl && (
                  <a
                    href={watchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-slate-200 transition hover:bg-slate-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    原站打开
                  </a>
                )}
                <a
                  href={bilibiliSearchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-pink-500/15 px-2.5 py-1 text-pink-300 transition hover:bg-pink-500/25"
                >
                  <Search className="h-3.5 w-3.5" />
                  B站搜更多
                </a>
                <a
                  href={youtubeSearchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-red-500/15 px-2.5 py-1 text-red-300 transition hover:bg-red-500/25"
                >
                  <Search className="h-3.5 w-3.5" />
                  YouTube 搜
                </a>
                <button
                  type="button"
                  onClick={() => setShowCustomInput((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-slate-300 transition hover:bg-slate-700 hover:text-white"
                >
                  <Link2 className="h-3.5 w-3.5" />
                  替换视频
                </button>
              </div>
            </div>

            {/* 音频与体验微提示 */}
            <div className="border-t border-slate-800/70 bg-slate-950/70 px-4 py-1.5 text-[11px] text-slate-400">
              提示：已关闭静音并设为点击播放；若个别浏览器仍默认静音，请点击播放器右下角音量图标取消静音，或点上方「原站打开」。
            </div>

            {/* 自定义视频链接输入框 */}
            {showCustomInput && (
              <div className="border-t border-slate-800 bg-slate-900/95 p-3.5">
                <p className="text-xs text-slate-300">
                  粘贴你收藏的 B站视频链接（支持带 <code className="text-emerald-300">?t=秒数</code>）或 YouTube 链接，自动保存在本机浏览器中：
                </p>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="例如：https://www.bilibili.com/video/BV1Xm421t7oZ/?t=45"
                    className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleApplyCustomUrl}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-500"
                    >
                      保存并切换
                    </button>
                    {customVideo && (
                      <button
                        type="button"
                        onClick={() => {
                          onSaveCustomVideo(exercise.id, null);
                          setUrlInput('');
                          setShowCustomInput(false);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-slate-700"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        恢复默认
                      </button>
                    )}
                  </div>
                </div>
                {urlError && <p className="mt-1.5 text-xs text-rose-400">{urlError}</p>}
              </div>
            )}
          </div>

          {/* 文字精讲区 */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {/* 目标发力感 */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 md:col-span-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <Sparkles className="h-4 w-4" />
                核心发力感（脑肌联结）
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{exercise.mindMuscleCue}</p>
            </div>

            {/* 3 步标准动作轨迹 */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <CheckCircle2 className="h-4 w-4 text-sky-400" />
                标准动作轨迹（3 步拆解）
              </div>
              <ol className="mt-3 space-y-2.5">
                {exercise.executionSteps.map((step, idx) => (
                  <li key={step} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-xs font-bold text-sky-300">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 常见代偿与避坑 */}
            <div className="flex flex-col gap-4">
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-rose-300">
                  <AlertTriangle className="h-4 w-4" />
                  常见代偿与避坑
                </div>
                <ul className="mt-2.5 space-y-2">
                  {exercise.commonMistakes.map((mistake) => (
                    <li key={mistake} className="text-sm leading-relaxed text-slate-300">
                      • {mistake}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 呼吸与推荐容量 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                  <Wind className="h-4 w-4" />
                  呼吸节奏与推荐容量
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  <span className="font-medium text-slate-200">呼吸：</span>
                  {exercise.breathing}
                </p>
                <p className="mt-1.5 text-sm text-slate-300">
                  <span className="font-medium text-slate-200">推荐容量：</span>
                  <span className="font-semibold text-emerald-300">{exercise.setsReps}</span>
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-800 pt-2.5">
                  <span className="text-xs text-slate-500">参考博主：</span>
                  {exercise.referenceCreators.map((creator) => (
                    <span
                      key={creator}
                      className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                    >
                      {creator}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
