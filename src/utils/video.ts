import type { VideoPlatform, VideoReference } from '../types';

export interface CustomVideoOverride {
  platform: VideoPlatform;
  videoId: string;
  startSeconds?: number;
  rawUrl: string;
}

const STORAGE_KEY = 'muscle-guide-custom-videos-v1';

export function loadCustomVideos(): Record<string, CustomVideoOverride> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, CustomVideoOverride>;
  } catch {
    return {};
  }
}

export function saveCustomVideo(exerciseId: string, override: CustomVideoOverride | null): Record<string, CustomVideoOverride> {
  const current = loadCustomVideos();
  if (override === null) {
    delete current[exerciseId];
  } else {
    current[exerciseId] = override;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // 忽略本地存储空间异常
  }
  return current;
}

/**
 * 解析用户粘贴的 B站 或 YouTube 视频链接（支持提取 BV 号、YouTube ID 与 t= 秒数）
 */
export function parseVideoUrl(input: string): CustomVideoOverride | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // 1. 匹配 B站 BV 号（支持纯 BV 号或完整链接）
  const bvMatch = trimmed.match(/(BV[0-9A-Za-z]{10})/);
  if (bvMatch) {
    const tMatch = trimmed.match(/[?&]t=(\d+)/);
    return {
      platform: 'bilibili',
      videoId: bvMatch[1],
      startSeconds: tMatch ? Number(tMatch[1]) : undefined,
      rawUrl: trimmed,
    };
  }

  // 2. 匹配 YouTube 链接（watch?v=、youtu.be/、shorts/、embed/）
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
  );
  if (ytMatch) {
    const tMatch = trimmed.match(/[?&](?:t|start)=(\d+)/);
    return {
      platform: 'youtube',
      videoId: ytMatch[1],
      startSeconds: tMatch ? Number(tMatch[1]) : undefined,
      rawUrl: trimmed,
    };
  }

  return null;
}

export function getEmbedUrl(
  video: Pick<VideoReference, 'platform' | 'videoId' | 'startSeconds' | 'endSeconds'>,
): string | null {
  if (!video.videoId) return null;
  if (video.platform === 'bilibili') {
    const tParam = video.startSeconds ? `&t=${video.startSeconds}` : '';
    // 使用 B站官方最精简外链参数（去掉 high_quality=1，避免 iOS Safari 跨域 iframe 不支持 MSE/DASH 流导致黑屏）
    return `https://player.bilibili.com/player.html?isOutside=true&bvid=${video.videoId}&p=1&danmaku=0&autoplay=0${tParam}`;
  }
  const startParam = video.startSeconds ? `&start=${video.startSeconds}` : '';
  const endParam = video.endSeconds ? `&end=${video.endSeconds}` : '';
  return `https://www.youtube.com/embed/${video.videoId}?rel=0&autoplay=0&mute=0${startParam}${endParam}`;
}

export function getWatchUrl(video: Pick<VideoReference, 'platform' | 'videoId' | 'startSeconds'>): string | null {
  if (!video.videoId) return null;
  if (video.platform === 'bilibili') {
    const tParam = video.startSeconds ? `?t=${video.startSeconds}` : '';
    return `https://www.bilibili.com/video/${video.videoId}/${tParam}`;
  }
  const tParam = video.startSeconds ? `&t=${video.startSeconds}s` : '';
  return `https://www.youtube.com/watch?v=${video.videoId}${tParam}`;
}

export function getBilibiliSearchUrl(query: string): string {
  return `https://search.bilibili.com/all?keyword=${encodeURIComponent(query)}`;
}

export function getYoutubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
