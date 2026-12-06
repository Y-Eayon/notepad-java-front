<template>
  <el-container class="app-container">
    <!-- 顶栏 -->
    <el-header class="topbar">
      <div>
      </div>
      <div class="user-info">
        <span>欢迎，{{ nickname }}</span>
        <el-button type="danger" @click="logout()">退出登录</el-button>
      </div>
    </el-header>
    <el-container>

      <!-- 侧边菜单 -->
      <el-aside class="sidebar" >
        <el-menu class="sidebar-menu" text-color="#fff" router :default-active="$route.path"> 
          <el-menu-item index="/index">首页</el-menu-item>
          <el-menu-item index="/index/note">笔记列表</el-menu-item>
        </el-menu>
      </el-aside>
      <!-- 内容区 -->
      <el-main>
        <router-view></router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useUserStore } from '../stores/user';
import router from '../router';
import { http } from '@/utils/request';
import { ElMessage } from 'element-plus';

const userStore = useUserStore()

const nickname = userStore.nickname

async function logout() {
  await http<void>({ url: '/user/logout', method: 'post' })
  userStore.clearNickname()
  ElMessage.success("退出登录成功")
  router.replace('/login')
}

</script>
<style scoped>
.topbar {
  /* flex弹性容器 */
display: flex;
/* 垂直居中 */
align-items: center;
/* 控制元素两边分开排列 */
justify-content: space-between;
background-color: rgb(150, 165, 165);
}
.user-info {
  display: flex;
  align-items: center;
  gap:16px
}
.app-container{
  min-width: 1200px;
  height: 100vh;
}
.sidebar {
  background-color: rgb(71, 71, 71);
  width: 200px;
}

.sidebar-menu {
  height: 100%;
  background-color: transparent;   /* 把底色透出来 */
  border-right: none;              /* 去掉那条竖线 */
}


</style>
