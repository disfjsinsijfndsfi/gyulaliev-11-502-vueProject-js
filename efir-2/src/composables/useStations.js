import { ref } from 'vue'

export function useStations() {
    const stations = ref([])
    const isLoading = ref(false)
    const error = ref('')

    let requestId = 0

    async function loadStations(getStations) {
        const currentRequest = ++requestId

        isLoading.value = true
        error.value = ''
        stations.value = []

        try {
            const data = await getStations()

            if (currentRequest === requestId) {
                stations.value = data
            }
        } catch {
            if (currentRequest === requestId) {
                error.value = 'Не удалось загрузить радиостанции.'
            }
        } finally {
            if (currentRequest === requestId) {
                isLoading.value = false
            }
        }
    }

    return {
        stations,
        isLoading, 
        error,
        loadStations
    }
}