import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './views/Home.vue'
import Galeria from './views/Galeria.vue'
import Obra from './views/Obra.vue'
import Final from './views/Final.vue'
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/galeria', component: Galeria },
    { path: '/sala-2/:id', component: Obra, props: true },
    { path: '/final', component: Final },
    { path: '/:p(.*)*', redirect: '/' }
  ],
  scrollBehavior: () => ({ top: 0 })
})
