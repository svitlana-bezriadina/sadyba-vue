<script setup>

import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from '@/i18n'

const props = defineProps({
  folder: { type: String, required: true },
  label: { type: String, default: '' },
  altKey: { type: String, default: '' },
  altVars: { type: Object, default: () => ({}) },
  interval: { type: Number, default: 5000 },
  onDark: Boolean
})

const { f } = useI18n()

const all = import.meta.glob('@/assets/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' })

const photos = computed(() => {
  const marker = `/assets/${props.folder.replace(/^\/+|\/+$/g, '')}/`
  return Object.keys(all)
    .filter((key) => {
      const i = key.indexOf(marker)
      return i >= 0 && !key.slice(i + marker.length).includes('/')
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((key) => all[key])
})

const index = ref(0)
const paused = ref(false)
const count = computed(() => photos.value.length)
let timer = null
let touchX = 0

const go = (i) => { index.value = count.value ? (i + count.value) % count.value : 0 }
const stop = () => { clearInterval(timer); timer = null }
const start = () => {
  stop()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || count.value < 2) return
  timer = setInterval(() => { if (!paused.value) go(index.value + 1) }, props.interval)
}
const pick = (i) => { go(i); start() }
const onTouchStart = (e) => { touchX = e.changedTouches[0].clientX }
const onTouchEnd = (e) => {
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 40) pick(index.value + (dx < 0 ? 1 : -1))
}
const alt = (i) => (props.altKey ? f(props.altKey, { ...props.altVars, n: i + 1, total: count.value }) : '')

watch(() => props.folder, () => { index.value = 0; start() })

onMounted(start)
onBeforeUnmount(stop)
</script>

<template>
  <div class="carousel" :class="{ 'is-on-dark': onDark }" role="region" aria-roledescription="carousel" :aria-label="label"
    @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <Transition name="carousel-swap" mode="out-in">
      <div :key="folder" class="slides" @touchstart.passive="onTouchStart" @touchend="onTouchEnd">
        <img v-for="(src, i) in photos" :key="src" class="slide" :class="{ 'is-active': i === index }"
          :src="src" :alt="alt(i)" :aria-hidden="i !== index" :loading="i === 0 ? 'eager' : 'lazy'" />
        <div v-if="!count" class="slides__empty">Додайте фото в src/assets/{{ folder }}/</div>
      </div>
    </Transition>

    <div v-if="count > 1" class="dots">
      <button v-for="n in count" :key="`${folder}-${n}`" type="button" class="dot"
        :aria-label="f('ui.showPhoto', { n })" :aria-current="n - 1 === index" @click="pick(n - 1)" />
    </div>
  </div>
</template>

<style scoped>
.carousel {
  --c-dot: rgba(107, 13, 20, 0.28);
  --c-dot-hover: rgba(107, 13, 20, 0.6);
  --c-dot-active: var(--wine);
  --c-bg: rgba(42, 34, 32, 0.08);
  --c-empty: #7a6e69;
}
.carousel.is-on-dark {
  --c-dot: rgba(255, 255, 255, 0.4);
  --c-dot-hover: rgba(255, 255, 255, 0.75);
  --c-dot-active: #fff4ea;
  --c-bg: rgba(255, 255, 255, 0.06);
  --c-empty: rgba(255, 244, 234, 0.7);
}

.slides { position: relative; aspect-ratio: var(--carousel-ratio, 16 / 10); overflow: hidden; background: var(--c-bg); touch-action: pan-y; }
.slide { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.9s ease; }
.slide.is-active { opacity: 1; }
.slides__empty { position: absolute; inset: 0; display: grid; place-items: center; padding: 24px; text-align: center; color: var(--c-empty); }

.dots { display: flex; justify-content: center; gap: 4px; margin-top: 12px; }
.dot { width: 26px; height: 26px; padding: 0; border: 0; background: none; cursor: pointer; display: grid; place-items: center; }
.dot::before { content: ''; width: 9px; height: 9px; border-radius: 999px; background: var(--c-dot); transition: width 0.3s, background 0.3s; }
.dot:hover::before { background: var(--c-dot-hover); }
.dot[aria-current='true']::before { width: 28px; background: var(--c-dot-active); }

.carousel-swap-enter-active, .carousel-swap-leave-active { transition: opacity 0.35s ease; }
.carousel-swap-enter-from, .carousel-swap-leave-to { opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .slide, .dot::before, .carousel-swap-enter-active, .carousel-swap-leave-active { transition: none; }
}
</style>
