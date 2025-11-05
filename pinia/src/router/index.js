import { createRouter, createWebHistory } from 'vue-router'
import home from '../components/home.vue';
import login from "../components/login.vue";
import register from "../components/register.vue";
import shop from "../components/shop.vue";
import shopcart from "../components/shopcart.vue";
import shopdetail from "../components/shopdetail.vue";



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),//BASE_URL 根路径 ./
  //当前模块的环境变量对象，可以用来获取 .env 文件中定义的变量值。
  
  routes: [
    {
      path: '/',
      redirect:home
    },
    {
      path: '/home',
      name: 'home',
      component: home
    },
    {
      path: '/login',
      name: 'login',
      component: login
    },
    {
      path: '/register',
      name: 'register',
      component: register
    },
    {
      path: '/shop',
      name: 'shop',
      component: shop
    },
    {
      path: '/shopcart',
      name: 'shopcart',
      component: shopcart
    },
    {
      path: '/shopdetail/:id',
      name: 'shopdetail',
      component: shopdetail
    },
  ]
})

export default router