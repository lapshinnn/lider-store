<template>
  <div class="advantages-carousel">
    <div
      class="carousel-container"
      ref="containerRef"
      @mousedown="onPointerDown"
      @mousemove="onPointerMove"
      @mouseup="onPointerUp"
      @mouseleave="onPointerUp"
      @touchstart.passive="onPointerDown"
      @touchmove.passive="onPointerMove"
      @touchend="onPointerUp"
    >
      <div class="carousel-track" ref="trackRef">
        <!-- Интро-карточка -->
        <div class="carousel-card card-intro">
          <div class="card-intro-top">
            <h3 class="card-intro-title">7 ПРИЧИН<br>ВЫБРАТЬ ЛИДЕР</h3>
          </div>
          <div class="card-intro-swipe-area">
            <div class="swipe-animation">
              <div class="cursor-swipe-wrapper">
                <img class="cursor-image" src="/images/carousel/курсор.png" alt="Курсор" width="32" height="40"/>
                <div class="swipe-lines">
                  <span class="swipe-line l1"></span>
                  <span class="swipe-line l2"></span>
                  <span class="swipe-line l3"></span>
                </div>
              </div>
            </div>
            <span class="swipe-hint">Листайте вправо</span>
          </div>
          <div class="card-intro-bottom">
            <p class="card-intro-message">Почему клиенты выбирают нас? <strong>Листайте карточки вправо</strong> — и вы увидите ключевые преимущества нашей организации!</p>
          </div>
        </div>

        <!-- Карточки преимуществ с фото -->
        <div
          v-for="(card, i) in cards"
          :key="card.id"
          class="carousel-card card-advantage"
          @mouseenter="hoveredIndex = i"
          @mouseleave="hoveredIndex = null"
        >
          <div class="card-bg" :style="{ backgroundImage: `url(${card.image})` }">
            <div class="card-overlay"></div>
            <div class="card-content" :class="{ 'is-hovered': hoveredIndex === i }">
              <h4 class="card-title">{{ card.title }}</h4>
              <p class="card-text">{{ card.text }}</p>
            </div>
          </div>
        </div>

        <!-- Спейсер: пустой отступ после последней карточки -->
        <div class="carousel-spacer" ref="spacerRef"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { store } from '../stores'

const appStore = store()

interface AdvantageCard {
  id: number
  title: string
  text: string
  fullDescription: string
  image: string
}

