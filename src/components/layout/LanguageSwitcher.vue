<script setup>
import { useI18n } from '@/i18n'

defineProps({ solid: Boolean }) // поза hero: суцільна бордова панель (як у кнопки меню)

const { t, locale, setLocale } = useI18n()
const langs = [
  { code: 'uk', label: 'UA', name: 'Українська' },
  { code: 'en', label: 'EN', name: 'English' }
]
</script>

<template>
  <div class="lang" :class="{ 'is-solid': solid }" role="group" :aria-label="t('ui.langGroup')">
    <button v-for="l in langs" :key="l.code" type="button" class="lang__btn"
      :class="{ 'is-active': locale === l.code }" :lang="l.code" :aria-label="l.name"
      :aria-pressed="locale === l.code" @click="setLocale(l.code)">{{ l.label }}</button>
  </div>
</template>

<style scoped>
.lang {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 46px;
  padding: 4px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.42);
  background: rgba(24, 8, 10, 0.55);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  transition: background 0.3s, border-color 0.3s;
}
.lang.is-solid { background: var(--wine); border-color: rgba(255, 255, 255, 0.5); -webkit-backdrop-filter: none; backdrop-filter: none; }

.lang__btn {
  min-width: 38px;
  height: 100%;
  padding: 0 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 255, 255, 0.78);
  font: 500 13px var(--font-body);
  letter-spacing: 0.12em;
  cursor: pointer;
  transition: background 0.25s, color 0.25s;
}
.lang__btn:hover { color: #fff; }
.lang__btn.is-active { background: #fff4ea; color: var(--wine); }
</style>
