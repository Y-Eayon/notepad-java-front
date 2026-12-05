<template>
  <div>
    这里是登录页面
    <div>

      <label>账号：</label>
      <input v-model="username" type="text" placeholder="请输入账号" />

    </div>

    <div>
      <label>密码：</label>
      <input v-model="password" type="password" placeholder="请输入密码" />
    </div>

    <button @click="handleLogin">登录</button>
    <router-link to="/register"></router-link>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import request, { http } from '../utils/request';
import { useUserStore } from '../stores/user';
import router from '../router';

const userStore = useUserStore()
const username = ref('')
const password = ref('')

async function handleLogin() {

  const res2 = await http<string>({url:'/user/login',method:'post',data:{
    username: username.value,
    password: password.value
  }}
  )
  userStore.setNickname(res2),
    router.replace('/index')
}

</script>