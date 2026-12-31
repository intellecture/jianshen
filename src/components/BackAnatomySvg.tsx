import { useState } from 'react';

interface BackAnatomySvgProps {
  selectedSubgroupId: string;
  onSelectSubgroup: (subgroupId: string) => void;
}

interface MuscleZone {
  id: string;
  label: string;
  shortLabel: string;
  color: string;
  glow: string;
  labelPos: { x: number; y: number; align: 'start' | 'end' };
  lineStart: { x: number; y: number };
  lineEnd: { x: number; y: number };
}

const MUSCLE_ZONES: MuscleZone[] = [
  {
    id: 'back-upper-traps',
    label: '斜方肌上束',
    shortLabel: '颈肩顶端',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.55)',
    labelPos: { x: 326, y: 66, align: 'start' },
    lineStart: { x: 222, y: 78 },
    lineEnd: { x: 320, y: 66 },
  },
  {
    id: 'back-mid-rhomboids',
    label: '中背 / 菱形肌',
    shortLabel: '斜方中下束',
    color: '#10b981',
    glow: 'rgba(16, 185, 129, 0.55)',
    labelPos: { x: 326, y: 136, align: 'start' },
    lineStart: { x: 215, y: 142 },
    lineEnd: { x: 320, y: 136 },
  },
  {
    id: 'back-teres-major',
    label: '大圆肌',
    shortLabel: '腋下外侧',
    color: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.55)',
    labelPos: { x: 74, y: 144, align: 'end' },
    lineStart: { x: 142, y: 156 },
    lineEnd: { x: 80, y: 144 },
  },
  {
    id: 'back-lats',
    label: '背阔肌',
    shortLabel: '宽度与下沿',
    color: '#3b82f6',
    glow: 'rgba(59, 130, 246, 0.55)',
    labelPos: { x: 74, y: 222, align: 'end' },
    lineStart: { x: 150, y: 220 },
    lineEnd: { x: 80, y: 222 },
  },
  {
    id: 'back-lower-erectors',
    label: '下背（竖脊肌）',
    shortLabel: '脊柱两侧',
    color: '#f43f5e',
    glow: 'rgba(244, 63, 94, 0.55)',
    labelPos: { x: 326, y: 286, align: 'start' },
    lineStart: { x: 212, y: 286 },
    lineEnd: { x: 320, y: 286 },
  },
];

