<script setup>
import { useRadioStore  } from '../stores/radio'
import { ref, onMounted } from 'vue'
import { getPopularStations } from '../api/radio'
import { useStations } from '../composables/useStations'
import StationList from '../components/StationList.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchName = ref('')
const radio = useRadioStore()

function goToSearch() {
    if (!searchName.value) {
        return
    }

    router.push({
        name: 'search',
        query: {
            q: searchName.value
        }
    })
}

const { stations, isLoading, error, loadStations } = useStations()

function loadPopular() {
    loadStations(getPopularStations)
}

function playRandomStation() {
    const availableStations = stations.value.filter(
        station => station.id !== radio.currentStation?.id
    )

    if (availableStations.length === 0) {
        return
    }

    const randomIndex = Math.floor(
        Math.random() * availableStations.length
    )

    radio.playStation(availableStations[randomIndex])


}

onMounted(loadPopular)
</script>

<template>
    <section>
    <h2>Поиск радиостанций</h2>

    <form class="search-row" @submit.prevent="goToSearch">
        <input
            v-model.trim="searchName"
            type="search"
            placeholder="Название радиостанции"
            aria-label="Название радиостанции"
            required
        >

        <button type="submit">
            Найти
        </button>
    </form>
    </section>
    
    <section>
        <div class = "section-header">
            <h2>Популярные станции</h2>
            
            <button
                type = "button"
                class = "random-button"
                :disabled = "isLoading || stations.length < 2"
                @click = "playRandomStation"
            >
                Случайная станция
            </button>    
        </div>
        
        <p v-if = "isLoading" role = "status">
            Загружаем станции...
        </p>

        <div v-else-if = "error" class = "error-message">
            <p role = "alert"> {{ error }} </p>

            <button @click = "loadPopular">
                Попробовать снова
            </button>    
        </div>    

        <StationList v-else :stations = "stations" />
    </section>

    <section>
        <h2>Поездка по городу</h2>

        <iframe
            id = "city-video"
            src = "https://www.youtube.com/embed/gD65BuKvxv8?loop=1&amp;playlist=gD65BuKvxv8"
            title = "Ночная поездка по Токио"
            referrerpolicy = "strict-origin-when-cross-origin"
            loading = "lazy"
            allowfullscreen
        ></iframe>
    </section>
</template>