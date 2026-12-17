import { createRouter, createWebHistory } from 'vue-router'
import SuyuanChaxun from '../pages/SuyuanChaxun.vue'
import LiuzhuanLuru from '../pages/LiuzhuanLuru.vue'
import JiedianJiankong from '../pages/JiedianJiankong.vue'

const routes = [
  { path: '/', redirect: '/suyuan-chaxun' },
  {
    path: '/suyuan-chaxun',
    name: 'SuyuanChaxun',
    component: SuyuanChaxun,
    meta: { title: '溯源查询' }
  },
  {
    path: '/liuzhuan-luru',
    name: 'LiuzhuanLuru',
    component: LiuzhuanLuru,
    meta: { title: '流转录入' }
  },
  {
    path: '/jiedian-jiankong',
    name: 'JiedianJiankong',
    component: JiedianJiankong,
    meta: { title: '节点监控' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
