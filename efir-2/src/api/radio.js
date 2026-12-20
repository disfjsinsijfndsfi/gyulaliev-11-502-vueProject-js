const servers = ['https://de1.api.radio-browser.info', 'https://de2.api.radio-browser.info']

async function requestStations(path) {
    for (const server of servers) {
        try {
            const response = await fetch(`${server}/json/stations/${path}`, { signal: AbortSignal.timeout(8000) })

            if (!response.ok) {
                continue
            }

            return await response.json()
        } catch {
            continue
        }
    }

    throw new Error('Не удалось подключиться к серверу')
}

function formatStations(data) {
    return data
        .filter(station => station.url_resolved?.startsWith('https://') || station.url?.startsWith('https://'))
        .map(station => ({
            id: station.stationuuid,
            name: station.name.trim(),
            country: station.country,
            genre: station.tags?.split(',')[0] || '',
            bitrate: station.bitrate,
            streamUrl: station.url_resolved?.startsWith('https://') ? station.url_resolved : station.url
        }))

}   

export async function getPopularStations() {
    const data = await requestStations('topclick/30?hidebroken=true')

    return formatStations(data).slice(0,10)
}

export async function searchStations(filters) {
    const params = new URLSearchParams()

    if (filters.name) {
        params.set('name', filters.name)
    }

    if (filters.country) {
        params.set('countrycode', filters.country)
    }

    if (filters.genre) {
        params.set('tag', filters.genre)
    }

    params.set('order', filters.sort)
    params.set('reverse', filters.sort === 'clickcount' ? 'true' : 'false')
    params.set('hidebroken', 'true')
    params.set('limit', '100')
    
    const data = await requestStations(`search?${params}`)

    return formatStations(data)
}