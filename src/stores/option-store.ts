import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { getRandomColor, type OptionColor } from '@/utils/colors'

interface Option {
    id: string
    name: string
    color: OptionColor
    weight: number
}

export const useOptionsStore = defineStore('options', () => {
    const options = ref<Option[]>([])
    const spinning = ref(false)

    const totalWeight = computed(() => options.value.reduce((sum, op) => sum + op.weight, 0))

    function changeSpinningState() {
        spinning.value = !spinning.value
    }

    function addOption() {
        const unacceptableColors = options.value
            .filter((_, index) => index === 0 || index === options.value.length - 1)
            .map((option) => option.color.name)

        const color = getRandomColor({ unacceptableColors })

        options.value = [
            ...options.value,
            {
                id: crypto.randomUUID(),
                name: `Opção ${options.value.length + 1}`,
                color: color,
                weight: 1,
            },
        ]
    }

    function removeOption(id: string) {
        const rest = options.value.filter((option) => option.id !== id)

        options.value = rest
    }

    return { options, spinning, totalWeight, changeSpinningState, addOption, removeOption }
})
