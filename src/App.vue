<script setup>
import { state, fase } from './store'
</script>
<template>
  <div :class="['fase-' + fase(), { reduit: state.reduce }]">
    <a class="skip" href="#main">Salta al contingut</a>
    <header class="nav-g">
      <router-link to="/" class="titol" style="font-size:1.8rem;color:var(--fosc)!important">La Rebel·lió</router-link>
      <nav aria-label="Principal" class="d-flex gap-3 align-items-center flex-wrap">
        <router-link to="/galeria">Galeria</router-link>
        <router-link to="/sala-2/figura">Obres</router-link>
        <router-link to="/final">Final</router-link>
        <button class="btn-lin" :aria-pressed="state.reduce" @click="state.reduce = !state.reduce">
          {{ state.reduce ? 'Activar moviment' : 'Reduir moviment' }}
        </button>
      </nav>
    </header>
    <main id="main"><router-view /></main>
    <footer class="text-center small py-4" style="color:var(--taupe)">Il·lustracions pròpies en SVG · Helena Farré i Jana Caball · UdL DDTeC</footer>
  </div>
</template>
