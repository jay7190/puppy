import React, { useEffect, useRef } from 'react';

// --- GEOMETRIC GENERATORS & PATHS ---
function generateCloudPath(cx, cy, rx, ry, bumps, amp, startAngle = -Math.PI / 2, tiltDeg = 0) {
  const tilt = (tiltDeg * Math.PI) / 180;
  const pt = (angle, extra) => {
    const cosA = Math.cos(angle) * (rx + extra);
    const sinA = Math.sin(angle) * (ry + (ry / rx) * extra);
    const x = cx + cosA * Math.cos(tilt) - sinA * Math.sin(tilt);
    const y = cy + cosA * Math.sin(tilt) + sinA * Math.cos(tilt);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  };
  let d = '';
  for (let i = 0; i < bumps; i++) {
    const a1 = startAngle + (i / bumps) * Math.PI * 2;
    const a2 = startAngle + ((i + 1) / bumps) * Math.PI * 2;
    const mid = (a1 + a2) / 2;
    d += `${i === 0 ? `M${pt(a1, 0)}` : ''}Q${pt(mid, 2.1 * amp)} ${pt(a2, 0)}`;
  }
  return `${d}Z`;
}

function legPath(width, length) {
  const half = width / 2;
  return `M${-half} -14 C${-half} 4 -12 ${length - 18} -12 ${length - 9} C-12 ${length - 2} -7 ${length} 0 ${length} C9 ${length} 13 ${length - 3} 13 ${length - 9} C13 ${length - 18} ${half} 4 ${half} -14`;
}

// Colors & Dimensions
const W = 300;
const H = 240;
const EYE_Y = 98;
const BLUSH_COLOR = '#f9b9a6';
const COLLAR_COLOR = '#a24a1a';
const FUR_MAIN = '#f2be6b';
const FUR_LIGHT = '#fbe3b4';
const FUR_DARK = '#e4a352';
const STROKE_COLOR = '#2a170e';
const PIVOT = { x: 150, y: 228 };
const HEAD_CENTER = [212, 100];
const BODY_CENTER = [196, 206];
const SHOULDER_N = [186, 194];
const SHOULDER_F = [168, 192];
const HIP_N = [110, 194];
const HIP_F = [94, 192];
const TAIL_BASE = [84, 150];
const EAR_L_CENTER = [174, 82];
const EAR_R_CENTER = [250, 82];

const PAW_PATH = "M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z";

const PATHS = {
  body: generateCloudPath(140, 170, 64, 36, 15, 3.4, 0.95 * Math.PI),
  chest: generateCloudPath(192, 166, 30, 32, 9, 3.2, 0.6 * Math.PI),
  tail: generateCloudPath(70, 126, 17, 16, 9, 3.2),
  tailStem: "M86 152 C80 146 76 140 74 136",
  haunch: generateCloudPath(110, 204, 30, 24, 10, 3.2, Math.PI),
  haunchPaw: "M112 214 C126 212 142 214 146 221 C148 226 144 229 136 229 L116 229 C108 229 104 224 106 219 Z",
  head: generateCloudPath(212, 100, 51, 46, 16, 3.6),
  topknot: generateCloudPath(212, 52, 17, 12, 8, 2.9, Math.PI),
  earL: generateCloudPath(170, 112, 19, 34, 10, 3.2, -Math.PI / 2, 12),
  earR: generateCloudPath(254, 112, 19, 34, 10, 3.2, -Math.PI / 2, -12),
  muzzle: "M188 120 C188 106 200 100 212 100 C224 100 236 106 236 120 C236 133 225 140 212 140 C199 140 188 133 188 120 Z",
  nose: "M204.5 111.5 Q212 107.2 219.5 111.5 Q218.2 118.4 212 120 Q205.8 118.4 204.5 111.5 Z",
  mouth: "M212 120 V124.5 M212 124.5 Q207.2 129.6 202.8 125.2 M212 124.5 Q216.8 129.6 221.2 125.2",
  mouthOpen: "M203 126 Q212 122 221 126 Q219 138 212 139 Q205 138 203 126 Z",
  tongue: "M207.6 127.4 Q212 136.6 216.4 127.4 Z",
  collar: "M178 146 Q212 162 246 146 L246 154 Q212 170 178 154 Z",
  tag: "M212 160 C212 156 206 155 206 159.4 C206 163 212 166.6 212 168.4 C212 166.6 218 163 218 159.4 C218 155 212 156 212 160 Z",
  ledgePaws: "M175 159 C175 148 181 142 190 142 C199 142 205 148 205 159 Z M219 159 C219 148 225 142 234 142 C243 142 249 148 249 159 Z",
  ledgeToes: "M186 153 v-4.5 M194 153 v-4.5 M230 153 v-4.5 M238 153 v-4.5",
  shadow: { cx: 150, cy: 230, rx: 92, ry: 7 }
};

