<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'
import { state, obres, alliberats, reinicia } from '../store'
onMounted(() => { if (!state.reduce) gsap.from('.fin', { scale: .7, rotate: -4, opacity: 0, duration: 1, ease: 'back.out(2)' }) })
</script>
<template>
  <section class="container text-center py-5">
    <h1 class="titol fin">{{ alliberats() === obres.length ? 'Han fugit.' : 'El museu espera.' }}</h1>
    <p class="mx-auto" style="max-width:40ch">
      {{ alliberats() === obres.length ? 'Tots els personatges són lliures. El museu ja no és el que era.' : 'Personatges alliberats: ' + alliberats() + ' de ' + obres.length + '.' }}
    </p>
    <div class="d-flex gap-3 justify-content-center flex-wrap mt-4">
      <router-link to="/galeria" class="btn-art text-decoration-none">Tornar a la galeria</router-link>
      <router-link to="/" class="btn-lin text-decoration-none" @click="reinicia()">Restaurar l'ordre i reiniciar</router-link>
    </div>
  </section>
</template>
