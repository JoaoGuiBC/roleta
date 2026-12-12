<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
</script>

<template>
    <div class="absolute right-0 left-0 z-50 m-8 flex items-center justify-between">
        <strong class="text-lg">Roleta</strong>

        <label
            for="theme-toggler"
            class="flex cursor-pointer items-center justify-center gap-1 rounded-box bg-base-200 p-1.5 lg:bg-base-100"
        >
            <Sun :size="24" class="text-base-content" :stroke-width="2" />

            <input
                id="theme-toggler"
                type="checkbox"
                value="black"
                class="toggle"
                data-set-theme
                aria-label="Ativar tema escuro"
            />

            <Moon :size="24" class="text-base-content" :stroke-width="2" />
        </label>
    </div>
</template>
