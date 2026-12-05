<template>

  <div>
    这里是注册页面
    <div>

      <label>昵称</label>
      <input v-model="nickname" type="text" placeholder="请输入昵称">
      <label>账号</label>
      <input v-model="username" type="text" placeholder="请输入账号">
      <label>密码</label>
      <input v-model="password" type="password" placeholder="请输入密码">
      <label>确认密码</label>
      <input v-model="confirmPassword" type="password" placeholder="请确认密码">
      <el-date-picker v-model="birthday" type="date" placeholder="请选择出生日期" format="YYYY-MM-DD" value-format="YYYY-MM-DD"></el-date-picker>
      
    </div>



  </div>

</template>

<script setup lang="ts">
import { ref } from 'vue';


const nickname = ref('')
const sex = ref('')
const birthday = ref('')
const username = ref('')
const password = ref('')
const confirmPassword = ref('')


</script>