<script setup>
import StationItem from "./StationItem.vue"
import { useRadioStore } from '../stores/radio'

const radio = useRadioStore()

defineProps({
    stations: {
        type: Array,
        required: true
    },
    showHistory: {
        type: Boolean,
        default: false
    }
})

function handlePlay(station) {
    if (radio.currentStation?.id === station.id && radio.isPlaying) {
        radio.toggleRadio()
    } else {
        radio.playStation(station)
    }
}
</script>

<template>
    <ul class = "station-list" v-if="stations.length">
        <StationItem
            v-for = "station in stations"
            :key = "station.id"
            :station = "station"
            :active = "radio.currentStation?.id === station.id && radio.isPlaying"
            :favorite = "radio.isFavorite(station.id)"
            :show-history="showHistory"
            @play = "handlePlay"
            @favorite = "radio.toggleFavorite"
            @remove = "radio.removeFromHistory"
        />
    </ul>

    <div v-else class = "empty-list">
        <slot>Радиостанции не найдены.</slot>
    </div>
</template>