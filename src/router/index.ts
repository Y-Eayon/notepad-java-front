import { createRouter, createWebHistory } from "vue-router";
import LoginView from "../views/LoginView.vue";
import Index from "../views/Index.vue";
import { useUserStore } from "../stores/user.js";
import Note from "../views/Note.vue";
import NoteDetail from "../views/NoteDetail.vue";
import Register from "../views/Register.vue";


//此处为路由分发，只和前端页面的路径相互配合有关和后端的接口无关
//createRouter方法：创建一个路由分发器
const router = createRouter({
  //设置普通的url模式
  history: createWebHistory(),
  //配置路由
  routes: [
    {
      //如果地址为/则重定向到/login路径
      path: '/', redirect: '/login'
    },
    {
      //设置路径为/login的名称，和其对应的页面资源
      path: '/login', name: 'login', component: LoginView
    },
    {
      path:'/register',name:'register',component:Register
    },
    {
      //主页
      path: '/index', name: 'index', component: Index,
      meta: { requiresAuth: true },
      children: [
        {
        path: 'note', name: 'notePage', component: Note,
        children:[
          {
            //:表示可变量
            path:':id',name:'noteDetail',component: NoteDetail,
          }
        ]
      }
    ],

    },
  ],
})

 router.beforeEach(async (to) => {
  const userStore = useUserStore()

  //如果路由目标链接属性设为不检测则
  if (!to.meta.requiresAuth) {
    return true
  }
  //if(a),判断a是不是空字符串，是为false，不是为true
  if (userStore.nickname) {
    return true
  }
  //走到这里就是nickname为空，则要去访问接口拿到nickname
  const res1 =await userStore.getAndSetNickname()
  if (res1) {
    //不为空则代表获取到了，所以继续访问
    return true
  } else {
    userStore.clearNickname()
    return { path: '/login' }
  }

})


export default router