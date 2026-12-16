<script setup>
import Figura from './Figura.vue'
defineProps({ obra: Object, e: Number, cartella: String })
defineEmits(['clic'])
</script>
<template>
  <figure class="m-0">
    <button :class="['marc', 'e' + e]" :aria-label="obra.alt + '. Estat ' + e + ' de 3. ' + (e < 3 ? 'Activa per fer avançar la rebel·lió.' : 'El marc és buit: el personatge ha escapat.')" @click="$emit('clic')">
      <Figura v-if="e < 3" :id="obra.id" :e="e" />
      <span v-else class="buit">Marc buit</span>
    </button>
    <figcaption class="cartella">{{ cartella }}</figcaption>
  </figure>
</template>