const LEGS = {
  front: legPath(24, 228 - SHOULDER_N[1]),
  frontFar: legPath(22, 228 - SHOULDER_F[1]),
  back: legPath(30, 228 - HIP_N[1]),
  backFar: legPath(28, 228 - HIP_F[1])
};

// Base Pose Dictionary
const BASE_POSE = {
  bodyRot: 0,
  bodyX: 0,
  bodyY: 0,
  stretch: 1,
  headX: 0,
  headY: 0,
  headRot: 0,
  earL: 0,
  earR: 0,
  tail: 0,
  fn: 0,
  ff: 0,
  bn: 0,
  bf: 0,
  sit: 0,
  eyes: 1,
  happy: 0,
  tongue: 0,
  mouth: 0,
  front: 0
};

const POSES = {
  stand: BASE_POSE,
  walk: { ...BASE_POSE, tail: -6, tongue: 1 },
  sit: { ...BASE_POSE, bodyRot: -24, bodyY: -2, headX: -10, headY: -6, tail: 34, sit: 1, tongue: 1 },
  peek: { ...BASE_POSE, headY: 4, earL: -6, earR: 6, tail: -20, front: 1, tongue: 1 },
  snug: { ...BASE_POSE, headY: 9, headRot: 4, earL: 3, earR: -3, tail: -20, front: 1, tongue: 0 },
  lie: { ...BASE_POSE, bodyRot: -5, bodyY: 22, headX: 12, headY: 40, headRot: 3, fn: -84, ff: -80, sit: 1, tail: 58, tongue: 0 },
  sleep: { ...BASE_POSE, bodyRot: -5, bodyY: 22, headX: 14, headY: 44, headRot: -8, fn: -84, ff: -80, sit: 1, tail: 64, eyes: 0, earL: 4, earR: -4 },
  settle: { ...BASE_POSE, bodyRot: -5, bodyY: 22, headX: 10, headY: 16, fn: -84, ff: -80, sit: 1, tail: 40, tongue: 1 },
  hop: { ...BASE_POSE, bodyRot: -9, stretch: 1.06, headY: -6, fn: -42, ff: -32, bn: 40, bf: 30, earL: -26, earR: 26, tail: -24, tongue: 1 },
  sniff: { ...BASE_POSE, bodyRot: 7, headX: 16, headY: 32, headRot: 9, tail: -14, fn: 6, ff: 4 },
  bow: { ...BASE_POSE, bodyRot: 15, bodyY: 2, headX: 14, headY: 30, fn: -58, ff: -52, tail: -32, happy: 1, tongue: 1 },
  beg: { ...BASE_POSE, bodyRot: -36, bodyY: -6, headX: -18, headY: -18, sit: 1, fn: -70, ff: -64, tail: 30, happy: 1, tongue: 1 }
};

const POSE_KEYS = Object.keys(BASE_POSE);

function lerpPose(a, b, alpha) {
  const res = { ...a };
  for (const k of POSE_KEYS) {
    res[k] = a[k] + (b[k] - a[k]) * alpha;
  }
  return res;
}

const bRound = (v) => Math.round(100 * v) / 100;
const rRotate = (angle, [ox, oy]) => `rotate(${bRound(angle)} ${ox} ${oy})`;

