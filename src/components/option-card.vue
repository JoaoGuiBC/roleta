<script setup lang="ts">
import { Minus, Plus, X } from '@lucide/vue'
import { computed } from 'vue'

import { getPercentage } from '@/utils/get-percetage'
import { twoDigit } from '@/utils/two-digit'

enum WeightOperation {
    INCREASE,
    DECREASE,
}
const { index, color, totalWeight, spinning, removeOption } = defineProps<{
    index: number
    color: string
    totalWeight: number
    spinning: boolean
    removeOption: () => void
}>()

const name = defineModel('optionName', { type: String, required: true })
const weight = defineModel('optionWeight', { type: Number, required: true })

const percentage = computed(() => getPercentage(totalWeight, weight.value).toFixed(2))

function changeWeight(operation: WeightOperation) {
    if (operation === WeightOperation.INCREASE) weight.value++
    if (operation === WeightOperation.DECREASE && weight.value > 1) weight.value--
}
</script>

<template>
    <div class="flex">
        <span class="mt-1.5 font-mono text-sm font-light">{{ twoDigit(index) }}</span>

        <div class="ml-4 flex w-full flex-col gap-1">
            <div class="flex">
                <input
                    :readonly="spinning"
                    type="text"
                    class="input w-full input-ghost p-0 text-lg leading-0 font-medium text-base-content input-sm"
                    v-model="name"
                />

                <div class="flex items-center justify-center">
                    <button
                        :disabled="spinning"
                        @click="() => changeWeight(WeightOperation.DECREASE)"
                        type="button"
                        class="btn size-7 btn-ghost p-0 text-base-content transition-all btn-xs disabled:opacity-50"
                    >
                        <Minus :size="18" />
                    </button>

                    <input
                        readonly
                        class="input w-10 input-ghost p-0 text-center text-base font-medium input-xs"
                        v-model="weight"
                    />

                    <button
                        :disabled="spinning"
                        @click="() => changeWeight(WeightOperation.INCREASE)"
                        type="button"
                        class="btn size-7 btn-ghost p-0 text-base-content transition-all btn-xs disabled:opacity-50"
                    >
                        <Plus :size="18" />
                    </button>
                </div>

                <span class="mr-1 ml-3 w-11 content-center text-end text-sm text-base-content">
                    {{ percentage }}%
                </span>
            </div>

            <div
                class="progress w-full"
                role="progressbar"
                :aria-valuenow="Number(percentage)"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-label="`Peso de ${name}`"
                :style="{ color }"
            >
                <div class="progress-fill" :style="{ width: `${percentage}%` }" />
            </div>
        </div>

        <button
            :disabled="spinning"
            @click="removeOption"
            type="button"
            class="btn ml-3 size-10 btn-ghost p-0 text-base-content transition-all disabled:opacity-50"
        >
            <X />
        </button>
    </div>
</template>

<style scoped>
.progress-fill {
    height: 100%;
    background-color: currentColor;
}

@media (prefers-reduced-motion: no-preference) {
    .progress-fill {
        transition: width 300ms ease;
    }
}
</style>
