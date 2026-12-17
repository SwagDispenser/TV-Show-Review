<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Star } from '@lucide/vue'
import { ShowGrid } from '@/widgets/show-grid'
import { useLibrary } from '@/entities/library'
import { showRepository } from '@/entities/show'
import { useResource } from '@/shared/lib'
import { RequestState, PageNav } from '@/shared/ui'
const props = defineProps<{ ratings?: boolean }>()
const { records } = useLibrary()
const route = useRoute(),
  router = useRouter()
const ids = computed(() =>
  props.ratings
    ? records.ratedIds
        .slice()
        .sort(
          (a, b) =>
            (records.entries[b]?.review?.score ?? 0) - (records.entries[a]?.review?.score ?? 0),
        )
    : records.savedIds,
)
const size = 12
const total = computed(() => Math.max(1, Math.ceil(ids.value.length / size)))
const page = computed(() =>
  Math.max(1, Math.min(total.value, Math.floor(Number(route.query.page)) || 1)),
)
const visibleIds = computed(() => ids.value.slice((page.value - 1) * size, page.value * size))
const { loading, error, data, retry } = useResource(visibleIds, (list) =>
  Promise.all(list.map(showRepository.details)),
)
</script>
<template>
  <section id="catalog" class="library">
    <h1>
      {{ route.meta.title }} <span>{{ ids.length }}</span>
    </h1>
    <RequestState
      :loading="loading"
      :error="error"
      :empty="
        !ids.length
          ? ratings
            ? 'Ви ще не оцінили жодного серіалу. Відкрийте серіал і поставте оцінку.'
            : 'Список порожній. Натисніть закладку на постері серіалу, щоб додати його.'
          : ''
      "
      @retry="retry"
    >
      <template #action
        ><RouterLink class="button" to="/">Перейти до каталогу</RouterLink></template
      >
      <ShowGrid v-if="data" v-slot="{ show }" :shows="data">
        <RouterLink v-if="ratings" class="library__review" :to="'/shows/' + show.id">
          <strong
            ><Star fill="currentColor" /> {{ records.entries[show.id]?.review?.score }} / 10</strong
          >
          <p>{{ records.entries[show.id]?.review?.note }}</p>
        </RouterLink>
      </ShowGrid>
      <PageNav
        label="Сторінки бібліотеки"
        :page="page"
        :total="total"
        @change="router.push({ query: { page: $event } })"
      />
    </RequestState>
  </section>
</template>
<style scoped lang="scss">
.library {
  h1 {
    margin-bottom: 28px;
    span {
      font-size: 20px;
      color: var(--muted);
    }
  }
  &__review {
    display: block;
    overflow-wrap: anywhere;
    font-size: 14px;
    strong {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: var(--accent);
      padding: 5px 9px;
      background: var(--tint);
      border-radius: 8px;
      margin: 10px 0;
    }
    p {
      white-space: pre-line;
    }
  }
}
</style>