const defaultAdvantages: AdvantageCard[] = [
  { id: 1, title: 'Оригинальные решения', text: 'Большинство решений на рынке создаём мы — другие компании лишь повторяют их. Мы искренне считаем, что оригинал лучше копии.', fullDescription: 'Мы не копируем, а создаём. На протяжении 14 лет компания «Лидер» разрабатывает собственные оригинальные решения в области малоэтажного строительства. Многие технологии, которые сегодня используют другие компании, были впервые внедрены именно нами. Мы гордимся тем, что задаём стандарты качества в отрасли, а не следуем за устаревшими шаблонами. Каждый наш проект — это уникальная инженерная мысль, адаптированная под конкретные условия участка и пожелания заказчика.', image: '/images/carousel/7856875654674.jpg' },
  { id: 2, title: 'Крупнейшее производство в России', text: 'Более 14 лет на рынке, свыше 300 сотрудников и производственные площади более 12 000 м². Развиваем малоэтажное строительство и создаём готовые решения.', fullDescription: 'Собственная производственная база «Лидер» — одна из крупнейших в России. На площади свыше 12 000 квадратных метров трудятся более 300 квалифицированных специалистов. Мы располагаем современным парком деревообрабатывающего оборудования, что позволяет контролировать качество на всех этапах — от заготовки сырья до отгрузки готовых домокомплектов. За 14 лет работы мы реализовали сотни проектов по всей стране, постоянно расширяя ассортимент и совершенствуя технологии.', image: '/images/carousel/4545765.jpg' },
  { id: 3, title: 'Индивидуальный подход', text: 'Разрабатываем проект с учётом всех пожеланий клиента. Учитываем особенности участка, климата и бюджета.', fullDescription: 'Каждый клиент для нас — особенный. Мы не предлагаем шаблонных решений: перед началом проектирования наши архитекторы и инженеры тщательно изучают особенности вашего участка, климатические условия региона и, конечно, ваши личные пожелания. Бюджет проекта согласовывается заранее и остаётся прозрачным на всех этапах — никаких скрытых доплат. Мы находим оптимальный баланс между стоимостью, качеством материалов и архитектурной выразительностью.', image: '/images/carousel/98.jpg' },
  { id: 4, title: 'Работаем по всей России', text: 'От Калининграда до Владивостока. Оперативная доставка материалов и выезд бригады на объект в любой регион.', fullDescription: 'География проектов «Лидер» охватывает всю страну — от западных границ до Дальнего Востока. Мы организовали логистическую цепочку, позволяющую доставлять строительные материалы и домокомплекты в любой регион России в кратчайшие сроки. Наши строительные бригады выезжают на объекты в любую точку страны. Благодаря отлаженной системе транспортной логистики и наличию собственного автопарка мы гарантируем соблюдение сроков доставки и монтажа.', image: '/images/carousel/09.jpg' },
  { id: 5, title: 'Гарантия качества', text: 'До 5 лет гарантии на все виды работ. Прозрачная смета без скрытых платежей. Официальный договор.', fullDescription: 'Мы уверены в качестве своей работы и подтверждаем это официальной гарантией до 5 лет на все виды строительно-монтажных работ. Каждый договор заключается в письменной форме и содержит исчерпывающую смету с фиксацией всех статей расходов — вы точно знаете, за что платите. В случае возникновения вопросов наша сервисная служба оперативно выезжает на объект для устранения любых недочётов. Честность и открытость — главные принципы нашей работы с клиентами.', image: '/images/carousel/987.jpg' },
  { id: 6, title: 'Собственное производство материалов', text: 'Контролируем весь цикл обработки древесины — от заготовки до готовых элементов. Это гарантирует стабильное качество и независимость от поставщиков.', fullDescription: 'В отличие от многих компаний-посредников, «Лидер» самостоятельно контролирует полный цикл лесопереработки. Мы заготавливаем древесину, проводим её камерную сушку, строгание, профилирование и антисептирование на собственном оборудовании. Это даёт нам полную независимость от сторонних поставщиков и гарантирует стабильно высокое качество каждой детали дома. Все материалы проходят многоступенчатый контроль, исключающий попадание брака в производство.', image: '/images/carousel/231.jpg' },
  { id: 7, title: 'Экологичность и безопасность', text: 'Используем только сертифицированные материалы. Все дома соответствуют строгим экологическим стандартам.', fullDescription: 'Забота об экологии и здоровье наших клиентов — один из приоритетов компании «Лидер». Мы используем только сертифицированные строительные материалы, прошедшие проверку на соответствие российским и международным стандартам безопасности. Древесина проходит специальную обработку, сохраняющую её натуральные свойства и продлевающую срок службы. Все дома соответствуют строгим экологическим нормам и санитарно-гигиеническим требованиям, что подтверждено соответствующими сертификатами.', image: '/images/carousel/76.jpg' }
]

const cards = computed<AdvantageCard[]>(() => {
  const saved = appStore.siteSettings?.advantages
  if (saved && saved.length > 0) {
    return saved.map((item: Record<string, unknown>, index: number) => ({
      id: (item.id as number) || index + 1,
      title: item.title as string,
      text: item.text as string,
      fullDescription: (item.fullDescription as string) || (item.text as string),
      image: item.image as string
    }))
  }
  return defaultAdvantages
})

const containerRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)
const spacerRef = ref<HTMLElement | null>(null)
const hoveredIndex = ref<number | null>(null)

// --- Состояние drag/swipe ---
const trackOffset = ref(0)

let isDragging = false
let startPointerX = 0
let startOffset = 0
let velocity = 0
let lastMoveTime = 0
let lastMoveX = 0
let inertiaFrame: number | null = null
let snapTimeout: ReturnType<typeof setTimeout> | null = null

let containerWidth = 0
let resizeObserver: ResizeObserver | null = null

const CARD_GAP = 28
const getCardStep = () => window.innerWidth < 768 ? window.innerWidth * 0.85 + 20 : 480 + CARD_GAP
const OVERSCROLL = 80
const FRICTION = 0.93
const VELOCITY_THRESHOLD = 0.5

function recalcBounds() {
  if (!trackRef.value || !containerRef.value) return
  containerWidth = containerRef.value.clientWidth
  applyTransform()
}

/**
 * Возвращает минимальный translateX (самое левое положение трека).
 * scrollWidth включает спейсер в конце трека.
 */