export function BackAnatomySvg({ selectedSubgroupId, onSelectSubgroup }: BackAnatomySvgProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const isActive = (id: string) => selectedSubgroupId === id;
  const isHot = (id: string) => hoveredId === id || selectedSubgroupId === id;

  const getFill = (id: string, color: string) => {
    if (isActive(id)) return color;
    if (hoveredId === id) return color;
    return '#334155';
  };

  const getOpacity = (id: string) => {
    if (isActive(id)) return 0.92;
    if (hoveredId === id) return 0.72;
    return 0.55;
  };

  return (
    <div className="relative flex flex-col items-center">
      <svg
        viewBox="0 0 420 390"
        className="w-full max-w-[420px] select-none"
        role="img"
        aria-label="背部 5 细分肌群交互解剖图"
      >
        <defs>
          <radialGradient id="bodyHalo" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="rgba(16, 185, 129, 0.14)" />
            <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
          </radialGradient>
        </defs>

        {/* 背景柔光 */}
        <circle cx="200" cy="190" r="170" fill="url(#bodyHalo)" />

        {/* 人体背面基础轮廓（头、颈、肩、上臂、躯干、腰臀） */}
        <g fill="#1e293b" stroke="#475569" strokeWidth="1.5">
          {/* 头部 */}
          <ellipse cx="200" cy="36" rx="22" ry="26" />
          {/* 颈部 */}
          <path d="M 185 56 L 183 78 L 217 78 L 215 56 Z" />
          {/* 躯干外轮廓 */}
          <path d="M 183 74 C 155 78, 126 88, 114 108 C 102 128, 102 162, 112 195 L 122 195 L 127 158 C 132 198, 146 244, 152 292 L 146 355 C 164 366, 184 370, 200 370 C 216 370, 236 366, 254 355 L 248 292 C 254 244, 268 198, 273 158 L 278 195 L 288 195 C 298 162, 298 128, 286 108 C 274 88, 245 78, 217 74 Z" />
          {/* 左/右上臂延伸示意 */}
          <path d="M 114 108 C 98 125, 92 168, 96 226 L 118 228 C 122 184, 125 152, 128 134" />
          <path d="M 286 108 C 302 125, 308 168, 304 226 L 282 228 C 278 184, 275 152, 272 134" />
        </g>

        {/* 脊柱中线参考 */}
        <line x1="200" y1="74" x2="200" y2="335" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.55" />

        {/* 1. 斜方肌上束 */}
        <g
          className="cursor-pointer transition-all duration-200"
          onClick={() => onSelectSubgroup('back-upper-traps')}
          onMouseEnter={() => setHoveredId('back-upper-traps')}
          onMouseLeave={() => setHoveredId(null)}
          style={{
            filter: isHot('back-upper-traps') ? 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.55))' : 'none',
          }}
        >
          <path
            d="M 186 64 C 176 76, 152 84, 134 94 C 148 104, 174 104, 200 100 C 226 104, 252 104, 266 94 C 248 84, 224 76, 214 64 Z"
            fill={getFill('back-upper-traps', '#f59e0b')}
            fillOpacity={getOpacity('back-upper-traps')}
            stroke={isHot('back-upper-traps') ? '#fde68a' : '#64748b'}
            strokeWidth={isActive('back-upper-traps') ? 2.2 : 1.2}
          />
        </g>

        {/* 2. 中背厚度（斜方肌中下束 + 菱形肌） */}
        <g
          className="cursor-pointer transition-all duration-200"
          onClick={() => onSelectSubgroup('back-mid-rhomboids')}
          onMouseEnter={() => setHoveredId('back-mid-rhomboids')}
          onMouseLeave={() => setHoveredId(null)}
          style={{
            filter: isHot('back-mid-rhomboids') ? 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.55))' : 'none',
          }}
        >
          <path
            d="M 148 105 L 200 101 L 252 105 L 244 148 L 200 218 L 156 148 Z"
            fill={getFill('back-mid-rhomboids', '#10b981')}
            fillOpacity={getOpacity('back-mid-rhomboids')}
            stroke={isHot('back-mid-rhomboids') ? '#a7f3d0' : '#64748b'}
            strokeWidth={isActive('back-mid-rhomboids') ? 2.2 : 1.2}
          />
          {/* 菱形肌纤维纹理示意 */}
          <path
            d="M 164 126 L 198 118 M 166 142 L 198 134 M 236 126 L 202 118 M 234 142 L 202 134"
            stroke="#e2e8f0"
            strokeWidth="1"
            opacity={isHot('back-mid-rhomboids') ? 0.65 : 0.2}
          />
        </g>

        {/* 3. 大圆肌（左右对称腋下后外侧） */}
        <g
          className="cursor-pointer transition-all duration-200"
          onClick={() => onSelectSubgroup('back-teres-major')}
          onMouseEnter={() => setHoveredId('back-teres-major')}
          onMouseLeave={() => setHoveredId(null)}
          style={{
            filter: isHot('back-teres-major') ? 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.55))' : 'none',
          }}
        >
          {/* 左侧大圆肌 */}
          <path
            d="M 128 132 C 122 146, 128 166, 144 176 L 158 158 C 154 142, 144 132, 128 132 Z"
            fill={getFill('back-teres-major', '#06b6d4')}
            fillOpacity={getOpacity('back-teres-major')}
            stroke={isHot('back-teres-major') ? '#a5f3fc' : '#64748b'}
            strokeWidth={isActive('back-teres-major') ? 2.2 : 1.2}
          />
          {/* 右侧大圆肌 */}
          <path
            d="M 272 132 C 278 146, 272 166, 256 176 L 242 158 C 246 142, 256 132, 272 132 Z"
            fill={getFill('back-teres-major', '#06b6d4')}
            fillOpacity={getOpacity('back-teres-major')}
            stroke={isHot('back-teres-major') ? '#a5f3fc' : '#64748b'}
            strokeWidth={isActive('back-teres-major') ? 2.2 : 1.2}
          />
        </g>

        {/* 4. 背阔肌（左右对称大片扇形） */}
        <g
          className="cursor-pointer transition-all duration-200"
          onClick={() => onSelectSubgroup('back-lats')}
          onMouseEnter={() => setHoveredId('back-lats')}
          onMouseLeave={() => setHoveredId(null)}
          style={{
            filter: isHot('back-lats') ? 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.55))' : 'none',
          }}
        >
          {/* 左侧背阔肌 */}
          <path
            d="M 134 172 C 132 206, 144 252, 158 292 L 178 272 L 194 218 L 160 162 Z"
            fill={getFill('back-lats', '#3b82f6')}
            fillOpacity={getOpacity('back-lats')}
            stroke={isHot('back-lats') ? '#bfdbfe' : '#64748b'}
            strokeWidth={isActive('back-lats') ? 2.2 : 1.2}
          />
          {/* 右侧背阔肌 */}
          <path
            d="M 266 172 C 268 206, 256 252, 242 292 L 222 272 L 206 218 L 240 162 Z"
            fill={getFill('back-lats', '#3b82f6')}
            fillOpacity={getOpacity('back-lats')}
            stroke={isHot('back-lats') ? '#bfdbfe' : '#64748b'}
            strokeWidth={isActive('back-lats') ? 2.2 : 1.2}
          />
        </g>

        {/* 5. 下背（竖脊肌：脊柱两侧柱状肌群） */}
        <g
          className="cursor-pointer transition-all duration-200"
          onClick={() => onSelectSubgroup('back-lower-erectors')}
          onMouseEnter={() => setHoveredId('back-lower-erectors')}
          onMouseLeave={() => setHoveredId(null)}
          style={{
            filter: isHot('back-lower-erectors') ? 'drop-shadow(0 0 10px rgba(244, 63, 94, 0.55))' : 'none',
          }}
        >
          {/* 左侧竖脊肌 */}
          <path
            d="M 196 232 C 184 242, 178 272, 176 318 C 184 328, 192 330, 197 328 Z"
            fill={getFill('back-lower-erectors', '#f43f5e')}
            fillOpacity={getOpacity('back-lower-erectors')}
            stroke={isHot('back-lower-erectors') ? '#fecdd3' : '#64748b'}
            strokeWidth={isActive('back-lower-erectors') ? 2.2 : 1.2}
          />
          {/* 右侧竖脊肌 */}
          <path
            d="M 204 232 C 216 242, 222 272, 224 318 C 216 328, 208 330, 203 328 Z"
            fill={getFill('back-lower-erectors', '#f43f5e')}
            fillOpacity={getOpacity('back-lower-erectors')}
            stroke={isHot('back-lower-erectors') ? '#fecdd3' : '#64748b'}
            strokeWidth={isActive('back-lower-erectors') ? 2.2 : 1.2}
          />
        </g>

        {/* 标注牵引线与可点击文字标签 */}
        {MUSCLE_ZONES.map((zone) => {
          const active = isActive(zone.id);
          const hot = isHot(zone.id);
          return (
            <g
              key={zone.id}
              className="cursor-pointer"
              onClick={() => onSelectSubgroup(zone.id)}
              onMouseEnter={() => setHoveredId(zone.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <line
                x1={zone.lineStart.x}
                y1={zone.lineStart.y}
                x2={zone.lineEnd.x}
                y2={zone.lineEnd.y}
                stroke={hot ? zone.color : '#64748b'}
                strokeWidth={active ? 1.8 : 1}
                strokeDasharray={active ? undefined : '2 2'}
              />
              <circle
                cx={zone.lineStart.x}
                cy={zone.lineStart.y}
                r={active ? 4 : 3}
                fill={hot ? zone.color : '#94a3b8'}
              />
              <text
                x={zone.labelPos.x}
                y={zone.labelPos.y - 2}
                textAnchor={zone.labelPos.align}
                fill={hot ? '#f8fafc' : '#cbd5e1'}
                fontSize="12"
                fontWeight={active ? '700' : '500'}
              >
                {zone.label}
              </text>
              <text
                x={zone.labelPos.x}
                y={zone.labelPos.y + 13}
                textAnchor={zone.labelPos.align}
                fill={hot ? zone.color : '#64748b'}
                fontSize="10"
              >
                {zone.shortLabel}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-1 text-xs text-slate-400">
        点击图示任意高亮肌群，直达该部位 3 个黄金动作
      </p>
    </div>
  );
}
