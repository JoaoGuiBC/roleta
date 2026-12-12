<script setup lang="ts">
import { ref } from 'vue'
import ConfettiExplosion from 'vue-confetti-explosion'

import type { Color } from '@/utils/colors'

import Wheel from './wheel-component.vue'

const winner = ref('')
const winnerTint = ref<Color>()
</script>

<template>
    <section
        class="relative flex max-h-[60dvh] flex-1 items-center justify-center gap-4 lg:max-h-full"
    >
        <Wheel v-model:winner="winner" v-model:winner-tint="winnerTint" />

        <div
            class="absolute bottom-1/12 grid grid-rows-[1.25rem_2rem] justify-items-center gap-1"
            role="status"
            aria-atomic="true"
        >
            <span class="font-mono text-sm font-medium tracking-widest">RESULTADO</span>
            <span
                class="min-h-8 text-3xl leading-none font-semibold text-transparent transition-colors data-[winner=true]:text-base-content"
                :data-winner="!!winner"
            >
                {{ winner }}
            </span>

            <ConfettiExplosion
                v-if="winner"
                :stageWidth="500"
                :stageHeight="700"
                :force="0.8"
                :duration="3000"
                :particleSize="16"
                :particleCount="224"
                :colors="winnerTint?.tints"
            />
        </div>
    </section>
</template>
