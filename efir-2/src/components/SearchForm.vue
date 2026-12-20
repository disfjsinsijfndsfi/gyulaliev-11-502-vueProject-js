<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
    filters: {
        type: Object,
        required: true
    }
})

const emit = defineEmits(['search'])

const form = reactive({
    name: '',
    country: '',
    genre: '',
    sort: 'clickcount'
})

const countries = [
    { code: 'RU', name: 'Россия' },
    { code: 'BY', name: 'Беларусь' },
    { code: 'KZ', name: 'Казахстан' },
    { code: 'DE', name: 'Германия' },
    { code: 'FR', name: 'Франция' },
    { code: 'US', name: 'США' },
    { code: 'GB', name: 'Великобритания' },
    { code: 'IT', name: 'Италия' },
    { code: 'ES', name: 'Испания' },
    { code: 'JP', name: 'Япония' },
    { code: 'CA', name: 'Канада' },
    { code: 'NL', name: 'Нидерланды' }
]

const genres = [
    'Pop',
    'Rock',
    'Jazz',
    'Rap',
    'Hip Hop',
    'Electronic',
    'Classical',
    'Metal',
    'Blues',
    'House',
    'Ambient',
    'Dance',
    'Reggae'
]

watch(() => props.filters, (newFilters) => {
    Object.assign(form, newFilters)
}, { immediate: true })

function submitSearch() {
    emit('search', { ...form })
}

function resetFilters() {
    form.name = ''
    form.country = ''
    form.genre = ''
    form.sort = 'clickcount'

    submitSearch()
}
</script>

<template>
    <form class = "search-form" @submit.prevent="submitSearch">
        <div class = "search-row">
            <input
                v-model.trim = "form.name"
                type = "search"
                placeholder = "Название радиостанции"
                aria-label = "Название радиостанции"
            >
            
            <button type = "submit">
                Найти
            </button>    
        </div>    

        <div class = "search-filters">
            <label>
                Страна 

                <select v-model = "form.country">
                    <option value = "">Все страны</option>

                    <option
                        v-for = "country in countries"
                        :key = "country.code"
                        :value = "country.code"
                    >
                        {{ country.name }}    
                    </option>    
                </select>
            </label>
            
            <label>
                Жанр

                <select v-model = "form.genre">
                    <option value = "">Все жанры</option>

                    <option 
                        v-for = "genre in genres"
                        :key = "genre"
                        :value = "genre.toLowerCase()"
                    >
                        {{ genre }}
                    </option>
                </select>
            </label>
            
            <label>
                Сортировка

                <select v-model="form.sort">
                    <option value = "clickcount">
                        По популярности
                    </option>
                    
                    <option value = "name">
                        По названию
                    </option>
                </select>
            </label>
        </div>
        
        <button type = "button" class = "reset-button" @click="resetFilters">
            Сбросить фильтры
        </button>
    </form>    
</template>