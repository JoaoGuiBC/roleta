<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'

import { useOptionsStore } from '@/stores/option-store'
import { type Color, getWinnerTint } from '@/utils/colors'
import { getPercentage } from '@/utils/get-percetage'
import { randomNumber } from '@/utils/random-number'

const store = useOptionsStore()
const { options, totalWeight, spinning } = storeToRefs(store)
const { changeSpinningState } = store

const winner = defineModel<string>('winner', { required: true })
const winnerTint = defineModel<Color | undefined>('winnerTint', { required: true })

const currentPosition = ref(0)
const winnerIndex = ref<number>()

const rotation = computed(() => `${currentPosition.value}deg`)

const accum = computed(() => {
    let total = 0

    return options.value.map((option) => {
        const start = total
        total += getPercentage(totalWeight.value, option.weight)
        return start
    })
})

async function rotate() {
    changeSpinningState()
    winner.value = ''

    let finalPosition = currentPosition.value

    for (let i = 0; i < 50; i++) {
        finalPosition += randomNumber({ min: 0, max: 360 })
    }

    currentPosition.value = finalPosition

    const winningPosition = 360 - 360 * ((finalPosition % 360) / 360)
    const winningPercentage = (winningPosition / 360) * 100

    winnerIndex.value = accum.value.findIndex((option, index) => {
        const nextOption = accum.value[index + 1] ?? 101

        return winningPercentage >= option && winningPercentage < nextOption
    })

    const winnerOption = options.value[winnerIndex.value]!

    winnerTint.value = getWinnerTint({ colorName: winnerOption.color.name })
}

function onWheelTransitionEnd(event: TransitionEvent) {
    if (event.propertyName === 'rotate') {
        changeSpinningState()

        winner.value = options.value[winnerIndex.value ?? 100]?.name ?? ''
    }
}
</script>

<template>
    <figure class="relative">
        <button
            @click="rotate"
            :disabled="spinning || options.length < 2"
            aria-label="Girar roleta"
            class="absolute top-1/2 left-1/2 z-50 flex size-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-primary font-semibold text-primary-content disabled:cursor-not-allowed disabled:bg-base-200 disabled:text-base-200"
        >
            Girar
        </button>

        <figcaption class="sr-only">Roda com opções</figcaption>

        <svg
            class="pointer-events-none absolute top-0 left-1/2 z-30 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-base-content"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path
                d="M 3 0 H 21 Q 24 0 22.65 2.7 L 13.35 21.3 Q 12 24 10.65 21.3 L 1.35 2.7 Q 0 0 3 0 Z"
                fill="currentColor"
            />
        </svg>

        <ul
            @transitionend.self="onWheelTransitionEnd"
            class="pie-chart relative size-72 transition-transform duration-5000 ease-out lg:size-112"
            :style="{ rotate: rotation }"
        >
            <div class="absolute size-72 rounded-full bg-base-300 lg:size-112" aria-hidden />

            <li
                v-for="(option, index) in options"
                :key="option.id"
                :data-percentage="getPercentage(totalWeight, option.weight)"
                :data-color="option.color.tint"
                :data-text="option.color.text"
                :data-accum="accum[index]"
            >
                <strong>{{ option.name }}</strong>

                <span class="slice-edge slice-edge--start" aria-hidden="true" />
                <span class="slice-edge slice-edge--end" aria-hidden="true" />
            </li>
        </ul>
    </figure>
</template>

<style lang="css" scoped>
.pie-chart {
    display: grid;
    place-items: center;
}

.pie-chart li::after,
strong {
    --label-start: 2.5rem;
    --pos-x: calc(cos(var(--theta)) * var(--label-start));
    --pos-y: calc(sin(var(--theta)) * var(--label-start));

    transform: translateX(var(--pos-x)) translateY(var(--pos-y)) rotate(var(--theta))
        translateX(50%);
}

.pie-chart li {
    --radius: 9rem;

    width: calc(var(--radius) * 2);
    aspect-ratio: 1;
    border-radius: 50%;

    --weighing: calc(attr(data-percentage type(<number>)) / 100);
    --percentage: calc(attr(data-percentage type(<number>)) * 1%);
    --bg-color: attr(data-color type(<color>));
    --text-color: attr(data-text type(<color>));
    --accum: attr(data-accum type(<number>));

    --offset: calc(360deg * var(--accum) / 100);
    --theta: calc((360deg * var(--weighing)) / 2 + var(--offset) - 90deg);
    --gap: 4rem;
    --pos-x: calc(cos(var(--theta)) * var(--radius));
    --pos-y: calc(sin(var(--theta)) * var(--radius));
    --start-angle: var(--offset);
    --end-angle: calc(var(--offset) + 360deg * var(--weighing));

    background: conic-gradient(
        from var(--offset),
        var(--bg-color) 0% var(--percentage),
        transparent var(--percentage) 100%
    );

    color: var(--text-color);

    grid-row: 1;
    grid-column: 1;

    display: grid;
    place-items: center;

    overflow: hidden;
    position: relative;
}

.slice-edge {
    position: absolute;
    z-index: 1;
    left: calc(50% - 2px);
    bottom: 50%;
    width: 4px;
    height: 50%;
    background: var(--color-base-200);
    transform-origin: bottom center;
    pointer-events: none;
}

.slice-edge--start {
    transform: rotate(var(--start-angle));
}

@media (min-width: 64rem) {
    .pie-chart li {
        --radius: 14rem;
    }
}

.slice-edge--end {
    transform: rotate(var(--end-angle));
}
</style>
