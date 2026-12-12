<script setup lang="ts">
import './styles.css'

import { themeChange } from 'theme-change'
import { onMounted } from 'vue'

import AppHeader from '@/components/app-header.vue'
import SectionMenu from '@/components/section-menu.vue'
import SectionWheel from '@/components/section-wheel.vue'

onMounted(() => themeChange(false))
</script>

<template>
    <div class="relative flex min-h-dvh flex-col overflow-hidden bg-base-200 lg:flex-row">
        <AppHeader />

        <SectionWheel />

        <SectionMenu />
    </div>
</template>
