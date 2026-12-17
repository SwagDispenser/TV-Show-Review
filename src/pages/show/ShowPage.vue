<script setup lang="ts">
import { ArrowLeft, Star, ExternalLink } from '@lucide/vue'
import { useRouter } from 'vue-router'
import { SaveShow } from '@/features/watchlist'
import { RatingForm } from '@/features/rating'
import { CastList } from '@/widgets/cast'
import { genreName, showRepository } from '@/entities/show'
import { useResource } from '@/shared/lib'
import { RequestState } from '@/shared/ui'
const props = defineProps<{ id: number }>()
const router = useRouter()
function back() {
  if (window.history.state?.back) router.back()
  else router.push('/')
}
const { data: show, loading, error, retry } = useResource(() => props.id, showRepository.details)
</script>
<template>
  <div>
    <button class="back" @click="back"><ArrowLeft /> Назад</button>
    <RequestState :error="error" :loading="loading" @retry="retry">
      <template v-if="show">
        <section class="details">
          <img v-if="show.poster" class="details__poster" :src="show.poster" :alt="show.name" />
          <div class="details__info">
            <h1>{{ show.name }}</h1>
            <div class="details__meta">
              <strong v-if="show.rating"><Star fill="currentColor" />{{ show.rating }}</strong>
              {{
                [show.year, show.network, show.runtime ? show.runtime + ' хв' : '']
                  .filter(Boolean)
                  .join(' · ')
              }}
            </div>
            <p class="details__genres">
              <RouterLink
                v-for="genre in show.genres"
                :key="genre"
                :to="{ path: '/', query: { genre } }"
                >{{ genreName(genre) }}</RouterLink
              >
            </p>
            <p lang="en">{{ show.summary || 'Опис поки відсутній.' }}</p>
            <div class="actions">
              <SaveShow :id="show.id" :name="show.name" />
              <a :href="show.url" target="_blank" rel="noopener">TVmaze <ExternalLink /></a>
            </div>
          </div>
          <RatingForm :id="show.id" />
        </section>
        <CastList :id="show.id" />
      </template>
    </RequestState>
  </div>
</template>
<style scoped lang="scss">
.back,
.details__meta,
.details__meta strong,
.details a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.back {
  color: var(--muted);
  margin-bottom: 25px;
  font-weight: 700;
  font-size: 15px;
  &:hover {
    color: var(--accent);
  }
}
.details {
  display: flex;
  align-items: flex-start;
  gap: 30px;
  &__poster {
    border-radius: 16px;
    width: clamp(180px, 17vw, 255px);
  }
  &__info {
    flex: 1;
    min-width: 0;
    line-height: 1.65;
    font-size: 15px;
    overflow-wrap: anywhere;
  }
  &__meta {
    color: var(--muted);
    margin-top: 15px;
    strong {
      color: var(--text);
      font-size: 17px;
      margin-right: 8px;
      svg {
        color: #e9a614;
      }
    }
  }
  &__genres {
    display: flex;
    gap: 7px;
    flex-wrap: wrap;
    margin: 14px 0;
    a {
      background: var(--tint);
      border-radius: 20px;
      padding: 4px 12px;
      font-size: 13px;
    }
  }
  a {
    color: var(--accent);
    font-weight: 700;
    &:hover {
      text-decoration: underline;
    }
  }
  .actions {
    margin-top: 20px;
    gap: 20px;
  }
  .rating {
    width: 39%;
    min-width: 420px;
  }
  @media (max-width: 1080px) {
    flex-wrap: wrap;
    .rating {
      min-width: 0;
      width: 100%;
    }
  }
  @media (max-width: 600px) {
    gap: 18px;
    &__poster {
      width: 145px;
    }
    &__info {
      flex-basis: 100%;
    }
  }
}
</style>
