<script setup>
import PhotoCarousel from '../ui/PhotoCarousel.vue'
import { ref } from 'vue'
import BaseButton from '../ui/BaseButton.vue'
import { useI18n } from '@/i18n'

const { t, f } = useI18n()

const rooms = [
  { id: 'triple', guests: 3, price: '600' },
  { id: 'single', guests: 1, price: '1200' }
]
const DEFAULT_ROOM = 'single'

const activeId = ref(DEFAULT_ROOM)
const tabs = ref([])

function select(id, focus = false) {
  activeId.value = id
  if (focus) tabs.value[rooms.findIndex((r) => r.id === id)]?.focus()
}
function onTabKey(e, i) {
  const last = rooms.length - 1
  const to = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
  if (to === undefined) return
  e.preventDefault()
  select(rooms[to].id, true)
}
</script>

<template>
  <section id="hotel" data-nav="hotel" class="hotel">
    <div class="hotel__grid">
      <div class="hotel__text">
        <div class="hotel__head">
          <p class="hotel__eyebrow">{{ t('hotel.eyebrow') }}</p>
          <h2 class="hotel__title nl">{{ t('hotel.title') }}</h2>
          <p class="hotel__lead">{{ t('hotel.lead') }}</p>

          <ul class="hotel__features">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>{{ t('hotel.parking') }}</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20h.01" /><path d="M2 8.82a15 15 0 0 1 20 0" />
                <path d="M5 12.859a10 10 0 0 1 14 0" /><path d="M8.5 16.429a5 5 0 0 1 7 0" />
              </svg>
              <span>{{ t('hotel.wifi') }}</span>
            </li>
          </ul>

          <div class="hotel__times">
            <div><p class="hotel__time">14:00</p><p class="hotel__label">{{ t('hotel.checkIn') }}</p></div>
            <div><p class="hotel__time">12:00</p><p class="hotel__label">{{ t('hotel.checkOut') }}</p></div>
          </div>
        </div>


        <div class="hotel__prices">
          <p class="hotel__label" id="rooms-label">{{ t('hotel.ratesLabel') }}</p>
          <div class="prices" role="tablist" aria-labelledby="rooms-label">
            <button v-for="(r, i) in rooms" :key="r.id" :id="`room-tab-${r.id}`" :ref="(el) => (tabs[i] = el)"
              type="button" role="tab" class="price" :class="{ 'is-active': r.id === activeId }"
              :aria-selected="r.id === activeId" :tabindex="r.id === activeId ? 0 : -1" aria-controls="room-gallery"
              @click="select(r.id)" @keydown="onTabKey($event, i)">
              <span class="price__title">{{ t('hotel.rooms.' + r.id) }}</span>
              <span class="price__value"><strong>{{ r.price }}</strong> {{ t('hotel.perNight') }}</span>
              <span class="price__hint">{{ r.id === activeId ? t('hotel.shown') : t('hotel.view') }}</span>
            </button>
          </div>
        </div>

        <div class="hotel__cta"><BaseButton href="#kontakty" data-phone-modal>{{ t('hotel.book') }}</BaseButton></div>
      </div>

      <div id="room-gallery" class="hotel__gallery" role="tabpanel" :aria-labelledby="`room-tab-${activeId}`">
        <PhotoCarousel :folder="`hotel/${activeId}`" on-dark
          :label="f('hotel.panelLabel', { room: t('hotel.rooms.' + activeId) })"
          alt-key="hotel.photoAlt" :alt-vars="{ room: t('hotel.rooms.' + activeId) }" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hotel {
  background: var(--wine);
  color: #fff4ea;
  padding: clamp(56px, 4.6vw, 88px) 0; 
}

.hotel__grid {
  max-width: 1920px;
  margin-inline: auto;
  padding-inline: clamp(24px, 7.7vw, 148px);
  display: grid;
  grid-template-columns: 606fr 844fr;
  gap: clamp(40px, 9vw, 173px);
  align-items: center;
}

.hotel__text, .hotel__head { display: flex; flex-direction: column; align-items: flex-start; }
.hotel__head { width: 100%; }

