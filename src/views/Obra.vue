<script setup>
import { computed } from 'vue'
import { obres, estat, avanca } from '../store'
import Quadre from '../components/Quadre.vue'
import Figura from '../components/Figura.vue'
const props = defineProps({ id: String })
const o = computed(() => obres.find(x => x.id === props.id) || obres[0])
</script>
<template>
  <section class="container py-5">
    <div class="row g-5 align-items-center">
      <div class="col-md-5"><Quadre :obra="o" :e="estat(o.id)" :cartella="o.cartella" @clic="avanca(o.id)" /></div>
      <div class="col-md-7">
        <h1 class="titol" style="font-size:3.5rem">{{ o.titol }}</h1>
        <p>{{ o.tipus }}</p>
        <Figura v-if="estat(o.id) >= 3" :id="o.id" :e="3" style="width:110px;float:right" />
        <p role="status" aria-live="polite" style="max-width:40ch">{{ o.pistes[estat(o.id)] }}</p>
        <nav class="d-flex gap-2 flex-wrap" aria-label="Obres">
          <router-link v-for="x in obres" :key="x.id" :to="'/sala-2/' + x.id" class="btn-lin text-decoration-none">{{ x.titol }}</router-link>
        </nav>
        <router-link to="/galeria" class="d-inline-block mt-4">Tornar a la galeria</router-link>
      </div>
    </div>
  </section>
</template>
