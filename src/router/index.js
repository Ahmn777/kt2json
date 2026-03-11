
import {createRouter,createWebHistory} from 'vue-router'

import Home from '../views/Home.vue'
import Users from '../views/Users.vue'
import Login from '../views/Login.vue'
import Profile from '../views/Profile.vue'

const routes=[
{path:'/',redirect:'/home'},
{path:'/home',component:Home},
{path:'/users',component:Users},
{path:'/login',component:Login},
{path:'/profile',component:Profile,meta:{auth:true}}
]

const router=createRouter({
history:createWebHistory(),
routes
})

router.beforeEach((to,from,next)=>{
if(to.meta.auth){
const token=localStorage.getItem('token')
if(!token){return next('/login')}
}
next()
})

export default router
