import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

function readSavedValue(key, defaultValue) {
    try {
        const value = localStorage.getItem(key)

        if (value === null) {
            return defaultValue
        }

        return JSON.parse(value)
    } catch {
        return defaultValue
    }
}

export const useRadioStore = defineStore('radio', () => {
    const currentStation = ref(readSavedValue('efir-last-station', null))

    const volume = ref(readSavedValue('efir-volume', 1))

    const isPlaying = ref(false)

    const favorites = ref(readSavedValue('efir-favorites', []))

    const history = ref(readSavedValue('efir-history', []))

    let shouldSaveHistory = false

    const status = ref(currentStation.value ? 'Готово к воспроизведению' : 'Выбери станцию')

    const audio = new Audio();

    audio.preload = 'none'
    audio.volume = volume.value

    function isFavorite(id) {
        return favorites.value.some(station => station.id === id)
    }

    function toggleFavorite(station) {
        if (isFavorite(station.id)) {
            favorites.value = favorites.value.filter(item => item.id !== station.id)
        } else {
            favorites.value.push(station)
        }
    }

    function addToHistory(station) {
        history.value = history.value.filter(
            item => item.id !== station.id
        )

        history.value.unshift({
            ...station,
            playedAt: Date.now()
        })

        if (history.value.length > 30) {
            history.value.pop()
        }
    }

    function removeFromHistory(id) {
        history.value = history.value.filter(
            station => station.id !== id
        )
    }

    function clearHistory() {
        history.value = []
    }

    function playStation(station) {
        if (currentStation.value?.id !== station.id || !audio.src) {
            isPlaying.value = false
            currentStation.value = station
            audio.src = station.streamUrl
        }

        startRadio()
    }

    async function startRadio() {
        if (!currentStation.value) {
            return
        }

        if (!audio.src || audio.error) {
            audio.src = currentStation.value.streamUrl
        }

        shouldSaveHistory = true 

        status.value = 'Подключаемся...'

        try {
            await audio.play()
        } catch (error) {
            if (error.name !== 'AbortError') {
                shouldSaveHistory = false
                isPlaying.value = false
                status.value = 'Не удалось запустить эфир'
            }
        }
    }

    function toggleRadio() {
        if (audio.paused) {
            startRadio()
        } else {
            audio.pause()
        }
    }

    audio.addEventListener('playing', () => {
        isPlaying.value = true
        status.value = 'В эфире'

        if (shouldSaveHistory && currentStation.value) {
            addToHistory(currentStation.value)
            shouldSaveHistory = false
        }
    })

    audio.addEventListener('pause', () => {
        if (audio.paused && !audio.error) {
            isPlaying.value = false
            status.value = 'На паузе'
        }    
    })

    audio.addEventListener('waiting', () => {
        if (!audio.paused) {
            status.value = 'Подключаемся...'
        }
    })

    audio.addEventListener('error', () => {
        shouldSaveHistory = false
        isPlaying.value = false
        status.value = 'Эфир недоступен'
    })

    audio.addEventListener('ended', () => {
        isPlaying.value = false
        status.value = 'Эфир завершен'
    })

    watch(volume, (newVolume) => {
        audio.volume = newVolume
        localStorage.setItem('efir-volume', JSON.stringify(newVolume))
    })

    watch(currentStation, (station) => {
        localStorage.setItem('efir-last-station', JSON.stringify(station))
    })

    watch(favorites, (stations) => {
        localStorage.setItem('efir-favorites', JSON.stringify(stations))
    }, {deep: true })

    watch(history, (stations) => {
        localStorage.setItem('efir-history', JSON.stringify(stations))
    }, { deep: true })

    return {
        currentStation,
        volume,
        isPlaying,
        status,
        favorites,
        history,
        playStation,
        toggleRadio,
        isFavorite,
        toggleFavorite,
        removeFromHistory,
        clearHistory
    }
})