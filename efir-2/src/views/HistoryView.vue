<script setup>
import { useRadioStore } from '../stores/radio'
import StationList from '../components/StationList.vue'

const radio = useRadioStore()

function handleClearHistory() {
    const confirmed = window.confirm('Очистить историю прослушивания?')

    if (confirmed) {
        radio.clearHistory()
    }
}
</script>

<template>
    <section>
        <div class = "section-header">
            <h2>История прослушивания</h2>

            <button
                v-if = "radio.history.length"
                type = "button"
                class = "clear-history"
                @click = "handleClearHistory"
            >
                Очистить историю 
            </button>
        </div>
        
        <StationList
            :stations = "radio.history"
            show-history
        >
            <p>История прослушивания пуста.</p>
            
            <p>Здесь появятся последние прослушанные радиостанции.</p>

            <RouterLink to = "/">
                Перейти на главную →
            </RouterLink>
        </StationList>
    </section>            
</template>