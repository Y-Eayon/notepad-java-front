<template>
  <div>
    欢迎，{{ nickname }}
    <button @click="logout">退出登录</button>
    <aside>
      <router-link to="/index/note">笔记列表</router-link>

    </aside>

    <main>
      <router-view></router-view>
    </main>


  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '../stores/user';
import router from '../router';
import { http } from '@/utils/request';

const userStore = useUserStore()

const nickname = userStore.nickname

async function logout() {
  await http<void>({url:'/user/logout',method:'post'})
  userStore.clearNickname
  router.replace('/login')
}

</script>