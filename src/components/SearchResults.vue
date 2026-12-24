<template>
    <ResultsContainer :error="error" :loading="loading">
        <ResultCard
            v-for="item in items"
            :key="item.id"
            :heading="item.title"
            :description="item.description"
            @select="emit('select', item)"
        >
            <template #image>
                <AlbumCover
                    :cover="item.image"
                    :cover-color="item.coverColor"
                    variant="vinyl"
                />
            </template>
        </ResultCard>
    </ResultsContainer>
</template>

<script lang="ts" setup>
import { ResultCard, ResultsContainer } from 'vue-design-system'

import AlbumCover from '@/components/AlbumCover.vue'

import type { Album } from '@/types/musicAlbumFinder'

defineProps<{
    error: string | null
    items: Album[]
    loading: boolean
}>()

const emit = defineEmits<{
    (event: 'select', item: Album): void
}>()
</script>

<style lang="scss" scoped>
.az-result-card {
    @media (min-width: 481px) and (max-width: 767px) {
        padding-inline-end: 6px;

        :deep(.az-result-card__details) {
            margin-inline-end: -6px;
        }
    }
}
</style>