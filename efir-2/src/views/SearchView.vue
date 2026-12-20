<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { searchStations } from '../api/radio'
import { useStations } from '../composables/useStations'

import SearchForm from '../components/SearchForm.vue'
import StationList from '../components/StationList.vue'

const route = useRoute()
const router = useRouter()

const { stations, isLoading, error, loadStations } = useStations()

const visibleCount = ref(10)

const filters = computed(() => ({
    name: String(route.query.q || ''),
    country: String(route.query.country || ''),
    genre: String(route.query.genre || ''),
    sort: route.query.sort === 'name' ? 'name' : 'clickcount'
}))

const visibleStations = computed(() => {
    return stations.value.slice(0, visibleCount.value)
})

function handleSearch(form) {
    const query = {}

    if (form.name) {
        query.q = form.name
    }

    if (form.country) {
        query.country = form.country
    }

    if (form.genre) {
        query.genre = form.genre
    }

    if (form.sort !== 'clickcount') {
        query.sort = form.sort
    }

    const location = {
        name: 'search',
        query
    }

    if (router.resolve(location).fullPath === route.fullPath) {
        loadResults()
    } else {
        router.push(location)
    }
}

function loadResults() {
    visibleCount.value = 10

    loadStations(() => searchStations(filters.value))
}

function showMore() {
    visibleCount.value += 10
}

watch(filters, loadResults, { immediate: true })
</script>

<template>
    <section>
        <h2>Поиск станций</h2>
        
        <SearchForm
            :filters = "filters"
            @search = "handleSearch"
        />    
    </section>

    <section>
        <div class = "section-header">
            <h2>Результаты поиска</h2>

            <span
                v-if = "stations.length"
                class = "station-count"
            >
                Показано: {{ visibleStations.length }}
            </span>        
        </div>

        <p v-if = "isLoading" role = "status">
            Ищем радиостанции...
        </p>
        
        <div v-else-if = "error" class = "error-message">
            <p role = "alert">{{ error }}</p>

            <button @click = "loadResults">
                Попробовать снова
            </button>
        </div>
        
        <template v-else>
            <StationList :stations = "visibleStations">
                <p>Ничего не найдено.</p>

                <p>
                    Попробуй изменить название станции или параметры поиска.
                </p>
            </StationList>        

            <button
                v-if = "visibleCount < stations.length"
                class = "show-more"
                @click = "showMore"
            >
                Показать еще
            </button>        
        </template>
    </section>    
</template>