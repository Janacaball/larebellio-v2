import { reactive, watch } from 'vue'
import obres from './data/obres.json'
const K = 'rebellio-v1'
let saved = null
try { saved = JSON.parse(sessionStorage.getItem(K)) } catch (e) {}
export const state = reactive(saved || {
  estats: {}, clics: 0,
  reduce: window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
watch(state, () => { try { sessionStorage.setItem(K, JSON.stringify(state)) } catch (e) {} }, { deep: true })
export { obres }
export const estat = id => state.estats[id] || 0
export const alliberats = () => obres.filter(o => estat(o.id) >= 3).length
export const fase = () => Math.min(4, Math.floor(obres.reduce((s, o) => s + estat(o.id), 0) / 3))
export function avanca(id) { if (estat(id) < 3) state.estats[id] = estat(id) + 1; state.clics++ }
export function reinicia() { state.estats = {}; state.clics = 0 }
