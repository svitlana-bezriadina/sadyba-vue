<script setup>
import { useI18n } from '@/i18n'
import PhotoCarousel from '../ui/PhotoCarousel.vue'

const { t } = useI18n()

</script>

<template>
  <section id="podii" data-nav="podii" class="events">
    <div class="events__wrap">
      <p class="events__eyebrow">{{ t('events.eyebrow') }}</p>

      <div class="events__head">
        <h2 class="events__title nl">{{ t('events.title') }}</h2>
        <p class="events__lead">{{ t('events.lead') }}</p>
      </div>

      <div class="events__body">
        <div id="event-gallery" class="events__gallery" role="tabpanel" :aria-labelledby="`room-tab-${activeId}`">
          <PhotoCarousel class="events__carousel" folder="events" :label="t('events.gallery')" alt-key="events.photoAlt" />
        </div>

        <ul class="events__list">
          <li v-for="(e, i) in t('events.items')" :key="i" class="event">
            <h3 class="event__title">{{ e.title }}</h3>
            <p class="event__text">{{ e.text }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.events {
  background: var(--cream);
  color: #2a2220;
  padding: clamp(56px, 5.5vw, 106px) 0; /* 106px на 1920 */
}

.events__wrap {
  max-width: 1920px;
  margin-inline: auto;
  padding-inline: clamp(24px, 7.5vw, 144px); /* контент ≈1632px на 1920 */
}

.events__eyebrow {
  margin: 0 0 clamp(20px, 2.25vw, 25px);
  font: 500 clamp(13px, 1.04vw, 20px) var(--font-body);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--wine);
}

/* заголовок ліворуч, короткий текст — праворуч, по нижньому краю заголовка */
.events__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 16px clamp(40px, 5.9vw, 113px);
  margin-bottom: clamp(24px, 1.9vw, 36px);
}
.events__title {
  margin: 0;
  font: 400 clamp(38px, 3.45vw, 66px) / 1.2 var(--font-display);
  color: #2a2220;
}
.events__lead {
  margin: 0;
  max-width: 28em;
  font-size: clamp(15px, 0.94vw, 18px);
  line-height: 1.5;
  color: #7a6e69;
}

.events__body {
  display: grid;
  grid-template-columns: 847fr 700fr; /* пропорції з макета */
  gap: clamp(32px, 4.6vw, 88px);
  align-items: start;
}

.events__gallery { --carousel-ratio: 900 / 700; }

.events__list { list-style: none; margin: 0; padding: 0; }
.event {
  padding: clamp(14px, 1.15vw, 22px) 0 clamp(16px, 1.3vw, 25px);
  border-top: 1px solid rgba(42, 34, 32, 0.14);
}
.event__title { margin: 0; font: 400 clamp(22px, 1.67vw, 32px) / 1.3 var(--font-display); }
.event__text { margin: 4px 0 0; font-size: clamp(14px, 0.85vw, 16px); line-height: 1.3; color: #7a6e69; }

@media (max-width: 1024px) {
  .events__body { grid-template-columns: 1fr; gap: 28px; }
  .events__gallery { order: -1; --carousel-ratio: 16 / 10; }
}
@media (max-width: 480px) {
  .events__gallery { --carousel-ratio: 4 / 3; }
}
</style>