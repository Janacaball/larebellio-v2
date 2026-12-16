<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import { state } from '../store'
const t = ref(null)
onMounted(() => {
  if (state.reduce) return
  const l = t.value.querySelectorAll('span')
  gsap.from(l, { y: -60, opacity: 0, rotate: () => gsap.utils.random(-25, 25), stagger: .06, duration: .8, ease: 'bounce.out' })
  gsap.to(l[4], { rotate: 14, y: 6, color: '#D93683', delay: 2.5, repeat: -1, yoyo: true, duration: .15, repeatDelay: 3 })
})
</script>
<template>
  <section class="container text-center py-5" style="min-height:70vh">
    <h1 class="titol my-5" ref="t" aria-label="La Rebel·lió">
      <span v-for="(c, i) in 'LA REBEL·LIÓ'" :key="i" aria-hidden="true" style="display:inline-block;white-space:pre">{{ c }}</span>
    </h1>
    <p class="mx-auto" style="max-width:34ch">Una galeria d'art tranquil·la. Mira els quadres amb atenció. Alguna cosa no quadra.</p>
    <router-link to="/galeria" class="btn-art d-inline-block mt-4 text-decoration-none">Entrar al museu</router-link>
  </section>
</template>
