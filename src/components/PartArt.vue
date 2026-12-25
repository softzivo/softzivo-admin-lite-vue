<script setup lang="ts">
import type { PartKind } from "@/lib/data";

/** A small drawing of a part. Swap it for your own product photos. */
const { kind } = defineProps<{ kind: PartKind }>();

const backs: Record<PartKind, string> = {
  chain: "#cfe3e4",
  brake: "#f3ddd6",
  tyre: "#dfe6e9",
  wheel: "#d3e7e8",
  pedal: "#fbe9c8",
  light: "#dedcec",
};

/** Points on a circle around the middle of the picture. */
const ring = (count: number, radius: number) =>
  Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return { x: +(60 + Math.cos(a) * radius).toFixed(1), y: +(60 + Math.sin(a) * radius).toFixed(1) };
  });
</script>

<template>
  <svg
    viewBox="0 0 120 120"
    aria-hidden="true"
    preserveAspectRatio="xMidYMid slice"
    :style="{ background: backs[kind] }"
  >
    <template v-if="kind === 'chain'">
      <g v-for="i in [0, 1, 2, 3]" :key="i" :transform="`translate(${14 + i * 24} ${84 - i * 18}) rotate(-37)`">
        <rect x="-4" y="-9" width="38" height="18" rx="9" :fill="i % 2 ? '#0a6570' : '#5b7f95'" />
        <circle cx="5" r="4" fill="#cfe3e4" />
        <circle cx="25" r="4" fill="#cfe3e4" />
      </g>
    </template>
    <template v-else-if="kind === 'brake'">
      <circle cx="60" cy="60" r="38" fill="none" stroke="#a8412d" stroke-width="13" />
      <circle v-for="(p, i) in ring(16, 38)" :key="i" :cx="p.x" :cy="p.y" r="2.6" fill="#f3ddd6" />
      <line
        v-for="(p, i) in ring(6, 32)"
        :key="i"
        x1="60"
        y1="60"
        :x2="p.x"
        :y2="p.y"
        stroke="#a8412d"
        stroke-width="6"
      />
      <circle cx="60" cy="60" r="11" fill="#7d2d1e" />
    </template>
    <template v-else-if="kind === 'tyre'">
      <circle cx="60" cy="60" r="38" fill="none" stroke="#14252d" stroke-width="14" />
      <circle v-for="(p, i) in ring(26, 41)" :key="i" :cx="p.x" :cy="p.y" r="2" fill="#5b7f95" />
      <circle cx="60" cy="60" r="30" fill="none" stroke="#e0a030" stroke-width="3" />
    </template>
    <template v-else-if="kind === 'wheel'">
      <line
        v-for="(p, i) in ring(20, 40)"
        :key="i"
        x1="60"
        y1="60"
        :x2="p.x"
        :y2="p.y"
        stroke="#456a80"
        stroke-width="1.6"
      />
      <circle cx="60" cy="60" r="41" fill="none" stroke="#0a6570" stroke-width="7" />
      <circle cx="60" cy="60" r="8" fill="#0b3b43" />
    </template>
    <g v-else-if="kind === 'pedal'" transform="rotate(-18 60 60)">
      <rect x="26" y="34" width="56" height="52" rx="8" fill="#9a5b13" />
      <rect x="38" y="45" width="32" height="30" rx="4" fill="#fbe9c8" />
      <rect x="50" y="55" width="54" height="10" rx="4" fill="#14252d" />
      <g v-for="x in [34, 54, 74]" :key="x" fill="#e0a030">
        <circle :cx="x" cy="39" r="3" />
        <circle :cx="x" cy="81" r="3" />
      </g>
    </g>
    <template v-else>
      <path d="M62 60 118 30v60z" fill="#e0a030" opacity=".45" />
      <rect x="18" y="44" width="42" height="32" rx="9" fill="#5d5a8a" />
      <path d="M56 40h10v40H56z" fill="#14252d" />
      <circle cx="33" cy="60" r="5" fill="#dedcec" />
    </template>
  </svg>
</template>
