<script setup lang="ts">
import { ShowSpotlight } from '@/widgets/spotlight'
import { ShowGrid } from '@/widgets/show-grid'
import { useCatalog, CatalogFilters } from '@/features/catalog'
import { BaseButton, PageNav, RequestState } from '@/shared/ui'
const { data, loading, error, retry, shows, genre, sort, q, set, total, batch, page } = useCatalog()
</script>
<template>
  <div>
    <ShowSpotlight v-if="data?.length && !q && batch === 1 && page === 1" :shows="data" />
    <section id="catalog">
      <h1>{{ q ? 'Результати пошуку «' + q + '»' : 'Каталог серіалів' }}</h1>
      <CatalogFilters
        :genre="genre"
        :sort="sort"
        @genre="set('genre', $event)"
        @sort="set('sort', $event)"
      />
      <RequestState
        :error="error"
        :loading="loading"
        :empty="!shows.length ? 'Серіалів не знайдено. Спробуйте іншу назву або жанр.' : ''"
        @retry="retry"
      >
        <template #action><RouterLink class="button" to="/">Скинути фільтри</RouterLink></template>
        <ShowGrid :shows="shows" />
        <PageNav
          label="Сторінки каталогу"
          :page="page"
          :total="total"
          @change="set('page', $event)"
        />
      </RequestState>
      <div v-if="!q && !loading && !error" class="batch">
        <p>Добірка {{ batch }} · Фільтр і сортування діють у межах однієї сторінки TVmaze.</p>
        <div class="actions">
          <BaseButton
            v-if="batch > 1"
            variant="outline"
            label="Попередня добірка"
            @click="set('batch', batch - 1)"
          />
          <BaseButton
            v-if="data?.length"
            variant="outline"
            label="Наступна добірка"
            @click="set('batch', batch + 1)"
          />
        </div>
      </div>
    </section>
  </div>
</template>
<style scoped lang="scss">
h1 {
  overflow-wrap: anywhere;
}
.batch {
  display: flex;
  align-items: center;
  gap: 18px;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-top: 22px;
  p {
    font-size: 13px;
    color: var(--muted);
  }
}
</style>
