import { ref } from 'vue'
import uk from './uk'
import en from './en'

/*
  Легка двомовна система без зайвих бібліотек.
    const { t, f, locale, setLocale } = useI18n()
    t('hero.title')                      → рядок (або масив/обʼєкт зі словника)
    f('hotel.photoAlt', { n: 1 })        → рядок із підстановкою {n}
  Нові тексти додавайте в uk.js і en.js під тим самим ключем.
  Рядки з "\n" показуються в кілька рядків — додайте до елемента клас  nl  (див. styles/base.css).
*/
const messages = { uk, en }
export const LOCALES = ['uk', 'en']
const KEY = 'sadyba-lang'

const pick = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj)

function initial() {
  try {
    const saved = localStorage.getItem(KEY)
    if (messages[saved]) return saved
  } catch { /* приватний режим тощо */ }
  return 'uk'
}

const locale = ref(initial())

// мова документа, заголовок вкладки й опис для пошукових систем
function apply(l) {
  document.documentElement.lang = l
  document.title = pick(messages[l], 'meta.title')
  document.querySelector('meta[name="description"]')?.setAttribute('content', pick(messages[l], 'meta.description'))
}
apply(locale.value)

export function setLocale(l) {
  if (!messages[l]) return
  locale.value = l
  try { localStorage.setItem(KEY, l) } catch { /* ignore */ }
  apply(l)
}

export function useI18n() {
  // читаємо locale.value всередині, тому шаблони перемальовуються при зміні мови
  const t = (key) => pick(messages[locale.value], key) ?? pick(messages.uk, key) ?? key
  const f = (key, vars = {}) => String(t(key)).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '')
  return { t, f, locale, setLocale }
}
