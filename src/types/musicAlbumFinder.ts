export type ArtistType = 'Group' | 'Person' | null
export type CoverColor = 'mint' | 'navy' | 'rose'

export interface MusicBrainzArtistAliasApi {
    name: string
}

export interface MusicBrainzArtistApi {
    aliases?: MusicBrainzArtistAliasApi[]
    id: string
    name: string
    score?: number
    type?: string
}

export interface MusicBrainzArtistSearchApi {
    artists?: MusicBrainzArtistApi[]
}

export interface MusicBrainzRecordingApi {
    id: string
    title: string
}

export interface MusicBrainzRecordingsApi {
    recordings: MusicBrainzRecordingApi[]
}

export interface MusicBrainzReleaseApi {
    id: string
}

export interface MusicBrainzReleaseGroupApi {
    id: string
    title: string
    'first-release-date'?: string
    'primary-type': string
}

export interface MusicBrainzReleaseGroupsApi {
    'release-groups': MusicBrainzReleaseGroupApi[]
}

export interface MusicBrainzReleasesApi {
    releases?: MusicBrainzReleaseApi[]
}

export interface Album {
    artist: string
    artistAvatar: string | null
    artistType: ArtistType
    coverColor: CoverColor
    description: string
    id: string
    image: string | null
    title: string
    type: string
    year: number | null
}

export interface Track {
    id: string
    position: number
    title: string
}

export type CoverVariant = 'cover' | 'vinyl'