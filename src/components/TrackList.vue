<template>
    <ResultDetailsContainer :aria-label.camel="'Track list'" :error="error" :loading="loading" @retry="emit('retry')">
        <div class="az-track-list">
            <h3 class="az-track-list__label">Track list:</h3>

            <TrackItem v-for="track in tracks" :key="track.id" :track="track" />
        </div>
    </ResultDetailsContainer>
</template>

<script lang="ts" setup>
import { ResultDetailsContainer } from 'vue-design-system'

import TrackItem from '@/components/TrackItem.vue'

import type { Track } from '@/types/musicAlbumFinder'

defineProps<{
    error: string | null
    loading: boolean
    tracks: Track[]
}>()

const emit = defineEmits<{
    (event: 'retry'): void
}>()
</script>

<style lang="scss" scoped>
.az-track-list {
    width: 100%;
    padding-inline-end: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;

    @media (max-width: 767px) {
        padding: 0;
    }

    &__label {
        font-size: 12px;
        line-height: 1em;
        @include themes(color, $art: $color-sand-400, $dark: #8ACFCA);
        text-transform: uppercase;
    }
}
</style>