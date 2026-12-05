<template>
  <div>
    这里是note表
    <div>
      <router-link v-for="note in noteList" :key="note.id"
        :to="{ name: 'noteDetail', params: { id: note.id } }">查看笔记</router-link>
      <router-view></router-view>
      <!-- v-for="note in noteList" -->
      <!--   :key="note.id" -->
      <!-- :to="{ name: '笔记详情', params: { id: note.id } }"  -->
    </div>
  </div>
</template>
<script setup lang="ts">
import type { Note } from '@/types/note';
import type { PageResult } from '@/types/pageResult';
import { onMounted, ref } from 'vue';
import { http } from '../utils/request';

const pageNum = ref(1)
const pageSize = 10
const pageRes = ref<PageResult<Note>>()
const noteList = ref<Note[]>([])


//页面挂载时即执行请求方法拿到数据
onMounted(async () => {
  await getNoteByPage()
  console.log(pageRes)
})


//分页请求方法
async function getNoteByPage() {
  const res = await http<PageResult<Note>>({
    url:'/note/page',method:'get',data:{
    params: {
      pageNum: pageNum.value,
      pageSize: pageSize
    }
  }
  }

  )
  // console.log(res)
  noteList.value = res.list
  console.log(noteList)
  pageRes.value = res

  return res;
}


</script>