function getMinTranslate(): number {
  if (!trackRef.value) return 0
  return Math.min(0, containerWidth - trackRef.value.scrollWidth)
}

function applyTransform(smooth = false) {
  if (!trackRef.value) return
  if (smooth) {
    trackRef.value.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  } else {
    trackRef.value.style.transition = 'none'
  }
  trackRef.value.style.transform = `translateX(${trackOffset.value}px)`
}

function getPointerX(e: MouseEvent | TouchEvent): number {
  return 'touches' in e ? e.touches[0].clientX : e.clientX
}

function onPointerDown(e: MouseEvent | TouchEvent) {
  isDragging = true
  startPointerX = getPointerX(e)
  startOffset = trackOffset.value
  velocity = 0
  lastMoveTime = Date.now()
  lastMoveX = startPointerX
  cancelInertia()
  if (snapTimeout) {
    clearTimeout(snapTimeout)
    snapTimeout = null
  }
  containerRef.value?.classList.add('dragging')
}

function onPointerMove(e: MouseEvent | TouchEvent) {
  if (!isDragging || !containerRef.value) return

  const clientX = getPointerX(e)
  const delta = clientX - startPointerX
  const proposedOffset = startOffset + delta

  if (proposedOffset > OVERSCROLL) {
    trackOffset.value = OVERSCROLL + (proposedOffset - OVERSCROLL) * 0.2
  } else {
    trackOffset.value = proposedOffset
  }

  const minTranslate = getMinTranslate()
  if (trackOffset.value < minTranslate) {
    trackOffset.value = minTranslate + (trackOffset.value - minTranslate) * 0.2
  }

  const now = Date.now()
  const dt = now - lastMoveTime
  if (dt > 0) {
    velocity = (clientX - lastMoveX) / dt * 16
  }
  lastMoveTime = now
  lastMoveX = clientX

  applyTransform()
}

function onPointerUp() {
  if (!isDragging) return
  isDragging = false
  containerRef.value?.classList.remove('dragging')

  const absVelocity = Math.abs(velocity)
  if (absVelocity > VELOCITY_THRESHOLD) {
    startInertia(velocity)
  } else {
    snapToNearest()
  }
}

function startInertia(initialVelocity: number) {
  cancelInertia()
  let vel = initialVelocity

  function step() {
    vel *= FRICTION
    trackOffset.value += vel

    const minTranslate = getMinTranslate()
    if (trackOffset.value > 0) {
      trackOffset.value = 0
      vel = 0
    } else if (trackOffset.value < minTranslate) {
      trackOffset.value = minTranslate
      vel = 0
    }

    applyTransform()

    if (Math.abs(vel) > VELOCITY_THRESHOLD) {
      inertiaFrame = requestAnimationFrame(step)
    } else {
      snapToNearest()
    }
  }

  inertiaFrame = requestAnimationFrame(step)
}

function cancelInertia() {
  if (inertiaFrame !== null) {
    cancelAnimationFrame(inertiaFrame)
    inertiaFrame = null
  }
}

function snapToNearest() {
  const minTranslate = getMinTranslate()
  const cardStep = getCardStep()
  const nearestIndex = Math.round(-trackOffset.value / cardStep)
  let targetOffset = -(nearestIndex * cardStep)
  targetOffset = Math.min(targetOffset, 0)
  targetOffset = Math.max(targetOffset, minTranslate)
  trackOffset.value = targetOffset
  applyTransform(true)
}

onMounted(() => {
  recalcBounds()
  if (containerRef.value) {
    resizeObserver = new ResizeObserver(() => {
      recalcBounds()
    })
    resizeObserver.observe(containerRef.value)
  }
})

onBeforeUnmount(() => {
  cancelInertia()
  if (snapTimeout) {
    clearTimeout(snapTimeout)
    snapTimeout = null
  }
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
})
</script>

<style scoped>
.advantages-carousel {
  position: relative;
  width: 100vw;
  overflow: hidden;
}

.carousel-container {
  overflow: hidden;
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
}

.carousel-container.dragging {
  cursor: grabbing;
}

.carousel-track {
  display: flex;
  gap: 28px;
  padding-left: 60px;
  will-change: transform;
}

/* Спейсер — невидимый отступ после последней карточки */
.carousel-spacer {
  flex: 0 0 auto;
  width: 100px;
}

/* --- Карточки --- */
.carousel-card {
  flex: 0 0 480px;
  border-radius: 28px;
  overflow: hidden;
  height: 620px;
  transition: transform 0.3s ease;
}

