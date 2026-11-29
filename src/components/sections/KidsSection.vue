<script setup>
import PhotoCarousel from '../ui/PhotoCarousel.vue'
import { useI18n } from '@/i18n'

const { t } = useI18n()

</script>

<template>
  <section id="diti" data-nav="diti" class="kids">
    <div class="kids__grid">
      <div class="kids__text">
        <p class="kids__eyebrow">{{ t('kids.eyebrow') }}</p>
        <h2 class="kids__title nl">{{ t('kids.title') }}</h2>
        <p class="kids__lead">{{ t('kids.lead') }}</p>

        <p class="kids__feature">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
            <path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" />
          </svg>
          <span>{{ t('kids.feature') }}</span>
        </p>

        <a class="kids__link" href="#kontakty" data-phone-modal>
          <span>{{ t('kids.link') }}</span>
          <svg viewBox="0 0 8 10" aria-hidden="true"><path d="M1 1l6 4-6 4z" /></svg>
        </a>
      </div>

      <PhotoCarousel class="kids__gallery" folder="kids" :label="t('kids.gallery')" alt-key="kids.photoAlt" />
    </div>
  </section>
</template>

<style scoped>
.kids {
  background: var(--sand, #eee6da);
  color: #2a2220;
  padding: clamp(48px, 4vw, 76px) 0;  
}

.kids__grid {
  max-width: 1920px;
  margin-inline: auto;
  padding-inline: clamp(24px, 7vw, 134px);
  display: grid;
  grid-template-columns: 577fr 975fr; 
  gap: clamp(40px, 5.2vw, 100px);
  align-items: center;
}

.kids__gallery { --carousel-ratio: 975 / 617; }

.kids__text { display: flex; flex-direction: column; align-items: flex-start; }

.kids__eyebrow {
  margin: 0 0 clamp(18px, 1.45vw, 28px);
  font: 500 clamp(13px, 1.04vw, 20px) var(--font-body);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--wine);
}

.kids__title {
  margin: 0 0 clamp(14px, 1.05vw, 20px);
  font: 400 clamp(38px, 3.45vw, 66px) / 1.2 var(--font-display);
  color: #2a2220;
}

.kids__lead {
  margin: 0 0 clamp(18px, 1.25vw, 24px);
  max-width: 24.5em;
  font-size: clamp(17px, 1.15vw, 22px);
  line-height: 1.65;
  color: #7a6e69;
}

.kids__feature {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 clamp(20px, 1.8vw, 34px);
  font-size: clamp(15px, 0.94vw, 18px);
}
.kids__feature svg { width: clamp(18px, 1.05vw, 20px); height: clamp(18px, 1.05vw, 20px); flex: none; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; color: var(--wine); }

.kids__link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: clamp(15px, 0.9vw, 17px);
  font-weight: 500;
  color: var(--wine);
  text-decoration: none;
}
.kids__link span { text-underline-offset: 6px; }
.kids__link:hover span { text-decoration: underline; }
.kids__link svg { width: 8px; height: 10px; fill: currentColor; transition: transform 0.3s; }
.kids__link:hover svg { transform: translateX(4px); }


@media (prefers-reduced-motion: reduce) { .slide, .dot::before, .kids__link svg { transition: none; } }

@media (max-width: 1024px) {
  .kids__grid { grid-template-columns: 1fr; gap: 28px; }
  .kids__gallery { order: -1; --carousel-ratio: 16 / 10; }
  .kids__text { max-width: 720px; }
  .kids__title { font-size: clamp(40px, 5.2vw, 52px); }
  .kids__lead { font-size: 19px; max-width: 34em; }
  .kids__feature { font-size: 17px; }
  .kids__link { font-size: 17px; }
}

@media (max-width: 600px) {
  .kids { padding: 40px 0 48px; }
  .kids__gallery { --carousel-ratio: 4 / 3; }
  .kids__eyebrow { font-size: 13px; letter-spacing: 0.16em; }
  .kids__title { font-size: 36px; }
  .kids__lead { font-size: 17px; }
}
</style>