<script setup>
import { onMounted, onBeforeUnmount, ref, nextTick } from 'vue'
import gsap from 'gsap'
import { useRouter } from 'vue-router'
import { state, obres, estat, avanca, alliberats, fase, reinicia } from '../store'
import Quadre from '../components/Quadre.vue'
import Figura from '../components/Figura.vue'
const router = useRouter()
const sala = ref(null)
const sortits = ref([]) // personatges que ja són FORA del marc: {id,x,y,w}
const ordre = ref(obres.map(o => o.id))
const pista = ref('Mira els quadres. Fes clic en un per veure què passa.')
const cartella = id => obres.find(o => o.id === ordre.value[obres.findIndex(x => x.id === id)]).cartella
let timer

// El personatge neix EXACTAMENT a la posició del marc, salta fora i cau al terra de la sala
function surt(o, i = 0, instant = false) {
  const s = sala.value.getBoundingClientRect()
  const q = document.querySelector('#q-' + o.id + ' .marc').getBoundingClientRect()
  const x0 = q.left - s.left + q.width * .1, y0 = q.top - s.top + q.height * .1, w0 = q.width * .8
  const W = Math.min(110, s.width * .22), terra = s.height - W * 1.2 - 24
  sortits.value.push({ id: o.id, w: w0 })
  nextTick(() => {
    const el = document.getElementById('s-' + o.id)
    const x1 = instant ? s.width * (.1 + i * .22) : x0 + (Math.random() - .5) * 120
    if (instant || state.reduce) return gsap.set(el, { x: x1, y: terra, width: W })
    gsap.set(el, { x: x0, y: y0, width: w0 })
    gsap.timeline({ onComplete: () => deambula(el, s.width, W) })
      .to(el, { y: y0 + 30, x: x0, scale: 1.1, duration: .25, ease: 'power2.out' })            // empeny
      .to(el, { y: terra, x: x1, width: W, scale: 1, rotation: 12, duration: 1.1, ease: 'bounce.out' }) // salta i cau
      .to(el, { rotation: 0, duration: .3 })
  })
}
function deambula(el, ample, W) {
  gsap.to(el, { x: () => gsap.utils.random(10, ample - W - 10), duration: () => gsap.utils.random(4, 8), repeat: -1, yoyo: true, repeatRefresh: true, ease: 'sine.inOut' })
  gsap.to(el, { rotation: 5, duration: .25, repeat: -1, yoyo: true, ease: 'sine.inOut' })
}
function clic(o) {
  avanca(o.id)
  pista.value = o.pistes[estat(o.id)]
  const el = document.getElementById('q-' + o.id)
  if (el && !state.reduce) gsap.fromTo(el, { x: -8 }, { x: 0, duration: .6, ease: 'elastic.out(2,.3)' })
  if (estat(o.id) === 3) surt(o, sortits.value.length)
  if (alliberats() === obres.length) setTimeout(() => router.push('/final'), 3200)
}
function esdeveniment() {
  const f = fase()
  const o = obres[Math.floor(Math.random() * obres.length)]
  if (Math.random() < .5) ordre.value = [...ordre.value].sort(() => Math.random() - .5)
  if (!state.reduce && estat(o.id) < 3) gsap.to('#q-' + o.id, { rotate: gsap.utils.random(-2, 2) * (1 + f), duration: .4 })
  pista.value = f < 2 ? 'Un element ha canviat de lloc…' : "Alguna cosa s'ha mogut darrere d'un marc."
}
function reiniciar() { gsap.killTweensOf('.sortit'); sortits.value = []; reinicia(); pista.value = "Visita reiniciada. Tothom torna al seu marc." }
onMounted(() => {
  timer = setInterval(esdeveniment, 7000)
  obres.filter(o => estat(o.id) >= 3).forEach((o, i) => surt(o, i, true)) // restaura els ja escapats
})
onBeforeUnmount(() => { clearInterval(timer); gsap.killTweensOf('.sortit') })
</script>
<template>
  <section class="sala" ref="sala">
    <div class="container">
      <h2 class="visually-hidden">Sala I</h2>
      <div class="row g-4 justify-content-center">
        <div v-for="o in obres" :key="o.id" class="col-6 col-md-3" :id="'q-' + o.id">
          <Quadre :obra="o" :e="estat(o.id)" :cartella="cartella(o.id)" @clic="clic(o)" />
          <router-link :to="'/sala-2/' + o.id" class="small">Veure fitxa</router-link>
        </div>
      </div>
      <div class="banc" aria-hidden="true"></div>
      <p class="pista" role="status" aria-live="polite"><strong>Pista:</strong> {{ pista }}</p>
      <div class="d-flex flex-wrap gap-3 align-items-center mt-3">
        <span>Personatges alliberats: <strong>{{ alliberats() }} / {{ obres.length }}</strong></span>
        <span>Interaccions: {{ state.clics }}</span>
        <button class="btn-lin ms-auto" @click="reiniciar">Restaurar l'ordre</button>
      </div>
    </div>
    <div v-if="sortits.length" class="petjades" aria-hidden="true"></div>
    <div v-for="s in sortits" :key="s.id" :id="'s-' + s.id" class="sortit"><Figura :id="s.id" :e="3" /></div>
  </section>
</template>