.carousel-card:hover {
  transform: translateY(-4px);
}

/* Интро-карточка */
.card-intro {
  background: #F4F4F5;
  display: flex;
  flex-direction: column;
  padding: 2.8rem 2.2rem;
  text-align: left;
}

.card-intro-swipe-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.swipe-animation {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: swipeGesture 2.2s ease-in-out infinite;
}

.cursor-swipe-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
}

.cursor-image {
  display: block;
  width: 32px;
  height: auto;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
  animation: cursorSwipeMove 2.2s ease-in-out infinite;
  transform-origin: 4px 4px;
}

.swipe-lines {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}

.swipe-line {
  display: block;
  height: 2.5px;
  background: #999;
  border-radius: 2px;
  opacity: 0;
}

.swipe-line.l1 { width: 28px; animation: swipeLine 2.2s ease-in-out infinite; animation-delay: 0.3s; }
.swipe-line.l2 { width: 40px; animation: swipeLine 2.2s ease-in-out infinite; animation-delay: 0.6s; }
.swipe-line.l3 { width: 28px; animation: swipeLine 2.2s ease-in-out infinite; animation-delay: 0.9s; }

@keyframes swipeGesture {
  0%   { transform: translateX(0); }
  20%  { transform: translateX(-18px); }
  50%  { transform: translateX(-18px); }
  70%  { transform: translateX(0); }
  100% { transform: translateX(0); }
}

@keyframes cursorSwipeMove {
  0%   { transform: translateX(0) rotate(0deg); }
  20%  { transform: translateX(-22px) rotate(8deg); }
  50%  { transform: translateX(-22px) rotate(8deg); }
  70%  { transform: translateX(0) rotate(0deg); }
  100% { transform: translateX(0) rotate(0deg); }
}

@keyframes swipeLine {
  0%   { opacity: 0; transform: scaleX(0); transform-origin: left; }
  15%  { opacity: 0; transform: scaleX(0); transform-origin: left; }
  30%  { opacity: 1; transform: scaleX(1); transform-origin: left; }
  55%  { opacity: 1; transform: scaleX(1); transform-origin: left; }
  70%  { opacity: 0; transform: scaleX(0); transform-origin: left; }
  100% { opacity: 0; transform: scaleX(0); transform-origin: left; }
}

.swipe-hint { font-size: 0.9rem; font-weight: 400; color: #888; letter-spacing: 0.5px; }
.card-intro-top { display: flex; flex-direction: column; gap: 1rem; }
.card-intro-bottom { display: flex; flex-direction: column; gap: 1rem; }

.card-intro-title { font-size: 2.6rem; font-weight: 700; color: #111; line-height: 1.2; margin: 0; letter-spacing: 2px; text-transform: uppercase; }
.card-intro-message { font-size: 1.2rem; font-weight: 400; color: #555; line-height: 1.7; margin: 0; }
.card-intro-message strong { color: #111; font-weight: 600; }

.card-advantage { position: relative; outline: none; }

.card-bg { width: 100%; height: 100%; background-size: cover; background-position: center; position: relative; display: flex; align-items: flex-end; }
.card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.05) 100%); transition: opacity 0.3s ease; }
.card-content { position: relative; z-index: 2; padding: 2.5rem 2rem; color: white; transition: transform 0.3s ease; }
.card-content.is-hovered { transform: translateY(-4px); }
.card-title { font-size: 1.6rem; font-weight: 700; margin-bottom: 0.8rem; letter-spacing: 0.3px; line-height: 1.3; }
.card-text { font-size: 0.95rem; line-height: 1.7; opacity: 0.85; max-width: 400px; }

@media (max-width: 768px) {
  .carousel-card { flex: 0 0 85vw; height: auto; min-height: 550px; }
  .carousel-track { gap: 20px; padding-left: 20px; }
  .carousel-spacer { width: 20px; }
  .card-intro { padding: 2rem 1.5rem; }
  .card-intro-title { font-size: 1.5rem; }
  .card-intro-message { font-size: 1rem; }
  .cursor-image { width: 26px; }
  .swipe-line.l1 { width: 20px; }
  .swipe-line.l2 { width: 30px; }
  .swipe-line.l3 { width: 20px; }
  .swipe-hint { font-size: 0.8rem; }
  .card-title { font-size: 1.3rem; }
}
</style>