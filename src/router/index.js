import { createRouter, createWebHistory } from 'vue-router'
import Form from '../views/formView.vue'
import Pengajuan from '../views/pengajuanView.vue'

export default createRouter({
    history: createWebHistory(),
    routes: [
      {path:'/', component:Form},
      {path:'/pengajuan', component:Pengajuan}
  ]
})