.hotel__eyebrow {
  margin: 0 0 clamp(18px, 1.45vw, 28px);
  font: 500 clamp(13px, 1.04vw, 20px) var(--font-body);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 244, 234, 0.85);
}

.hotel__title {
  margin: 0 0 clamp(16px, 1.3vw, 25px);
  font: 400 clamp(38px, 3.45vw, 66px) / 1.2 var(--font-display);
  color: #fff4ea;
}

.hotel__lead {
  margin: 0 0 clamp(18px, 1.45vw, 28px);
  font-size: clamp(17px, 1.1vw, 21px);
  line-height: 1.65;
  color: rgba(255, 244, 234, 0.82);
}

.hotel__features {
  list-style: none;
  margin: 0 0 clamp(16px, 1.35vw, 26px);
  padding: 0 0 clamp(16px, 1.35vw, 26px);
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 12px clamp(20px, 1.7vw, 33px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.22);
  font-size: clamp(15px, 0.94vw, 18px);
}
.hotel__features li { display: flex; align-items: center; gap: 10px; }
.hotel__features svg { width: clamp(18px, 1.05vw, 20px); height: clamp(18px, 1.05vw, 20px); fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; flex: none; }

.hotel__times { display: flex; gap: clamp(32px, 3.3vw, 64px); margin-bottom: clamp(20px, 1.8vw, 34px); }
.hotel__times p, .hotel__prices > p { margin: 0; }
.hotel__time { font: 400 clamp(28px, 1.85vw, 36px) / 1.2 var(--font-display); color: #fff4ea; }
.hotel__label { margin: 0; font-size: clamp(14px, 0.85vw, 16px); color: rgba(255, 244, 234, 0.7); }


.hotel__prices { width: 100%; margin-bottom: clamp(22px, 1.9vw, 36px); }
.prices { margin-top: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.price {
  position: relative;
  display: block;
  width: 100%;
  padding: clamp(14px, 1.1vw, 20px) clamp(16px, 1.25vw, 24px);
  text-align: left;
  font: inherit;
  color: inherit;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
  transition: background 0.3s, border-color 0.3s;
}
.price:hover { background: rgba(255, 255, 255, 0.11); border-color: rgba(255, 255, 255, 0.4); }
.price.is-active { background: rgba(255, 255, 255, 0.15); border-color: rgba(255, 244, 234, 0.75); }

.price::before { content: ''; position: absolute; left: 0; top: 14px; bottom: 14px; width: 3px; border-radius: 0 3px 3px 0; background: var(--wood); transition: top 0.3s, bottom 0.3s; }
.price.is-active::before { top: 0; bottom: 0; border-radius: 0; }
.price > span { display: block; }
.price__title, .price__value { font-size: clamp(14px, 0.85vw, 16px); color: rgba(255, 244, 234, 0.75); }
.price__value { margin-top: 2px; }
.price__value strong { font: 400 clamp(30px, 2.1vw, 40px) / 1.1 var(--font-display); color: #fff4ea; margin-right: 4px; }
.price__hint { margin-top: 10px; font-size: clamp(13px, 0.78vw, 15px); color: rgba(255, 244, 234, 0.6); }
.price__hint::after { content: ' →'; }
.price.is-active .price__hint { color: var(--wood); }
.price.is-active .price__hint::after { content: ''; }


.hotel__gallery { --carousel-ratio: 844 / 716; }

@media (prefers-reduced-motion: reduce) { .slide, .dot::before, .price, .price::before { transition: none; } }

@media (max-width: 1024px) {
  .hotel__grid { grid-template-columns: 1fr; gap: 28px; }
  .hotel__text { display: contents; }
  .hotel__head, .hotel__prices { grid-column: 1; }
  .hotel__times, .hotel__prices { margin-bottom: 0; }
  .hotel__gallery { --carousel-ratio: 844 / 716; }
  .hotel__cta { order: 3; }
}
@media (max-width: 480px) {
  .hotel__gallery { --carousel-ratio: 844 / 716; }
  .prices { grid-template-columns: 1fr; }
}
</style>