function computeTransforms(t, e) {
  const d = Math.sin(e.phase);
  const f = Math.sin(e.phase + Math.PI);
  const p = 20 + 10 * e.stride;
  const g = (1 - Math.cos(2 * e.phase)) / 2;
  const u = +(e.stride > 0.01);
  const m = Math.sin(2.4 * e.time) * (1 - u);
  const w = t.bodyY - g * (2.5 + 4 * e.stride) * u + 0.6 * m;
  const M = t.bodyRot + 1.6 * Math.sin(e.phase) * u;
  const k = -t.bodyRot;
  const j = 5 + 17 * e.wag;
  const v = 1.2 + 2.6 * e.wag;
  const tailRot = t.tail + Math.sin(e.time * v * Math.PI * 2) * j;
  const T = -((1 - Math.cos(2 * e.phase - 0.7)) / 2) * (2 + 3 * e.stride) * u + 0.9 * m;

  return {
    body: `translate(${bRound(t.bodyX)} ${bRound(w)}) ${rRotate(M, BODY_CENTER)} translate(${BODY_CENTER[0]} 0) scale(${bRound(t.stretch)} 1) translate(${-BODY_CENTER[0]} 0)`,
    fn: `translate(${SHOULDER_N[0]} ${SHOULDER_N[1]}) rotate(${bRound(t.fn + k + d * p * u)})`,
    ff: `translate(${SHOULDER_F[0]} ${SHOULDER_F[1]}) rotate(${bRound(t.ff + k + f * p * u)})`,
    bn: `translate(${HIP_N[0]} ${HIP_N[1]}) rotate(${bRound(t.bn + f * p * u)})`,
    bf: `translate(${HIP_F[0]} ${HIP_F[1]}) rotate(${bRound(t.bf + d * p * u)})`,
    tail: rRotate(tailRot, TAIL_BASE),
    haunch: `translate(0 ${bRound(-0.06 * t.bodyRot)})`,
    head: `translate(${bRound(t.headX)} ${bRound(t.headY + T)}) ${rRotate(t.headRot + 1.4 * Math.sin(e.phase) * u, HEAD_CENTER)}`,
    earL: rRotate(t.earL + e.ear + 4 * Math.sin(2 * e.phase) * u, EAR_L_CENTER),
    earR: rRotate(t.earR - e.ear - 4 * Math.sin(2 * e.phase) * u, EAR_R_CENTER),
    eyes: `translate(${bRound(3.4 * e.gazeX)} ${bRound(2.6 * e.gazeY)})`,
    blink: `translate(0 ${bRound(98 * e.blink * 0.92)}) scale(1 ${bRound(1 - 0.92 * e.blink)})`,
    openEyes: bRound(Math.max(0, t.eyes - t.happy)),
    happyEyes: bRound(Math.min(t.happy, t.eyes)),
    shutEyes: bRound(1 - t.eyes),
    tongue: bRound(t.tongue * (1 - t.mouth)),
    mouth: bRound(t.mouth),
    backLegs: bRound(1 - t.sit),
    haunchOpacity: bRound(t.sit * (1 - t.front)),
    side: bRound(1 - t.front),
    ledge: bRound(t.front),
    shadow: `translate(${bRound(0.6 * t.bodyX)} 0) scale(${bRound(1 - 0.05 * g * u)} 1)`,
    shadowOpacity: bRound(0.12 * (1 - t.front))
  };
}

const PART_ATTRS = [
  ['root', 'transform', 'root'],
  ['shadow', 'transform', 'shadow'],
  ['shadow', 'opacity', 'shadowOpacity'],
  ['body', 'transform', 'body'],
  ['body', 'opacity', 'side'],
  ['bf', 'transform', 'bf'],
  ['bf', 'opacity', 'backLegs'],
  ['bn', 'transform', 'bn'],
  ['bn', 'opacity', 'backLegs'],
  ['ff', 'transform', 'ff'],
  ['fn', 'transform', 'fn'],
  ['tail', 'transform', 'tail'],
  ['haunch', 'transform', 'haunch'],
  ['haunch', 'opacity', 'haunchOpacity'],
  ['head', 'transform', 'head'],
  ['earL', 'transform', 'earL'],
  ['earR', 'transform', 'earR'],
  ['eyes', 'transform', 'eyes'],
  ['open', 'opacity', 'openEyes'],
  ['blink', 'transform', 'blink'],
  ['happy', 'opacity', 'happyEyes'],
  ['shut', 'opacity', 'shutEyes'],
  ['tongue', 'opacity', 'tongue'],
  ['mouth', 'opacity', 'mouth'],
  ['ledge', 'opacity', 'ledge']
];

const damp = (t, e) => 1 - Math.exp(-t / e);
const clamp = (t, e = -1, a = 1) => Math.max(e, Math.min(a, t));

class PupModel {
  constructor(svg, initialPose = 'sit', facing = 1) {
    this.svg = svg;
    this.els = new Map();
    this.written = new Map();
    this.m = { phase: 0, stride: 0, time: 0, wag: 0.35, gazeX: 0, gazeY: 0, blink: 0, ear: 0 };
    this.strideTarget = 0;
    this.wagTarget = 0.5;
    this.gazeTarget = { x: 0, y: 0 };
    this.tilt = 0;
    this.tiltTarget = 0;
    this.earV = 0;
    this.nextBlink = 1.2;
    this.blinkAt = -1;
    this.woofUntil = 0;
    this.bounce = 0;
    this.bounceV = 0;
    this.offset = 0;
    this.offsetTarget = 0;
    this.pet = 0;
    this.petTarget = 0;
    this.turn = 0.07;
    this.lean = 0;

    svg.querySelectorAll('[data-p]').forEach((el) => this.els.set(el.dataset.p, el));
    this.pose = { ...(POSES[initialPose] || POSES.sit) };
    this.target = this.pose;
    this.facing = facing;
    this.facingTarget = facing;
  }

  setPose(p) {
    this.target = typeof p === 'string' ? (POSES[p] || POSES.sit) : p;
  }

