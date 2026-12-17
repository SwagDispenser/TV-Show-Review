<script setup lang="ts">
import { UserRound } from '@lucide/vue'
import { showRepository } from '@/entities/show'
import { useResource } from '@/shared/lib'
import { RequestState } from '@/shared/ui'
const props = defineProps<{ id: number }>()
const { data, loading, error, retry } = useResource(() => props.id, showRepository.cast)
</script>
<template>
  <section class="cast">
    <h2>Акторський склад</h2>
    <RequestState
      :error="error"
      :loading="loading"
      :empty="!data?.length ? 'Даних про акторів поки немає.' : ''"
      @retry="retry"
    >
      <div class="cast__grid">
        <a
          v-for="(actor, index) in data"
          :key="index"
          :href="actor.url"
          target="_blank"
          rel="noopener"
        >
          <img v-if="actor.image" loading="lazy" :src="actor.image" alt="" /><UserRound v-else />
          <div>
            <h3>{{ actor.name }}</h3>
            <p>{{ actor.role }}</p>
          </div></a
        >
      </div>
    </RequestState>
  </section>
</template>
<style scoped lang="scss">
.cast {
  margin-top: 44px;
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 255px), 1fr));
    gap: 22px;
    margin-top: 24px;
    a {
      display: flex;
      gap: 14px;
      align-items: center;
      &:hover h3 {
        color: var(--accent);
      }
    }
    img,
    svg {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      object-fit: cover;
      object-position: center 20%;
      background: var(--soft);
    }
    h3 {
      font-size: 16px;
    }
    p {
      font-size: 14px;
      color: var(--muted);
    }
  }
}
</style>
