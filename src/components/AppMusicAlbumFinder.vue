<template>
    <Application finder layout="landscape" themes="dark" type="app" variant="dark">
        <SearchBar
            button-label="Search"
            :disabled="loading || (!query.trim() && !searched)"
            :model-value="query"
            placeholder="Search for your favorite artist or band..."
            @search="searchAlbums"
            @update:model-value="updateQuery"
        />

        <ScreenShowcase v-if="!searched" :items="showcaseItems" variant="3x2" @select="openShowcaseItem" />

        <SearchResults
            v-else
            :error="error"
            :items="albums"
            :loading="loading"
            @select="openAlbum"
        />

        <AlbumResult
            v-if="activeAlbum"
            :key="activeAlbum.id"
            :album="activeAlbum"
            :error="detailsError"
            :loading="detailsLoading"
            :model-value="detailsVisible"
            :tracks="tracks"
            @retry="loadAlbumDetails(activeAlbum)"
            @update:model-value="updateDetailsVisibility"
        />
    </Application>

    <Copyright />
</template>

<script lang="ts" setup>
import { onBeforeUnmount } from 'vue'
import { Application, Copyright, ScreenShowcase, SearchBar } from 'vue-design-system'

import { useDetails } from '@/composables/useDetails'
import { useSearch } from '@/composables/useSearch'
import { useUrl } from '@/composables/useUrl'

import AlbumResult from '@/components/AlbumResult.vue'
import SearchResults from '@/components/SearchResults.vue'

import carrie from '@/assets/carrie-underwood.png'
import dido from '@/assets/dido.png'
import emeli from '@/assets/emeli-sande.png'
import halsey from '@/assets/halsey.png'
import hayley from '@/assets/hayley-williams.png'
import taylor from '@/assets/taylor-swift.png'

import type { ShowcaseItem, ShowcaseItems } from 'vue-design-system'
import type { Album } from '@/types/musicAlbumFinder'

const {
    albums,
    error,
    loading,
    query,
    searched,
    cancelSearch,
    loadAlbums,
    resetSearch
} = useSearch()

const {
    activeAlbum,
    detailsError,
    detailsLoading,
    detailsVisible,
    tracks,
    loadAlbumDetails,
    resetDetails,
    showAlbumDetails
} = useDetails()

const { clearAlbum, getSearchHref, invalidateUrlChange, navigateToSearch, setAlbum } = useUrl(
    async searchQuery => {
        resetDetails()
        query.value = searchQuery

        if (searchQuery) await loadAlbums(searchQuery)
        else resetSearch()
    },
    albumId => {
        const album = albums.value.find(item => item.id === albumId)

        if (album) void showAlbumDetails(album)
    }
)

const createShowcaseItem = (name: string, image: string) => ({
    href: getSearchHref(name),
    image,
    name
})

const showcaseItems: ShowcaseItems<'3x2'> = [
    createShowcaseItem('Taylor Swift', taylor),
    createShowcaseItem('Emeli Sandé', emeli),
    createShowcaseItem('Halsey', halsey),
    createShowcaseItem('Carrie Underwood', carrie),
    createShowcaseItem('Hayley Williams', hayley),
    createShowcaseItem('Dido', dido)
]

const searchAlbums = () => navigateToSearch(query.value.trim())

const updateQuery = (value: string) => {
    invalidateUrlChange()
    cancelSearch()
    query.value = value
}

const openAlbum = (album: Album) => {
    setAlbum(album.id)
    return showAlbumDetails(album)
}

const updateDetailsVisibility = (value: boolean) => {
    if (value) {
        detailsVisible.value = true
        return
    }

    clearAlbum()
    resetDetails()
}

const openShowcaseItem = (item: ShowcaseItem, event: MouseEvent) => {
    event.preventDefault()
    void navigateToSearch(item.name)
}

onBeforeUnmount(() => {
    cancelSearch()
    resetDetails()
})
</script>