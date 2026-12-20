<script setup>
import { useRadioStore } from '../stores/radio'

const radio = useRadioStore()
</script>

<template>
    <div class = "radio-player">
        <div class = "player-container">
            <button
                type = "button"
                class = "player-toggle"
                :disabled = "!radio.currentStation"
                :aria-label = "radio.isPlaying ? 'Пауза' : 'Слушать'"
                @click = "radio.toggleRadio"
            >
                {{ radio.isPlaying ? 'Ⅱ' : '▶' }}    
            </button>

            <div class = 'player-info'>
                <p class = "current-station">
                    {{ radio.currentStation?.name || 'Станция не выбрана' }}
                </p>

                <p class = 'player-status' :class = "{live: radio.status === 'В эфире'}">
                    {{ radio.status }}
                </p>
            </div>        

            <label class = "player-volume">
                <span>
                    Громкость {{ Math.round(radio.volume * 100) }}%
                </span>

                <input
                    v-model.number = "radio.volume"
                    type = "range"
                    min = "0"
                    max = "1"
                    step = "0.01"
                >
            </label>
        </div>
    </div>            
</template>