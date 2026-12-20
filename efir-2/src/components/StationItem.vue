<script setup>
import { computed } from 'vue'

const props = defineProps({
    station: {
        type: Object,
        required: true
    },
    active: {
        type: Boolean,
        default: false
    },
    favorite: {
        type: Boolean,
        default: false
    },
    showHistory: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['play', 'favorite', 'remove'])

const stationInfo = computed(() => {
    const info = []

    if (props.station.country) {
        info.push(props.station.country)
    }

    if (props.station.genre) {
        info.push(props.station.genre)
    }

    if (props.station.bitrate) {
        info.push(`${props.station.bitrate} kbps`)
    }

    return info.join(' · ')
})

function formatDate(timestamp) {
    const date = new Date(timestamp)
    const today = new Date()
    const yesterday = new Date()

    yesterday.setDate(today.getDate()-1)

    const time = date.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    })

    if (date.toDateString() === today.toDateString()) {
        return `Сегодня, ${time}`
    } 

    if (date.toDateString() === yesterday.toDateString()) {
        return `Вчера, ${time}`
    }
    
    return `${date.toLocaleDateString('ru-RU')}, ${time}`
}
</script>

<template>
    <li class = "station-item" :class = "{ active: active, 'history-item': showHistory }">
        <div class = "station-description">
            <h3>{{ station.name }}</h3>

            <p v-if = "stationInfo">
                {{ stationInfo}}
            </p>

            <p
                v-if = "showHistory && station.playedAt"
                class = "station-date"
            >
                {{ formatDate(station.playedAt) }}  
            </p>      
        </div>

        <button type = "button" class = "listen-button" @click = "emit('play', station)">
            {{ active ? 'Пауза' : 'Слушать' }}
        </button>

        <button
            type="button"
            class="favorite-button"
            :class="{ saved: favorite }"
            :aria-pressed = "favorite"
            :aria-label= "favorite ? 'Удалить из избранного' : 'Добавить в избранное'"
            @click = "emit('favorite', station)"
        >
            {{ favorite ? '★' : '☆' }}
        </button>

        <button 
            v-if = "showHistory"
            type = "button"
            class = "remove-button"
            aria-label = "Удалить из истории"
            title = "Удалить из истории"
            @click="emit('remove', station.id)"
        >
            ×
        </button>    
    </li>    
</template>