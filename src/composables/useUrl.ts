import { onBeforeUnmount, onMounted } from 'vue'

type LoadSearch = (query: string) => Promise<void>

export const useUrl = (loadSearch: LoadSearch, openDetails: (id: string) => void) => {
    let changeId = 0
    let closingAlbum = false

    const getSearchHref = (search: string) => {
        return search ? `?${new URLSearchParams({ search })}` : window.location.pathname
    }

    const invalidateUrlChange = () => {
        changeId += 1
    }

    const loadFromUrl = async () => {
        const currentId = ++changeId
        const params = new URLSearchParams(window.location.search)
        const albumId = params.get('album')

        await loadSearch(params.get('search')?.trim() ?? '')

        if (currentId === changeId && albumId) openDetails(albumId)
    }

    const navigateToSearch = (search: string) => {
        window.history.pushState({}, '', getSearchHref(search))
        return loadFromUrl()
    }

    const setAlbum = (id: string) => {
        invalidateUrlChange()

        const url = new URL(window.location.href)
        url.searchParams.set('album', id)
        window.history.pushState({ albumDetails: true }, '', url)
    }

    const clearAlbum = () => {
        invalidateUrlChange()

        if (window.history.state?.albumDetails) {
            closingAlbum = true
            window.history.back()
            return
        }

        const url = new URL(window.location.href)
        url.searchParams.delete('album')
        window.history.replaceState({}, '', url)
    }

    const handlePopstate = () => {
        if (closingAlbum) {
            closingAlbum = false
            return
        }

        void loadFromUrl()
    }

    onMounted(() => {
        window.addEventListener('popstate', handlePopstate)
        void loadFromUrl()
    })

    onBeforeUnmount(() => {
        invalidateUrlChange()
        window.removeEventListener('popstate', handlePopstate)
    })

    return { clearAlbum, getSearchHref, invalidateUrlChange, navigateToSearch, setAlbum }
}