  jump(p, f) {
    this.pose = { ...(POSES[p] || POSES.sit) };
    this.target = this.pose;
    if (f !== undefined) this.facing = this.facingTarget = f;
  }

  face(dir, speed = 0.07) {
    this.facingTarget = dir;
    this.turn = speed;
  }

  get facingDir() {
    return this.facingTarget;
  }

  stride(val) {
    this.strideTarget = clamp(val, 0, 1);
  }

  advance(dist) {
    this.m.phase += (dist / 46) * Math.PI;
  }

  walkedTo(pos) {
    this.m.phase = (pos / 46) * Math.PI;
  }

  wag(val) {
    this.wagTarget = clamp(val, 0, 1);
  }

  cock(deg) {
    this.tiltTarget = deg;
  }

  lookAt(point) {
    if (!point) {
      this.gazeTarget = { x: 0, y: 0 };
      return;
    }
    const rect = this.svg.getBoundingClientRect();
    const eyeBaseX = this.facingTarget > 0 ? HEAD_CENTER[0] : W - HEAD_CENTER[0];
    const cx = rect.left + (eyeBaseX / W) * rect.width;
    const cy = rect.top + (EYE_Y / H) * rect.height;
    const dx = point.x - cx;
    const dy = point.y - cy;
    const dist = Math.hypot(dx, dy) || 1;
    const factor = Math.min(1, dist / 160);
    this.gazeTarget = {
      x: (dx / dist) * factor * this.facingTarget,
      y: (dy / dist) * factor
    };
  }

  woof(time) {
    this.woofUntil = time + 0.34;
    this.bounceV = -150;
    this.earV += 260;
  }

  jolt(factor = 1) {
    this.earV += 220 * factor;
  }

  hop(factor = 1) {
    this.bounceV = -230 * factor;
    this.earV += 200 * factor;
  }

  yawn(time, dur = 0.9) {
    this.woofUntil = time + dur;
  }

  dash(offset) {
    this.offsetTarget = offset;
  }

  petting(bool) {
    this.petTarget = bool ? 1 : 0;
  }

  reset() {
    this.offsetTarget = 0;
    this.tiltTarget = 0;
    this.petTarget = 0;
  }

  tick(dt, time) {
    dt = Math.min(dt, 0.05);
    const s = this.m;
    s.time = time;
    this.pose = lerpPose(this.pose, this.target, damp(dt, 0.16));
    this.facing += (this.facingTarget - this.facing) * damp(dt, this.turn);
    s.stride += (this.strideTarget - s.stride) * damp(dt, 0.12);
    if (s.stride < 0.012 && this.strideTarget === 0) s.stride = 0;

    s.wag += (this.wagTarget - s.wag) * damp(dt, 0.4);
    s.gazeX += (this.gazeTarget.x - s.gazeX) * damp(dt, 0.07);
    s.gazeY += (this.gazeTarget.y - s.gazeY) * damp(dt, 0.07);
    this.tilt += (this.tiltTarget + 3 * s.gazeX - this.tilt) * damp(dt, 0.18);
    this.earV += (-150 * s.ear - 10 * this.earV) * dt;
    s.ear = clamp(s.ear + this.earV * dt, -28, 28);
    this.bounceV += (-260 * this.bounce - 16 * this.bounceV) * dt;
    this.bounce += this.bounceV * dt;

    const prevOffset = this.offset;
    this.offset += (this.offsetTarget - this.offset) * damp(dt, 0.2);
    if (Math.abs(this.offsetTarget - this.offset) < 0.05) this.offset = this.offsetTarget;
    const diff = Math.abs(this.offset - prevOffset);
    if (diff) this.advance(diff);

    const stepSpeed = dt > 0 ? Math.min(1, diff / dt / 180) : 0;
    this.pet += (this.petTarget - this.pet) * damp(dt, 0.15);

    // Natural Eye Blinking
    if (time > this.nextBlink && this.pose.eyes > 0.6) {
      this.blinkAt = time;
      this.nextBlink = time + 2.2 + 3.8 * Math.random();
      if (Math.random() < 0.18) this.nextBlink = time + 0.32; // Double blink
    }
    const blinkProgress = (time - this.blinkAt) / 0.15;
    s.blink = blinkProgress >= 0 && blinkProgress <= 1 ? Math.sin(blinkProgress * Math.PI) : 0;

    const activePose = {
      ...this.pose,
      headRot: this.pose.headRot + this.tilt,
      bodyRot: this.pose.bodyRot + this.lean,
      bodyY: this.pose.bodyY + this.bounce,
      headY: this.pose.headY + 1.15 * this.bounce,
      mouth: time < this.woofUntil ? 1 : this.pose.mouth,
      happy: Math.max(this.pose.happy, this.pet)
    };

    const tf = computeTransforms(activePose, stepSpeed > s.stride ? { ...s, stride: stepSpeed } : s);
    const facingScale = Math.abs(this.facing) < 0.02 ? 0.02 * Math.sign(this.facing || 1) : this.facing;
    const rootTransform = `translate(${this.offset.toFixed(1)} 0) translate(${W / 2} 0) scale(${facingScale.toFixed(3)} 1) translate(${-W / 2} 0)`;

    for (const [part, attr, key] of PART_ATTRS) {
      const el = this.els.get(part);
      if (!el) continue;
      const val = key === 'root' ? rootTransform : String(tf[key]);
      const cacheKey = `${part}:${attr}`;
      if (this.written.get(cacheKey) !== val) {
        el.setAttribute(attr, val);
        this.written.set(cacheKey, val);
      }
    }
  }
}

