<template>
    <ResultDetails
        :model-value="modelValue"
        title="Album details"
        @update:model-value="emit('update:modelValue', $event)"
    >
        <template #start>
            <AlbumCover :cover="album.image" :cover-color="album.coverColor" :size="320" variant="cover" />

            <ResultPerson :avatar="album.artistAvatar" :heading="album.artist" :description="artistType" />
        </template>

        <template #header>
            <ResultHeader :heading="album.title" :description="album.description" />
        </template>

        <TrackList :error="error" :loading="loading" :tracks="tracks" @retry="emit('retry')" />
    </ResultDetails>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { ResultDetails, ResultHeader, ResultPerson } from 'vue-design-system'

import AlbumCover from '@/components/AlbumCover.vue'
import TrackList from '@/components/TrackList.vue'

import type { Album, Track } from '@/types/musicAlbumFinder'

const props = defineProps<{
    album: Album
    error: string | null
    loading: boolean
    modelValue: boolean
    tracks: Track[]
}>()

const emit = defineEmits<{
    (event: 'retry'): void
    (event: 'update:modelValue', value: boolean): void
}>()

const artistType = computed(() => {
    return props.album.artistType === 'Group' ? 'Band' : 'Artist'
})
</script>

<style lang="scss" scoped>
.az-result-header {
    @media (max-width: 480px) {
        :deep(.az-result-header__title) {
            display: flow-root;
        }
    }
}
</style>