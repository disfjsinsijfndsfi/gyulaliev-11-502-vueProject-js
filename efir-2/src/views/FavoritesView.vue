<script setup>
import { computed } from 'vue'
import { useRadioStore } from '../stores/radio'
import StationList from '../components/StationList.vue'

const radio = useRadioStore()

const favoritesCount = computed(() => {
    return radio.favorites.length
}) 
</script>


<template>
    <section>
        <div class = "section-header">
            <h2>Избранное</h2>

            <span v-if = "favoritesCount" class = "station-count">
                Всего станций: {{ favoritesCount }}
            </span>
        </div>
        
        <StationList :stations = "radio.favorites">
            <p>Здесь пока нет радиостанций.</p>

            <p>
                Нажми на ☆ рядом с названием станции,
                чтобы сохранить её.  
            </p>

            <RouterLink to = "/search">
                Перейти к поиску →
            </RouterLink>
        </StationList>        
    </section>
</template>