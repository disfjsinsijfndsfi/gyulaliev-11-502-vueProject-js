<script setup>
import { useRadioStore } from '../stores/radio'

const radio = useRadioStore()
</script>

<template>
    <header>
        <div class = "header-container">
            <div>
                <h1>
                    <RouterLink to = "/" class = "logo">
                        Эфир
                    </RouterLink>      
                </h1>

                <p>Интернет-радио</p>
            </div>

            <nav>
                <RouterLink to = "/">Главная</RouterLink>
                <RouterLink to = "/search">Поиск</RouterLink>
                <RouterLink to = "/favorites">
                    Избранное

                    <span v-if = "radio.favorites.length" class = "favorites-count">
                        ({{ radio.favorites.length }})
                    </span>
                </RouterLink>
                <RouterLink to = "/history">История</RouterLink>
            </nav>
        </div>
    </header>
</template>