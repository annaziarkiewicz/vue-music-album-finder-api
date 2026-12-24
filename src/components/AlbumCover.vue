<template>
    <div
        class="az-cover"
        :class="`az-cover--${variant}`"
        :style="{
            '--cover-size': `${size}px`,
            '--vinyl-c1': vinylColors?.[0] || '#444444',
            '--vinyl-c2': vinylColors?.[1] || '#222222'
        }"
    >
        <ResultImageLoader
            class="az-cover__image"
            :crossorigin="variant === 'vinyl' ? 'anonymous' : undefined"
            :loader-size="variant === 'vinyl' ? 24 : 36"
            :src="cover"
            @loaded="onImageLoad"
        >
            <template #fallback>
                <div class="az-cover__image az-cover__image--empty" :class="`az-cover__image--${coverColor}`">
                    No cover
                </div>
            </template>
        </ResultImageLoader>
    </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { ResultImageLoader } from 'vue-design-system'

import { useVinylColors } from '@/composables/useVinylColors'

import type { CoverColor, CoverVariant } from '@/types/musicAlbumFinder'

const props = withDefaults(defineProps<{
    cover: string | null
    coverColor: CoverColor
    size?: number
    variant?: CoverVariant
}>(), {
    size: 180,
    variant: 'cover'
})

const { getVinylColors } = useVinylColors()

const vinylColors = ref<[string, string]>()

const onImageLoad = (image: HTMLImageElement) => {
    if (props.variant === 'vinyl') vinylColors.value = getVinylColors(image)
}

watch(() => props.cover, () => {
    vinylColors.value = undefined
})
</script>

<style lang="scss" scoped>
.az-cover {
    position: relative;
    z-index: 0;
    width: var(--cover-size);
    height: var(--cover-size);

    &--cover {
        @media (max-width: 767px) {
            margin-inline: auto;
        }

        @media (max-width: 480px) {
            width: min(var(--cover-size), 100%);
            height: auto;
            aspect-ratio: 1;
        }
    }

    &--vinyl {
        width: min(var(--cover-size), calc(100% - 55px));
        height: auto;
        margin: 0 auto;
        aspect-ratio: 1;

        &:after {
            content: '';
            position: absolute;
            top: 50%;
            right: -55px;
            z-index: 1;
            width: 140px;
            height: 140px;
            background:
                repeating-radial-gradient(
                    circle,
                    rgba(0,0,0, .18) 0,
                    rgba(0,0,0, .18) 1px,
                    rgba(255,255,255, .04) 2px,
                    rgba(0,0,0, .18) 3px
                ),
                radial-gradient(
                    circle,
                    #DDDDDD 0%,
                    #DDDDDD 6%,
                    var(--vinyl-c1) 7%,
                    var(--vinyl-c2) 60%,
                    #222222 61%,
                    #101010 100%
                );
            border-radius: 50%;
            transform: translateY(-50%);
        }

        .az-cover__image {
            @include themes(
                box-shadow,
                $art: (0 24px 24px -24px $color-grey-200, 28px 0 24px -28px #101010),
                $dark: (0 24px 24px -24px #3B3B36, 28px 0 24px -28px #101010)
            );
        }
    }

    &__image {
        position: absolute;
        top: 0;
        left: 0;
        z-index: 3;
        width: 100%;
        height: 100%;
        object-fit: cover;

        &--empty {
            display: flex;
            justify-content: center;
            align-items: center;
        }

        :not(&--empty) {
            @include themes(box-shadow, $art: 0 24px 24px -24px $color-grey-200, $dark: 0 24px 24px -24px #3B3B36);
        }

        &[aria-busy="true"] {
            @include themes(background, $art: $color-milk-300, $dark: $color-grey-300);
        }

        &--empty {
            @include themes(box-shadow, $art: 0 24px 24px -24px $color-grey-200, $dark: 0 24px 24px -24px #3B3B36);
            font-size: 12px;
            line-height: 1em;
            text-transform: uppercase;
        }

        &--mint {
            @include themes(background, $art: $color-mint-200, $dark: $extra-mint-300);
            color: $color-mint-400;
        }

        &--rose {
            @include themes(background, $art: $color-rose-100, $dark: $extra-rose-300);
            color: $color-rose-300;
        }

        &--navy {
            @include themes(background, $art: $color-navy-100, $dark: $extra-navy-300);
            @include themes(color, $art: $color-navy-300, $dark: #6699CC);
        }
    }
}
</style>