<script setup>
import { useI18n } from '@/i18n'
import BaseButton from '../ui/BaseButton.vue'

const { t } = useI18n()

</script>

<template>
  <section id="takeaway" data-nav="restoran" class="takeaway">
    <div class="takeaway__grid">
      <div class="takeaway__text">
        <p class="takeaway__eyebrow">{{ t('takeaway.eyebrow') }}</p>
        <h2 class="takeaway__title nl">{{ t('takeaway.title') }}</h2>
        <p class="takeaway__lead">{{ t('takeaway.lead') }}</p>

        <ol class="takeaway__steps">
          <li v-for="(s, i) in t('takeaway.steps')" :key="i">
            <span class="takeaway__num" aria-hidden="true">{{ i + 1 }}</span>
            <span>{{ s }}</span>
          </li>
        </ol>

        <div class="takeaway__cta">
          <BaseButton href="#kontakty" variant="dark" data-phone-modal>{{ t('takeaway.button') }}</BaseButton>
          <p class="takeaway__note">{{ t('takeaway.note') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.takeaway {
  background: var(--cream);
  color: #2a2220;
  padding: clamp(56px, 6.2vw, 118px) 0;
}

.takeaway__grid {
  max-width: 1920px;
  margin-inline: auto;
  padding-inline: clamp(24px, 6.15vw, 118px);
  align-items: center;
}

.takeaway__text { display: flex; flex-direction: column; align-items: flex-start; }

.takeaway__eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 clamp(18px, 1.45vw, 28px);
  font: 500 clamp(13px, 1.04vw, 20px) var(--font-body);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--wine);
}

.takeaway__title {
  margin: 0 0 clamp(20px, 1.6vw, 31px);
  font: 400 clamp(38px, 3.45vw, 66px) / 1.2 var(--font-display);
}

.takeaway__lead {
  margin: 0 0 clamp(24px, 2.3vw, 44px);
  max-width: 30em;
  font-size: clamp(17px, 1.1vw, 21px);
  line-height: 1.65;
  color: #7a6e69;
}

/* три кроки в ряд */
.takeaway__steps {
  list-style: none;
  margin: 0 0 clamp(26px, 2.4vw, 46px);
  padding: clamp(20px, 1.8vw, 34px) 0 0;
  width: 100%;
  border-top: 1px solid rgba(42, 34, 32, 0.14);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(16px, 1.6vw, 30px);
}
.takeaway__steps li { display: flex; flex-direction: column; gap: 8px; font-size: clamp(15px, 0.94vw, 18px); line-height: 1.35; }
.takeaway__num { font: 400 clamp(32px, 2.4vw, 46px) / 1 var(--font-display); color: var(--wood); }

.takeaway__cta { display: flex; align-items: center; flex-wrap: wrap; gap: 16px clamp(18px, 1.6vw, 30px); }
.takeaway__note { margin: 0; max-width: 22em; font-size: clamp(14px, 0.85vw, 16px); line-height: 1.4; color: #7a6e69; }

.takeaway__photo { display: block; width: 100%; aspect-ratio: 860 / 700; object-fit: cover; }
.takeaway__photo--empty { display: grid; place-items: center; padding: 24px; text-align: center; background: rgba(42, 34, 32, 0.08); color: #7a6e69; }

/* ===== ПЛАНШЕТ (до 1024 px) ===== */
@media (max-width: 1024px) {
  .takeaway { padding: clamp(48px, 7vw, 72px) 0; }
  .takeaway__grid { grid-template-columns: 1fr; gap: 36px; }
  .takeaway__media { order: -1; }
  .takeaway__photo { aspect-ratio: 16 / 10; }
  .takeaway__text { max-width: 720px; }
  .takeaway__title { font-size: clamp(40px, 5.2vw, 52px); }
  .takeaway__lead { font-size: 19px; }
  .takeaway__steps li { font-size: 17px; }
}

/* ===== ТЕЛЕФОН (до 600 px): кроки стовпчиком ===== */
@media (max-width: 600px) {
  .takeaway { padding: 44px 0 52px; }
  .takeaway__grid { padding-inline: 24px; gap: 32px; }
  .takeaway__photo { aspect-ratio: 4 / 3; }
  .takeaway__eyebrow { font-size: 13px; letter-spacing: 0.16em; gap: 10px; }
  .takeaway__title { font-size: 36px; }
  .takeaway__lead { font-size: 17px; }
  .takeaway__steps { grid-template-columns: 1fr; gap: 14px; }
  .takeaway__steps li { flex-direction: row; align-items: center; gap: 14px; font-size: 17px; }
  .takeaway__num { font-size: 30px; min-width: 1.1ch; }
  .takeaway__cta { flex-direction: column; align-items: flex-start; }
  .takeaway__cta :deep(.btn) { width: 100%; text-align: center; padding: 16px 20px; font-size: 18px; }
}
</style>
