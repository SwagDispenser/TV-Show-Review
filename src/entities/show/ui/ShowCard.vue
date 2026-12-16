<script setup lang="ts">
import { ref } from 'vue'
import { Star, ImageOff } from '@lucide/vue'
import { genreName, type Show } from '../model/types'
const posterFailed = ref(false)
defineProps<{ show: Show }>()
defineEmits<{ prefetch: [id: number] }>()
</script>
<template>
  <article class="card" @mouseenter="$emit('prefetch', show.id)">
    <RouterLink :to="'/shows/' + show.id" @focus="$emit('prefetch', show.id)">
      <div class="card__art">
        <img
          v-if="show.poster && !posterFailed"
          @error="posterFailed = true"
          loading="lazy"
          :src="show.poster"
          alt=""
        /><ImageOff v-else />
        <span v-if="show.rating !== null" class="card__rating"
          ><Star fill="currentColor" />{{ show.rating.toFixed(1) }}</span
        >
      </div>
      <h3>{{ show.name }}</h3>
      <p>
        {{ [show.year, ...show.genres.slice(0, 2).map(genreName)].filter(Boolean).join(' · ') }}
      </p>
    </RouterLink>
    <div class="card__button"><slot name="button" /></div>
    <slot />
  </article>
</template>
<style scoped lang="scss">
.card {
  position: relative;
  min-width: 0;
  &__art {
    aspect-ratio: 210/295;
    position: relative;
    overflow: hidden;
    border-radius: 15px;
    display: grid;
    place-items: center;
    background: var(--soft);
    color: var(--muted);
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s;
    }
  }
  &__button {
    position: absolute;
    right: 10px;
    top: 10px;
  }
  &__rating {
    display: flex;
    align-items: center;
    gap: 5px;
    position: absolute;
    top: 10px;
    left: 10px;
    padding: 5px 9px;
    background: #101018cf;
    color: white;
    border-radius: 8px;
    backdrop-filter: blur(10px);
    font-size: 13px;
    font-weight: 800;
    svg {
      color: var(--gold);
      width: 14px;
    }
  }
  h3,
  p {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  h3 {
    font-size: 17px;
    margin: 12px 0 4px;
    letter-spacing: -0.025em;
  }
  p {
    font-size: 13px;
    color: var(--muted);
  }
  a:hover {
    color: var(--accent);
    img {
      transform: scale(1.045);
    }
  }
  @media (max-width: 540px) {
    h3 {
      font-size: 15px;
    }
    &__button {
      right: 6px;
      top: 6px;
    }
    &__rating {
      left: 6px;
      top: 6px;
    }
  }
}
</style>
