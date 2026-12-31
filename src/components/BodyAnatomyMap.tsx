import { useState } from 'react';
import { BackAnatomySvg } from './BackAnatomySvg';

export type AnatomyViewMode = 'back-detail' | 'front-full' | 'back-full';

interface BodyAnatomyMapProps {
  selectedSubgroupId: string;
  viewMode: AnatomyViewMode;
  onChangeViewMode: (mode: AnatomyViewMode) => void;
  onSelectSubgroup: (subgroupId: string) => void;
}

export function getRecommendedViewMode(subgroupId: string): AnatomyViewMode {
  if (subgroupId.startsWith('back-')) return 'back-detail';
  const backFullIds = new Set([
    'shoulders-rear',
    'shoulders-rotator',
    'arms-triceps',
    'glutes-maximus',
    'glutes-medius',
    'legs-hamstrings',
    'legs-calves',
  ]);
  if (backFullIds.has(subgroupId)) return 'back-full';
  return 'front-full';
}

interface ZoneProps {
  selectedSubgroupId: string;
  onSelectSubgroup: (subgroupId: string) => void;
}

function FrontBodySvg({ selectedSubgroupId, onSelectSubgroup }: ZoneProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const isActive = (id: string) => selectedSubgroupId === id;
  const isHot = (id: string) => hoveredId === id || selectedSubgroupId === id;
  const fillOf = (id: string, color: string) => (isHot(id) ? color : '#334155');
  const opOf = (id: string) => (isActive(id) ? 0.92 : hoveredId === id ? 0.72 : 0.56);

  const labels = [
    { id: 'shoulders-side', text: '三角肌中束', color: '#eab308', lx: 78, ly: 86, sx: 130, sy: 92, align: 'end' as const },
    { id: 'chest-upper', text: '上胸', color: '#f97316', lx: 322, ly: 88, sx: 222, sy: 94, align: 'start' as const },
    { id: 'chest-mid', text: '中胸', color: '#ef4444', lx: 322, ly: 112, sx: 228, sy: 112, align: 'start' as const },
    { id: 'chest-lower', text: '下胸', color: '#ec4899', lx: 322, ly: 136, sx: 224, sy: 128, align: 'start' as const },
    { id: 'arms-biceps', text: '肱二头肌', color: '#3b82f6', lx: 78, ly: 138, sx: 124, sy: 138, align: 'end' as const },
    { id: 'arms-forearms', text: '前臂肌群', color: '#64748b', lx: 78, ly: 184, sx: 112, sy: 184, align: 'end' as const },
    { id: 'core-abs', text: '腹直肌', color: '#f97316', lx: 322, ly: 170, sx: 210, sy: 170, align: 'start' as const },
    { id: 'core-obliques', text: '腹斜肌', color: '#fb923c', lx: 322, ly: 196, sx: 234, sy: 192, align: 'start' as const },
    { id: 'core-tva', text: '腹横肌(深层)', color: '#38bdf8', lx: 322, ly: 220, sx: 212, sy: 214, align: 'start' as const },
    { id: 'legs-quads', text: '股四头肌', color: '#22c55e', lx: 78, ly: 274, sx: 168, sy: 274, align: 'end' as const },
    { id: 'legs-adductors', text: '大腿内收肌', color: '#06b6d4', lx: 322, ly: 276, sx: 212, sy: 270, align: 'start' as const },
  ];

  return (
    <svg viewBox="0 0 420 400" className="w-full max-w-[420px] select-none" role="img" aria-label="全身正面肌群交互解剖图">
      <defs>
        <radialGradient id="frontHalo" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="rgba(59, 130, 246, 0.14)" />
          <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="180" fill="url(#frontHalo)" />

      {/* 正面人体基础轮廓 */}
      <g fill="#1e293b" stroke="#475569" strokeWidth="1.4">
        <ellipse cx="200" cy="34" rx="18" ry="22" />
        <path d="M 188 52 L 186 70 L 214 70 L 212 52 Z" />
        {/* 躯干 + 髋 */}
        <path d="M 186 68 L 146 76 C 132 82, 126 96, 132 118 L 148 164 L 154 224 L 246 224 L 252 164 L 268 118 C 274 96, 268 82, 254 76 L 214 68 Z" />
        {/* 左/右臂 */}
        <path d="M 132 86 L 112 146 L 102 208 L 118 210 L 130 156 L 142 112 Z" />
        <path d="M 268 86 L 288 146 L 298 208 L 282 210 L 270 156 L 258 112 Z" />
        {/* 左/右腿 */}
        <path d="M 154 224 L 148 308 L 154 382 L 178 382 L 188 308 L 198 238 L 202 238 L 212 308 L 222 382 L 246 382 L 252 308 L 246 224 Z" />
      </g>

      {/* 三角肌前束 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('shoulders-front')}
        onMouseEnter={() => setHoveredId('shoulders-front')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <ellipse cx="144" cy="92" rx="11" ry="13" fill={fillOf('shoulders-front', '#f59e0b')} fillOpacity={opOf('shoulders-front')} stroke="#64748b" />
        <ellipse cx="256" cy="92" rx="11" ry="13" fill={fillOf('shoulders-front', '#f59e0b')} fillOpacity={opOf('shoulders-front')} stroke="#64748b" />
      </g>

      {/* 三角肌中束 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('shoulders-side')}
        onMouseEnter={() => setHoveredId('shoulders-side')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 134 80 C 122 86, 120 104, 128 114 L 138 106 Z" fill={fillOf('shoulders-side', '#eab308')} fillOpacity={opOf('shoulders-side')} stroke="#64748b" />
        <path d="M 266 80 C 278 86, 280 104, 272 114 L 262 106 Z" fill={fillOf('shoulders-side', '#eab308')} fillOpacity={opOf('shoulders-side')} stroke="#64748b" />
      </g>

      {/* 上胸 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('chest-upper')}
        onMouseEnter={() => setHoveredId('chest-upper')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 156 86 L 198 86 L 198 100 L 152 100 Z" fill={fillOf('chest-upper', '#f97316')} fillOpacity={opOf('chest-upper')} stroke="#64748b" />
        <path d="M 202 86 L 244 86 L 248 100 L 202 100 Z" fill={fillOf('chest-upper', '#f97316')} fillOpacity={opOf('chest-upper')} stroke="#64748b" />
      </g>

      {/* 中胸 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('chest-mid')}
        onMouseEnter={() => setHoveredId('chest-mid')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 152 102 L 198 102 L 198 120 L 156 120 Z" fill={fillOf('chest-mid', '#ef4444')} fillOpacity={opOf('chest-mid')} stroke="#64748b" />
        <path d="M 202 102 L 248 102 L 244 120 L 202 120 Z" fill={fillOf('chest-mid', '#ef4444')} fillOpacity={opOf('chest-mid')} stroke="#64748b" />
      </g>

      {/* 下胸 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('chest-lower')}
        onMouseEnter={() => setHoveredId('chest-lower')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 158 122 L 198 122 L 198 134 C 180 136, 164 132, 158 122 Z" fill={fillOf('chest-lower', '#ec4899')} fillOpacity={opOf('chest-lower')} stroke="#64748b" />
        <path d="M 202 122 L 242 122 C 236 132, 220 136, 202 134 Z" fill={fillOf('chest-lower', '#ec4899')} fillOpacity={opOf('chest-lower')} stroke="#64748b" />
      </g>

      {/* 肱二头肌 + 肱肌 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('arms-biceps')}
        onMouseEnter={() => setHoveredId('arms-biceps')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <ellipse cx="126" cy="136" rx="8" ry="18" transform="rotate(10 126 136)" fill={fillOf('arms-biceps', '#3b82f6')} fillOpacity={opOf('arms-biceps')} stroke="#64748b" />
        <ellipse cx="274" cy="136" rx="8" ry="18" transform="rotate(-10 274 136)" fill={fillOf('arms-biceps', '#3b82f6')} fillOpacity={opOf('arms-biceps')} stroke="#64748b" />
      </g>

      {/* 前臂 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('arms-forearms')}
        onMouseEnter={() => setHoveredId('arms-forearms')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 114 158 L 126 162 L 116 206 L 105 204 Z" fill={fillOf('arms-forearms', '#94a3b8')} fillOpacity={opOf('arms-forearms')} stroke="#64748b" />
        <path d="M 286 158 L 274 162 L 284 206 L 295 204 Z" fill={fillOf('arms-forearms', '#94a3b8')} fillOpacity={opOf('arms-forearms')} stroke="#64748b" />
      </g>

      {/* 腹直肌 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('core-abs')}
        onMouseEnter={() => setHoveredId('core-abs')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <rect x="180" y="140" width="40" height="62" rx="8" fill={fillOf('core-abs', '#f97316')} fillOpacity={opOf('core-abs')} stroke="#64748b" />
        <line x1="200" y1="142" x2="200" y2="200" stroke="#0f172a" strokeWidth="1.2" opacity="0.6" />
        <line x1="182" y1="160" x2="218" y2="160" stroke="#0f172a" strokeWidth="1.2" opacity="0.6" />
        <line x1="182" y1="180" x2="218" y2="180" stroke="#0f172a" strokeWidth="1.2" opacity="0.6" />
      </g>

      {/* 腹斜肌 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('core-obliques')}
        onMouseEnter={() => setHoveredId('core-obliques')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 158 142 L 176 144 L 176 204 L 160 202 Z" fill={fillOf('core-obliques', '#fb923c')} fillOpacity={opOf('core-obliques')} stroke="#64748b" />
        <path d="M 242 142 L 224 144 L 224 204 L 240 202 Z" fill={fillOf('core-obliques', '#fb923c')} fillOpacity={opOf('core-obliques')} stroke="#64748b" />
      </g>

      {/* 腹横肌深层带 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('core-tva')}
        onMouseEnter={() => setHoveredId('core-tva')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <rect x="166" y="206" width="68" height="16" rx="6" fill={fillOf('core-tva', '#38bdf8')} fillOpacity={opOf('core-tva')} stroke="#64748b" />
      </g>

      {/* 股四头肌 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('legs-quads')}
        onMouseEnter={() => setHoveredId('legs-quads')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 156 234 L 184 234 L 180 306 L 154 306 Z" fill={fillOf('legs-quads', '#22c55e')} fillOpacity={opOf('legs-quads')} stroke="#64748b" />
        <path d="M 216 234 L 244 234 L 246 306 L 220 306 Z" fill={fillOf('legs-quads', '#22c55e')} fillOpacity={opOf('legs-quads')} stroke="#64748b" />
      </g>

      {/* 大腿内收肌 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('legs-adductors')}
        onMouseEnter={() => setHoveredId('legs-adductors')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 186 236 L 198 238 L 190 298 L 182 298 Z" fill={fillOf('legs-adductors', '#06b6d4')} fillOpacity={opOf('legs-adductors')} stroke="#64748b" />
        <path d="M 214 236 L 202 238 L 210 298 L 218 298 Z" fill={fillOf('legs-adductors', '#06b6d4')} fillOpacity={opOf('legs-adductors')} stroke="#64748b" />
      </g>

      {/* 牵引文字标签 */}
      {labels.map((item) => {
        const active = isActive(item.id);
        const hot = isHot(item.id);
        return (
          <g
            key={item.id}
            className="cursor-pointer"
            onClick={() => onSelectSubgroup(item.id)}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <line
              x1={item.sx}
              y1={item.sy}
              x2={item.align === 'start' ? item.lx - 6 : item.lx + 6}
              y2={item.ly}
              stroke={hot ? item.color : '#64748b'}
              strokeWidth={active ? 1.7 : 1}
              strokeDasharray={active ? undefined : '2 2'}
            />
            <circle cx={item.sx} cy={item.sy} r={active ? 3.5 : 2.5} fill={hot ? item.color : '#94a3b8'} />
            <text
              x={item.lx}
              y={item.ly + 4}
              textAnchor={item.align}
              fill={hot ? '#f8fafc' : '#cbd5e1'}
              fontSize="11.5"
              fontWeight={active ? '700' : '500'}
            >
              {item.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function BackBodySvg({ selectedSubgroupId, onSelectSubgroup }: ZoneProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const isActive = (id: string) => selectedSubgroupId === id;
  const isHot = (id: string) => hoveredId === id || selectedSubgroupId === id;
  const fillOf = (id: string, color: string) => (isHot(id) ? color : '#334155');
  const opOf = (id: string) => (isActive(id) ? 0.92 : hoveredId === id ? 0.72 : 0.56);

  const labels = [
    { id: 'shoulders-rear', text: '三角肌后束', color: '#a855f7', lx: 78, ly: 86, sx: 138, sy: 92, align: 'end' as const },
    { id: 'shoulders-rotator', text: '肩袖肌群', color: '#14b8a6', lx: 322, ly: 96, sx: 244, sy: 104, align: 'start' as const },
    { id: 'arms-triceps', text: '肱三头肌', color: '#0ea5e9', lx: 78, ly: 138, sx: 124, sy: 138, align: 'end' as const },
    { id: 'back-lats', text: '背部 5 细分', color: '#3b82f6', lx: 322, ly: 146, sx: 234, sy: 146, align: 'start' as const },
    { id: 'glutes-medius', text: '臀中肌(上臀)', color: '#f472b6', lx: 78, ly: 214, sx: 162, sy: 214, align: 'end' as const },
    { id: 'glutes-maximus', text: '臀大肌', color: '#ec4899', lx: 322, ly: 234, sx: 224, sy: 234, align: 'start' as const },
    { id: 'legs-hamstrings', text: '腘绳肌(大腿后)', color: '#10b981', lx: 78, ly: 284, sx: 168, sy: 284, align: 'end' as const },
    { id: 'legs-calves', text: '小腿肌群', color: '#14b8a6', lx: 322, ly: 344, sx: 232, sy: 344, align: 'start' as const },
  ];

  return (
    <svg viewBox="0 0 420 400" className="w-full max-w-[420px] select-none" role="img" aria-label="全身背面肌群交互解剖图">
      <defs>
        <radialGradient id="backFullHalo" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="rgba(236, 72, 153, 0.14)" />
          <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="180" fill="url(#backFullHalo)" />

      {/* 背面人体基础轮廓 */}
      <g fill="#1e293b" stroke="#475569" strokeWidth="1.4">
        <ellipse cx="200" cy="34" rx="18" ry="22" />
        <path d="M 188 52 L 186 70 L 214 70 L 212 52 Z" />
        <path d="M 186 68 L 146 76 C 132 82, 126 96, 132 118 L 148 164 L 154 224 L 246 224 L 252 164 L 268 118 C 274 96, 268 82, 254 76 L 214 68 Z" />
        <path d="M 132 86 L 112 146 L 102 208 L 118 210 L 130 156 L 142 112 Z" />
        <path d="M 268 86 L 288 146 L 298 208 L 282 210 L 270 156 L 258 112 Z" />
        <path d="M 154 224 L 148 308 L 154 382 L 178 382 L 188 308 L 198 238 L 202 238 L 212 308 L 222 382 L 246 382 L 252 308 L 246 224 Z" />
      </g>

      {/* 三角肌后束 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('shoulders-rear')}
        onMouseEnter={() => setHoveredId('shoulders-rear')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <ellipse cx="140" cy="94" rx="12" ry="12" fill={fillOf('shoulders-rear', '#a855f7')} fillOpacity={opOf('shoulders-rear')} stroke="#64748b" />
        <ellipse cx="260" cy="94" rx="12" ry="12" fill={fillOf('shoulders-rear', '#a855f7')} fillOpacity={opOf('shoulders-rear')} stroke="#64748b" />
      </g>

      {/* 肩袖深层 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('shoulders-rotator')}
        onMouseEnter={() => setHoveredId('shoulders-rotator')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <ellipse cx="158" cy="106" rx="10" ry="8" fill={fillOf('shoulders-rotator', '#14b8a6')} fillOpacity={opOf('shoulders-rotator')} stroke="#64748b" />
        <ellipse cx="242" cy="106" rx="10" ry="8" fill={fillOf('shoulders-rotator', '#14b8a6')} fillOpacity={opOf('shoulders-rotator')} stroke="#64748b" />
      </g>

      {/* 背部快速入口 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('back-lats')}
        onMouseEnter={() => setHoveredId('back-lats')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 162 118 L 238 118 L 232 192 L 168 192 Z" fill={fillOf('back-lats', '#3b82f6')} fillOpacity={opOf('back-lats')} stroke="#64748b" />
      </g>

      {/* 肱三头肌 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('arms-triceps')}
        onMouseEnter={() => setHoveredId('arms-triceps')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <ellipse cx="126" cy="136" rx="8" ry="19" transform="rotate(10 126 136)" fill={fillOf('arms-triceps', '#0ea5e9')} fillOpacity={opOf('arms-triceps')} stroke="#64748b" />
        <ellipse cx="274" cy="136" rx="8" ry="19" transform="rotate(-10 274 136)" fill={fillOf('arms-triceps', '#0ea5e9')} fillOpacity={opOf('arms-triceps')} stroke="#64748b" />
      </g>

      {/* 臀中肌 / 上臀 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('glutes-medius')}
        onMouseEnter={() => setHoveredId('glutes-medius')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 154 202 C 166 196, 184 198, 194 210 L 154 222 Z" fill={fillOf('glutes-medius', '#f472b6')} fillOpacity={opOf('glutes-medius')} stroke="#64748b" />
        <path d="M 246 202 C 234 196, 216 198, 206 210 L 246 222 Z" fill={fillOf('glutes-medius', '#f472b6')} fillOpacity={opOf('glutes-medius')} stroke="#64748b" />
      </g>

      {/* 臀大肌 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('glutes-maximus')}
        onMouseEnter={() => setHoveredId('glutes-maximus')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 154 218 L 198 216 L 198 250 C 178 256, 158 246, 154 218 Z" fill={fillOf('glutes-maximus', '#ec4899')} fillOpacity={opOf('glutes-maximus')} stroke="#64748b" />
        <path d="M 246 218 L 202 216 L 202 250 C 222 256, 242 246, 246 218 Z" fill={fillOf('glutes-maximus', '#ec4899')} fillOpacity={opOf('glutes-maximus')} stroke="#64748b" />
      </g>

      {/* 腘绳肌 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('legs-hamstrings')}
        onMouseEnter={() => setHoveredId('legs-hamstrings')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <path d="M 156 254 L 192 254 L 186 312 L 154 312 Z" fill={fillOf('legs-hamstrings', '#10b981')} fillOpacity={opOf('legs-hamstrings')} stroke="#64748b" />
        <path d="M 208 254 L 244 254 L 246 312 L 214 312 Z" fill={fillOf('legs-hamstrings', '#10b981')} fillOpacity={opOf('legs-hamstrings')} stroke="#64748b" />
      </g>

      {/* 小腿 */}
      <g
        className="cursor-pointer"
        onClick={() => onSelectSubgroup('legs-calves')}
        onMouseEnter={() => setHoveredId('legs-calves')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <ellipse cx="168" cy="346" rx="12" ry="26" fill={fillOf('legs-calves', '#14b8a6')} fillOpacity={opOf('legs-calves')} stroke="#64748b" />
        <ellipse cx="232" cy="346" rx="12" ry="26" fill={fillOf('legs-calves', '#14b8a6')} fillOpacity={opOf('legs-calves')} stroke="#64748b" />
      </g>

      {labels.map((item) => {
        const active = isActive(item.id);
        const hot = isHot(item.id);
        return (
          <g
            key={item.id}
            className="cursor-pointer"
            onClick={() => onSelectSubgroup(item.id)}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <line
              x1={item.sx}
              y1={item.sy}
              x2={item.align === 'start' ? item.lx - 6 : item.lx + 6}
              y2={item.ly}
              stroke={hot ? item.color : '#64748b'}
              strokeWidth={active ? 1.7 : 1}
              strokeDasharray={active ? undefined : '2 2'}
            />
            <circle cx={item.sx} cy={item.sy} r={active ? 3.5 : 2.5} fill={hot ? item.color : '#94a3b8'} />
            <text
              x={item.lx}
              y={item.ly + 4}
              textAnchor={item.align}
              fill={hot ? '#f8fafc' : '#cbd5e1'}
              fontSize="11.5"
              fontWeight={active ? '700' : '500'}
            >
              {item.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function BodyAnatomyMap({
  selectedSubgroupId,
  viewMode,
  onChangeViewMode,
  onSelectSubgroup,
}: BodyAnatomyMapProps) {
  const tabs: { id: AnatomyViewMode; label: string }[] = [
    { id: 'front-full', label: '全身正面' },
    { id: 'back-full', label: '全身背面' },
    { id: 'back-detail', label: '背部 5 细分' },
  ];

  return (
    <div className="flex flex-col items-center">
      <div className="mb-2 inline-flex rounded-xl border border-slate-800 bg-slate-900/90 p-1">
        {tabs.map((tab) => {
          const active = viewMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeViewMode(tab.id)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                active ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {viewMode === 'back-detail' && (
        <BackAnatomySvg selectedSubgroupId={selectedSubgroupId} onSelectSubgroup={onSelectSubgroup} />
      )}
      {viewMode === 'front-full' && (
        <>
          <FrontBodySvg selectedSubgroupId={selectedSubgroupId} onSelectSubgroup={onSelectSubgroup} />
          <p className="mt-1 text-xs text-slate-400">点击正面任意部位（胸 / 肩 / 臂 / 腹 / 腿）直达黄金动作</p>
        </>
      )}
      {viewMode === 'back-full' && (
        <>
          <BackBodySvg selectedSubgroupId={selectedSubgroupId} onSelectSubgroup={onSelectSubgroup} />
          <p className="mt-1 text-xs text-slate-400">点击背面任意部位（后束 / 三头 / 臀 / 腿后侧 / 小腿）直达黄金动作</p>
        </>
      )}
    </div>
  );
}
