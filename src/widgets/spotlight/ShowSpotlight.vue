<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Star } from '@lucide/vue'
import { type Show, genreName } from '@/entities/show'
import { SaveShow } from '@/features/watchlist'
const props = defineProps<{ shows: Show[] }>()
const slides = [
  {
    id: 169,
    image: '219/547904',
    position: '29%',
    text: 'Учитель хімії Волтер Вайт дізнається про свій діагноз і разом із колишнім учнем поринає у світ криміналу.',
  },
  {
    id: 82,
    image: '213/533549',
    position: '50%',
    text: 'Поки великі доми Вестеросу змагаються за Залізний трон, за Стіною прокидається давня загроза.',
  },
  {
    id: 66,
    image: '4/12070',
    position: '18%',
    text: 'Поява нової сусідки Пенні змінює звичне життя двох фізиків і їхніх друзів.',
  },
]
const index = ref(0)
const slide = computed(() => slides[index.value]!)
const show = computed(() => props.shows.find((item) => item.id === slide.value.id))
function move(step: number) {
  index.value = (index.value + step + slides.length) % slides.length
}
</script>
<template>
  <section v-if="show" class="hero" aria-label="Вибір редакції">
    <Transition name="fade">
      <img
        :key="slide.id"
        class="hero__image"
        :src="'https://static.tvmaze.com/uploads/images/original_untouched/' + slide.image + '.jpg'"
        :style="{ objectPosition: 'center ' + slide.position }"
        alt=""
        fetchpriority="high"
      />
    </Transition>
    <div class="hero__content" aria-live="polite">
      <div class="hero__label"><Sparkles />Вибір редакції</div>
      <h2>{{ show.name }}</h2>
      <div class="hero__meta">
        <Star fill="currentColor" /><strong>{{ show.rating }}</strong
        ><i />{{ show.year }}<i />{{ show.genres.map(genreName).join(', ') }}
      </div>
      <p>{{ slide.text }}</p>
      <div class="actions">
        <RouterLink class="button" :to="'/shows/' + show.id">Детальніше <ArrowRight /></RouterLink>
        <SaveShow :id="show.id" :name="show.name" glass />
      </div>
    </div>
    <div class="hero__nav">
      <button aria-label="Попередній серіал" @click="move(-1)"><ChevronLeft /></button>
      <span v-for="(_, n) in slides" :key="n" :class="{ hero__active: n === index }" />
      <button aria-label="Наступний серіал" @click="move(1)"><ChevronRight /></button>
    </div>
  </section>
</template>
<style scoped lang="scss">
.hero {
  background: #15151b;
  color: white;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 22px;
  margin-bottom: 36px;
  &__image,
  &:after {
    position: absolute;
    top: 0;
    right: 0;
    width: 77%;
    height: 100%;
    object-fit: cover;
    z-index: -2;
  }
  &:after {
    content: '';
    width: 100%;
    z-index: -1;
    background:
      linear-gradient(
        90deg,
        #15151b 23%,
        rgba(21, 21, 27, 0.92) 31%,
        rgba(21, 21, 27, 0.25) 64%,
        transparent 90%
      ),
      linear-gradient(0deg, #0d0b1559, transparent 50%);
  }
  &__content {
    padding: clamp(30px, 3.1vw, 48px) 4%;
    max-width: 610px;
  }
  &__label,
  &__meta,
  &__nav {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  &__label {
    font-weight: 800;
    font-size: 12px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #dacaff;
    svg {
      width: 18px;
      height: 18px;
    }
  }
  h2 {
    font-size: clamp(40px, 4.3vw, 62px);
    letter-spacing: -0.055em;
    margin: 12px 0;
  }
  &__meta {
    font-size: 14px;
    font-weight: 600;
    svg {
      width: 17px;
      color: var(--gold);
    }
    i {
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: #ffffff88;
      margin: 0 3px;
    }
  }
  p {
    font-size: 15px;
    line-height: 1.6;
    max-width: 475px;
    margin: 16px 0 24px;
    color: #e3e1e8;
  }
  &__nav {
    position: absolute;
    bottom: 26px;
    right: 30px;
    gap: 6px;
    button {
      display: grid;
      place-items: center;
      border: 1px solid #ffffff50;
      border-radius: 50%;
      background: #14121b77;
      backdrop-filter: blur(12px);
      width: 36px;
      height: 36px;
      margin: 0 6px;
      &:hover {
        background: #7045ed;
      }
    }
    span {
      width: 6px;
      height: 6px;
      border-radius: 4px;
      background: #ffffff80;
    }
    .hero__active {
      width: 18px;
      background: white;
    }
  }
  @media (max-width: 850px) {
    p {
      max-width: 53%;
      font-size: 14px;
    }
    &__image {
      width: 90%;
      right: -14%;
    }
    &:after {
      background: linear-gradient(90deg, #15151b 24%, #15151b99 60%, transparent);
    }
  }
  @media (max-width: 650px) {
    margin-bottom: 25px;
    border-radius: 17px;
    &__content {
      padding: 100px 18px 20px;
    }
    &__image {
      width: 100%;
      right: 0;
    }
    &:after {
      background: linear-gradient(0deg, #111118 3%, #111118ca 49%, #11111820 100%);
    }
    &__nav {
      top: 12px;
      bottom: auto;
      right: 6px;
      span {
        display: none;
      }
      button {
        margin: 0 3px;
      }
    }
    h2 {
      font-size: 33px;
      margin: 8px 0;
    }
    &__meta {
      font-size: 12px;
      gap: 5px;
      flex-wrap: wrap;
    }
    &__label {
      font-size: 10px;
    }
    p {
      display: none;
    }
    .actions {
      margin-top: 20px;
      gap: 7px;
      .button {
        font-size: 13px;
        gap: 5px;
        padding-inline: 11px;
      }
    }
  }
}
</style>
