import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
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

    // 接入浏览器历史栈，支持 iPhone Safari 右滑手势 / 手机返回键直接退出视频回到上一页
    const marker = { muscleGuideVideoModal: exercise.id };
    window.history.pushState(marker, '');
    let closedByPop = false;
    const handlePop = () => {
      closedByPop = true;
      onClose();
    };
    window.addEventListener('popstate', handlePop);

    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('popstate', handlePop);
      if (!closedByPop && window.history.state?.muscleGuideVideoModal === exercise.id) {
        window.history.back();
      }
    };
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
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${exercise.name} 视频与动作精讲`}
    >
      <div
        className="relative flex h-full w-full flex-col overflow-hidden bg-slate-900 shadow-2xl sm:h-auto sm:max-h-[92vh] sm:max-w-4xl sm:rounded-2xl sm:border sm:border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部返回与标题栏（iOS 手机端醒目大号返回按钮，彻底避免点不到关闭） */}
        <div className="relative z-20 flex shrink-0 items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 active:scale-95"
              aria-label="返回上一页"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>返回</span>
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  NO.{exercise.rank}
                </span>
                {subgroup && (
                  <span className="hidden rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300 sm:inline">
                    {subgroup.name}
                  </span>
                )}
                <span className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-400">
                  {exercise.equipmentLabel}
                </span>
                <span className="hidden rounded-md bg-slate-800 px-1.5 py-0.5 text-[11px] text-amber-300/90 sm:inline">
                  {exercise.difficulty}
                </span>
              </div>
              <h2 className="mt-0.5 truncate text-base font-bold text-white sm:text-xl">{exercise.name}</h2>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onTogglePlan(exercise.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition ${
                isInPlan
                  ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {isInPlan ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
              <span className="hidden sm:inline">{isInPlan ? '已在训练单' : '加入训练单'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="hidden rounded-xl p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white sm:inline-flex"
              aria-label="关闭弹窗"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 可滚动主体 */}
        <div className="relative z-10 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {/* 视频播放区 */}
          <div className="isolate overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            {embedUrl ? (
              <div className="relative aspect-video w-full bg-slate-950">
                <iframe
                  key={embedUrl}
                  src={embedUrl}
                  title={exercise.video.title}
                  className="h-full w-full border-0"
                  scrolling="no"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="flex aspect-video w-full items-center justify-center text-sm text-slate-400">
                暂未配置内嵌视频，请点击下方按钮前往平台搜索或粘贴自定义链接
              </div>
            )}

            {/* 手机端醒目兜底入口：iOS Safari / PWA 拦截跨域 iframe 时一键直达 B站 App 或原站秒播 */}
            {watchUrl && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900/90 px-4 py-2.5">
                <span className="text-xs text-slate-300">
                  手机内嵌如黑屏或无声，点右侧直接跳 B站秒播：
                </span>
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-pink-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-pink-500 active:scale-95"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  在 B站 / 原站直接播放
                </a>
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

            {/* 音频与外链防拦截微提示 */}
            <div className="border-t border-slate-800/70 bg-slate-950/70 px-4 py-1.5 text-[11px] text-slate-400">
              说明：iOS Safari / 桌面 PWA 模式会限制部分 B站跨域内嵌播放；遇到黑屏直接点上方粉色「在 B站 / 原站直接播放」按钮即可唤起 B站秒看。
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

        {/* 移动端底部固定返回条（单手握持也能随时退出） */}
        <div className="relative z-20 flex shrink-0 items-center gap-2 border-t border-slate-800 bg-slate-900 px-4 py-3 sm:hidden">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white active:scale-[0.99]"
          >
            <ArrowLeft className="h-4 w-4" />
            返回上一页
          </button>
        </div>
      </div>
    </div>
  );
}