// Full Teddy Poodle SVG Component
export function TeddySvg({ pose = 'sit', facing = 'right', className = '', style = {} }) {
  const p = POSES[pose] || POSES.sit;
  const tf = computeTransforms(p, { phase: 0, stride: 0, time: 0, wag: 0.35, gazeX: 0, gazeY: 0, blink: 0, ear: 0 });
  const rootTransform = facing === 'left' ? `translate(${W} 0) scale(-1 1)` : undefined;

  const strokeStyle = { stroke: STROKE_COLOR, strokeWidth: 3.4, strokeLinejoin: 'round', strokeLinecap: 'round' };
  const lineStyle = { ...strokeStyle, fill: 'none' };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} style={{ overflow: 'visible', ...style }} role="img" aria-label="Teddy, the companion puppy" focusable="false">
      <g data-p="root" transform={rootTransform}>
        <ellipse data-p="shadow" {...PATHS.shadow} fill={STROKE_COLOR} opacity={tf.shadowOpacity} transform={tf.shadow} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
        <g data-p="body" transform={tf.body} opacity={tf.side}>
          <g data-p="bf" transform={tf.bf} opacity={tf.backLegs}>
            <path d={`${LEGS.backFar}Z`} fill={FUR_DARK} />
            <path d={LEGS.backFar} {...lineStyle} />
            <path d="M-3.5 29 v5 M4.5 29 v5" {...lineStyle} strokeWidth={2.4} />
          </g>
          <g data-p="ff" transform={tf.ff}>
            <path d={`${LEGS.frontFar}Z`} fill={FUR_DARK} />
            <path d={LEGS.frontFar} {...lineStyle} />
            <path d="M-3.5 29 v5 M4.5 29 v5" {...lineStyle} strokeWidth={2.4} />
          </g>
          <g data-p="tail" transform={tf.tail}>
            <path d={PATHS.tailStem} {...lineStyle} strokeWidth={9} />
            <path d={PATHS.tailStem} stroke={FUR_MAIN} strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d={PATHS.tail} fill={FUR_MAIN} {...strokeStyle} />
          </g>
          <g data-p="bn" transform={tf.bn} opacity={tf.backLegs}>
            <path d={`${LEGS.back}Z`} fill={FUR_MAIN} />
            <path d={LEGS.back} {...lineStyle} />
            <path d="M-3.5 27 v5 M4.5 27 v5" {...lineStyle} strokeWidth={2.4} />
          </g>
          <path d={PATHS.body} fill={FUR_MAIN} {...strokeStyle} />
          <path d={PATHS.chest} fill={FUR_MAIN} {...strokeStyle} />
          <g data-p="fn" transform={tf.fn}>
            <path d={`${LEGS.front}Z`} fill={FUR_MAIN} />
            <path d={LEGS.front} {...lineStyle} />
            <path d="M-3.5 27 v5 M4.5 27 v5" {...lineStyle} strokeWidth={2.4} />
          </g>
        </g>
        <g data-p="haunch" opacity={tf.haunchOpacity} transform={tf.haunch}>
          <path d={PATHS.haunch} fill={FUR_MAIN} {...strokeStyle} />
          <path d={PATHS.haunchPaw} fill={FUR_MAIN} {...strokeStyle} />
          <path d="M132 222v5M139 222v5" {...lineStyle} strokeWidth={2.4} />
        </g>
        <g data-p="head" transform={tf.head}>
          <path d={PATHS.collar} fill={COLLAR_COLOR} {...strokeStyle} strokeWidth={3} />
          <path d={PATHS.tag} fill={FUR_LIGHT} {...strokeStyle} strokeWidth={2.4} />
          <path data-p="earL" d={PATHS.earL} fill={FUR_DARK} {...strokeStyle} transform={tf.earL} />
          <path data-p="earR" d={PATHS.earR} fill={FUR_DARK} {...strokeStyle} transform={tf.earR} />
          <path d={PATHS.head} fill={FUR_MAIN} {...strokeStyle} />
          <path d={PATHS.topknot} fill={FUR_MAIN} {...strokeStyle} strokeWidth={3} />
          <path d={PATHS.muzzle} fill={FUR_LIGHT} />
          <circle cx="181" cy="116" r="7" fill={BLUSH_COLOR} opacity="0.85" />
          <circle cx="243" cy="116" r="7" fill={BLUSH_COLOR} opacity="0.85" />
          <g data-p="eyes" transform={tf.eyes}>
            <g data-p="open" opacity={tf.openEyes}>
              <g data-p="blink" transform={tf.blink}>
                <ellipse cx="194" cy={EYE_Y} rx="7.4" ry="8.6" fill={STROKE_COLOR} />
                <ellipse cx="230" cy={EYE_Y} rx="7.4" ry="8.6" fill={STROKE_COLOR} />
                <circle cx="196.6" cy={EYE_Y - 3.4} r="2.7" fill="#fff" />
                <circle cx="232.6" cy={EYE_Y - 3.4} r="2.7" fill="#fff" />
                <circle cx="192" cy={EYE_Y + 3.2} r="1.2" fill="#fff" />
                <circle cx="228" cy={EYE_Y + 3.2} r="1.2" fill="#fff" />
              </g>
            </g>
          </g>
          <path data-p="happy" d="M186.5 101 Q194 91.5 201.5 101 M222.5 101 Q230 91.5 237.5 101" {...lineStyle} opacity={tf.happyEyes} />
          <path data-p="shut" d="M186.5 97 Q194 103.5 201.5 97 M222.5 97 Q230 103.5 237.5 97" {...lineStyle} opacity={tf.shutEyes} />
          <path d={PATHS.nose} fill={STROKE_COLOR} />
          <path d={PATHS.mouth} {...lineStyle} strokeWidth={3} />
          <path data-p="tongue" d={PATHS.tongue} fill="#e98c8c" stroke={STROKE_COLOR} strokeWidth={2.2} strokeLinejoin="round" opacity={tf.tongue} />
          <g data-p="mouth" opacity={tf.mouth}>
            <path d={PATHS.mouthOpen} fill="#6b2a1c" {...strokeStyle} strokeWidth={2.6} />
            <path d="M206.5 133.5 Q212 130 217.5 133.5 Q215 138 212 138 Q209 138 206.5 133.5 Z" fill="#e98c8c" />
          </g>
        </g>
        <g data-p="ledge" opacity={tf.ledge}>
          <path d={PATHS.ledgePaws} fill={FUR_MAIN} {...strokeStyle} />
          <path d={PATHS.ledgeToes} {...lineStyle} strokeWidth={2.4} />
        </g>
      </g>
    </svg>
  );
}

