<script setup>
const p = defineProps({ id: String, e: { type: Number, default: 0 } })
const text = () => (p.e >= 3 ? 'PROU' : 'SILENCI').split('')
</script>
<template>
  <svg viewBox="0 0 100 120" aria-hidden="true">
    <template v-if="id === 'figura'">
      <path :d="e >= 2 ? 'M20 120 Q15 60 30 30 Q50 -5 70 30 Q85 60 80 120Z' : 'M25 120 Q22 60 32 32 Q50 5 68 32 Q78 60 75 120Z'" :fill="e >= 2 ? '#D93683' : '#79665B'"/>
      <circle cx="50" cy="55" r="22" fill="#F5F0E8"/>
      <rect x="32" y="85" width="36" height="35" rx="8" fill="#D93683"/>
      <circle :cx="42 + (e === 1 ? 3 : 0)" cy="55" :r="e >= 2 ? 4 : 2.5" fill="#3C302D"/>
      <circle :cx="58 + (e === 1 ? 3 : 0)" cy="55" :r="e >= 2 ? 4 : 2.5" fill="#3C302D"/>
      <path v-if="e >= 2" d="M36 47 L47 51 M64 47 L53 51" stroke="#802B49" stroke-width="2.5"/>
      <path :d="e >= 2 ? 'M42 70 Q50 64 58 70' : 'M43 67 Q50 71 57 67'" stroke="#802B49" stroke-width="2" fill="none"/>
    </template>
    <template v-else-if="id === 'gat'">
      <polygon :points="e >= 2 ? '18,50 14,40 34,38' : '20,40 22,15 40,32'" fill="#E8DCCB" stroke="#C7AD96"/>
      <polygon :points="e >= 2 ? '82,50 86,40 66,38' : '80,40 78,15 60,32'" fill="#E8DCCB" stroke="#C7AD96"/>
      <ellipse cx="50" cy="62" :rx="e >= 2 ? 36 : 32" ry="30" :fill="e >= 2 ? '#E8DCCB' : '#F5F0E8'" stroke="#C7AD96" stroke-width="2" :stroke-dasharray="e >= 2 ? '3 2' : ''"/>
      <circle cx="38" cy="58" :r="e >= 2 ? 8 : 5" fill="#3C302D"/><circle cx="62" cy="58" :r="e >= 2 ? 8 : 5" fill="#3C302D"/>
      <circle cx="38" cy="58" r="1.8" fill="#fff"/><circle cx="62" cy="58" r="1.8" fill="#fff"/>
      <polygon points="46,68 54,68 50,73" fill="#D93683"/>
      <path v-if="e >= 2" d="M36 78 L40 72 L44 78 L48 72 L52 78 L56 72 L60 78 L64 72" stroke="#fff" fill="#802B49" stroke-width="1.5"/>
      <path v-else d="M44 76 Q50 80 56 76" stroke="#802B49" fill="none"/>
    </template>
    <template v-else-if="id === 'silenci'">
      <text v-for="(l, i) in text()" :key="i + l" :x="14 + i * (e >= 3 ? 20 : 11)" :y="62 + (e >= 1 && i % 2 ? 5 * e : 0)"
        :font-size="e >= 2 ? 14 + (i % 3) * 7 : 14" font-family="Helvetica,Arial" font-weight="700"
        :fill="e >= 2 && i % 2 ? '#D93683' : '#3C302D'" :transform="e >= 1 && i === 2 ? `rotate(${e * 20} ${14 + i * 11} 62)` : ''">{{ l }}</text>
    </template>
    <template v-else>
      <circle :cx="35 + e * 6" cy="45" :r="20 + e * 8" fill="#D93683"/>
      <ellipse :cx="65 - e * 8" cy="80" rx="25" :ry="14 + e * 6" fill="#C7AD96" :transform="`rotate(${-15 - e * 15} 65 80)`"/>
      <path d="M10 100 Q40 70 90 105" stroke="#79665B" stroke-width="3" fill="none"/>
      <circle :cx="75 + e * 10" cy="30" r="9" :fill="e >= 2 ? '#D93683' : '#E8DCCB'"/>
    </template>
  </svg>
</template>
