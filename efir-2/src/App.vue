<script setup>
import AppHeader from './components/AppHeader.vue'
import RadioPlayer from './components/RadioPlayer.vue'
</script>

<template>
    <AppHeader />
    
    <main>
        <RouterView />
    </main>

    <RadioPlayer />
</template>