// Math helpers for path and Bezier curve interpolation
const clamp01 = (e) => Math.min(1, Math.max(0, e));
const smoothstep = (e) => e * e * (3 - 2 * e);
const smoothUnit = (e, t, a) => t === e ? +(a >= t) : smoothstep(clamp01((a - e) / (t - e)));
const lerpNum = (e, t, a) => e + (t - e) * a;

function bezierPoint(p0, c1, c2, p1, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * c1.x + 3 * u * tt * c2.x + ttt * p1.x,
    y: uuu * p0.y + 3 * uu * t * c1.y + 3 * u * tt * c2.y + ttt * p1.y
  };
}

// Spawn flying love hearts on pet or happy moments
function spawnHearts(container, x, y) {
  for (let s = 0; s < 5; s++) {
    const heart = document.createElement('span');
    heart.className = 'pup-heart';
    heart.textContent = '♥';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    container.appendChild(heart);
    const offsetX = (Math.random() - 0.5) * 90;
    const offsetY = -70 - 60 * Math.random();
    heart
      .animate(
        [
          { transform: 'translate(-50%, 0) scale(0.4)', opacity: 0 },
          { opacity: 1, offset: 0.2 },
          { transform: `translate(calc(-50% + ${offsetX.toFixed(0)}px), ${offsetY.toFixed(0)}px) scale(1.1)`, opacity: 0 }
        ],
        { duration: 1150 + 110 * s, delay: 80 * s, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' }
      )
      .finished.then(() => heart.remove(), () => heart.remove());
  }
}

// --- MAIN CONTROLLER COMPONENT ---
export default function PupJourney() {
  const layerRef = useRef(null);
  const actorRef = useRef(null);
  const bodyRef = useRef(null);
  const bubbleRef = useRef(null);
  const bubbleAtRef = useRef(null);
  const printsRef = useRef(null);
  const probeRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    const actor = actorRef.current;
    const body = bodyRef.current;
    const bubble = bubbleRef.current;
    const bubbleAt = bubbleAtRef.current;
    const prints = printsRef.current;
    if (!layer || !actor || !body || !bubble || !bubbleAt || !prints) return;

    const svg = body.querySelector('svg');
    if (!svg) return;

    const pupModel = new PupModel(svg, 'peek', 1);
    pupModel.wag(0.6);

    let printIdx = 0;
    const printNodes = [...prints.children];
    let bubbleUntil = 0;

    const showSay = (text, duration = 1.6) => {
      bubble.textContent = text;
      bubble.dataset.show = 'true';
      bubbleUntil = performance.now() / 1000 + duration;
    };

    // Activate live companion mode in document root
    document.documentElement.dataset.pup = 'live';
    layer.hidden = false;

    // Build stop anchors list
    let stops = [];
    const measure = () => {
      const stopEls = [...document.querySelectorAll('[data-pup-stop]')].filter((el) => el.getClientRects().length);
      const docHeight = document.documentElement.scrollHeight;
      const viewHeight = window.innerHeight;

      stops = stopEls.map((el, i) => {
        const rect = el.getBoundingClientRect();
        const pose = el.dataset.pose || 'sit';
        const facing = el.dataset.facing === 'left' ? -1 : 1;
        const act = el.dataset.act || '';
        const behind = el.dataset.behind === 'true';
        const pageY = rect.top + window.scrollY;
        const scale = (rect.width || 300) / 300;
        return {
          idx: i,
          el,
          pose,
          facing,
          act,
          behind,
          scale,
          x: rect.left + PIVOT.x * scale,
          y: pageY + PIVOT.y * scale,
          scrollAnchor: Math.max(0, pageY - viewHeight * 0.45)
        };
      });
    };

    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);

    let lastTime = performance.now() / 1000;
    let lastScrollY = window.scrollY;
    let currentStopIdx = 0;
    let rafId = null;
    let walkDist = 0;
    let isMoving = false;
    let moveTimeout = null;
    let pointerTarget = null;
    let peekabooTriggered = false;

    // Track mouse pointer for cute eye tracking
    const onPointerMove = (e) => {
      if (e.pointerType === 'mouse') {
        pointerTarget = { x: e.clientX, y: e.clientY };
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Interaction clicks / petting
    const onClick = () => {
      const now = performance.now() / 1000;
      const quotes = ['woof!', 'play with me!', 'I like you! ♥', 'boing!', 'achoo!', 'wheee!'];
      const chosen = quotes[Math.floor(Math.random() * quotes.length)];
      pupModel.hop(1.2);
      pupModel.wag(1);
      pupModel.jolt(1);
      spawnHearts(layer, actor.getBoundingClientRect().left + 150, actor.getBoundingClientRect().top + 50);
      showSay(chosen, 1.8);
    };

    const onPointerEnter = () => {
      pupModel.petting(true);
      pupModel.wag(1);
    };

    const onPointerLeave = () => {
      pupModel.petting(false);
      pupModel.wag(0.6);
    };

    actor.addEventListener('click', onClick);
    actor.addEventListener('pointerenter', onPointerEnter);
    actor.addEventListener('pointerleave', onPointerLeave);

    // Initial hero peekaboo cute welcome
    setTimeout(() => {
      if (!peekabooTriggered && window.scrollY < 100) {
        peekabooTriggered = true;
        pupModel.setPose('peek');
        pupModel.jolt(1.4);
        pupModel.wag(1);
        showSay('peekaboo!', 2.2);
      }
    }, 400);

    // Animation frame loop
    const tick = () => {
      const now = performance.now() / 1000;
      const dt = Math.min(0.05, now - lastTime);
      lastTime = now;

      const sy = window.scrollY;
      const scrollDelta = sy - lastScrollY;
      lastScrollY = sy;

      if (Math.abs(scrollDelta) > 0.5) {
        isMoving = true;
        clearTimeout(moveTimeout);
        moveTimeout = setTimeout(() => {
          isMoving = false;
        }, 180);
      }

      if (stops.length > 0) {
        // Find segment k
        let k = 0;
        for (let i = 0; i < stops.length - 1; i++) {
          if (sy >= stops[i].scrollAnchor) {
            k = i;
          }
        }
        currentStopIdx = k;

        const s0 = stops[k];
        const s1 = stops[k + 1] || s0;
        const span = Math.max(1, s1.scrollAnchor - s0.scrollAnchor);
        const t = k < stops.length - 1 ? clamp01((sy - s0.scrollAnchor) / span) : 0;

        // Position coordinates along Bezier curve between current and next stop
        let currentScreenX, currentScreenY, currentScale, activeFacing, activePose;

        if (t <= 0 || k >= stops.length - 1) {
          const rect = s0.el.getBoundingClientRect();
          currentScreenX = rect.left + PIVOT.x * s0.scale;
          currentScreenY = rect.top + PIVOT.y * s0.scale;
          currentScale = s0.scale;
          activeFacing = s0.facing;
          activePose = s0.pose;
        } else {
          const r0 = s0.el.getBoundingClientRect();
          const r1 = s1.el.getBoundingClientRect();
          const p0 = { x: r0.left + PIVOT.x * s0.scale, y: r0.top + PIVOT.y * s0.scale };
          const p1 = { x: r1.left + PIVOT.x * s1.scale, y: r1.top + PIVOT.y * s1.scale };

          // Natural arc Bezier controls
          const dx = p1.x - p0.x;
          const c1 = { x: p0.x + dx * 0.45, y: p0.y };
          const c2 = { x: p1.x - dx * 0.45, y: p1.y };

          const pos = bezierPoint(p0, c1, c2, p1, t);
          currentScreenX = pos.x;
          currentScreenY = pos.y;
          currentScale = lerpNum(s0.scale, s1.scale, t);
          activeFacing = dx >= 0 ? 1 : -1;
          activePose = isMoving ? 'walk' : t > 0.5 ? s1.pose : s0.pose;
        }

        // Apply walking stride & footsteps
        if (isMoving) {
          pupModel.setPose('walk');
          pupModel.stride(1);
          pupModel.face(activeFacing, 0.16);
          const stepDist = Math.abs(scrollDelta);
          walkDist += stepDist;
          pupModel.walkedTo(walkDist / Math.max(0.1, currentScale));

          // Spawn paw print every 38px
          if (Math.floor(walkDist / 38) !== Math.floor((walkDist - stepDist) / 38)) {
            const printEl = printNodes[printIdx++ % printNodes.length];
            if (printEl) {
              const footX = currentScreenX + (pupModel.facingDir > 0 ? 30 : -30) * currentScale;
              const footY = currentScreenY + (window.scrollY % 100);
              printEl.style.transform = `translate(${footX - 7.5}px, ${footY - 7.5}px)`;
              printEl.animate([{ opacity: 0 }, { opacity: 0.5, offset: 0.1 }, { opacity: 0.5, offset: 0.6 }, { opacity: 0 }], { duration: 2500, easing: 'ease-out' });
            }
          }
        } else {
          pupModel.stride(0);
          pupModel.setPose(activePose);
          pupModel.face(activeFacing, 0.12);
        }

        // Position the actor
        const renderX = currentScreenX - PIVOT.x * currentScale;
        const renderY = currentScreenY - PIVOT.y * currentScale;
        actor.style.transform = `translate3d(${renderX.toFixed(2)}px, ${renderY.toFixed(2)}px, 0)`;
        body.style.transform = `scale(${currentScale.toFixed(4)})`;

        // Position speech bubble above puppy
        if (bubble.dataset.show === 'true') {
          if (now > bubbleUntil) {
            bubble.dataset.show = 'false';
          }
          const bubbleX = (pupModel.facingDir > 0 ? 214 : W - 214) * currentScale;
          bubbleAt.style.transform = `translate(${bubbleX.toFixed(1)}px, ${(30 * currentScale).toFixed(1)}px)`;
        }

        // Eye tracking
        pupModel.lookAt(pointerTarget);
      }

      // Update puppy model animation mechanics
      pupModel.tick(dt, now);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(moveTimeout);
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
      window.removeEventListener('pointermove', onPointerMove);
      actor.removeEventListener('click', onClick);
      actor.removeEventListener('pointerenter', onPointerEnter);
      actor.removeEventListener('pointerleave', onPointerLeave);
      delete document.documentElement.dataset.pup;
    };
  }, []);

  return (
    <>
      <div ref={probeRef} aria-hidden="true" className="pup-probe" />
      <div ref={printsRef} aria-hidden="true" className="pup-prints">
        {Array.from({ length: 24 }, (_, a) => (
          <svg key={a} viewBox="0 0 64 64">
            <path d={PAW_PATH} />
          </svg>
        ))}
      </div>
      <div ref={layerRef} aria-hidden="true" className="pup-layer" hidden={false} data-front="true">
        <div ref={actorRef} className="pup-actor cursor-pointer">
          <div ref={bodyRef} className="pup-actor__body">
            <TeddySvg pose="peek" />
          </div>
          <span ref={bubbleAtRef} className="pup-bubble-at">
            <span ref={bubbleRef} className="pup-bubble" data-show="false" />
          </span>
        </div>
      </div>
    </>
  );
}
