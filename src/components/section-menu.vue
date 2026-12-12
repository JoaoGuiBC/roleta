<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import OptionCard from '@/components/option-card.vue'
import { useOptionsStore } from '@/stores/option-store'
import { twoDigit } from '@/utils/two-digit'

const store = useOptionsStore()
const { options, spinning, totalWeight } = storeToRefs(store)
const { addOption, removeOption } = store

const itemsHeaderText = computed(
    () => `${twoDigit(options.value.length)} ITENS · PESO TOTAL ${totalWeight.value}`,
)
</script>

<template>
    <section
        class="flex max-h-[40dvh] flex-1 flex-col gap-4 overflow-auto bg-base-100 px-5 py-4 lg:max-h-dvh lg:px-12 lg:py-20"
    >
        <div class="flex w-full items-end justify-between">
            <strong class="text-2xl font-semibold">Itens</strong>
            <span class="mb-1 font-mono text-sm font-light">
                {{ itemsHeaderText }}
            </span>
        </div>

        <OptionCard
            v-for="(option, index) in options"
            :key="option.id"
            :index="index + 1"
            :color="option.color.tint"
            :total-weight="totalWeight"
            :spinning="spinning"
            :remove-option="() => removeOption(option.id)"
            v-model:option-name="option.name"
            v-model:option-weight="option.weight"
        />

        <button
            :disabled="spinning"
            @click="addOption"
            type="button"
            class="btn mt-2 btn-ghost font-medium"
        >
            <Plus />

            <span>Adicionar item</span>
        </button>
    </section>
</template>
