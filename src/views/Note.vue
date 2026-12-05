<template>
  <div>
      <div class="toolbar">
        <el-button type="success" size="small" @click="dialogVisible = true">新增</el-button>
      </div>
    <el-row>
      <el-col>
        <!-- v-for="note in noteList" -->
        <!--   :key="note.id" -->
        <!-- :to="{ name: '笔记详情', params: { id: note.id } }"  -->
        <el-table :data="noteList">
          <el-table-column prop="id" label="id" width="80px" />
          <el-table-column prop="name" label="标题" />
          <el-table-column label="操作" width="180">
            <template #default="{ row }">
              <el-button size="small"
                @click="$router.push({ name: 'noteDetail', params: { id: row.id } })">查看</el-button>
              <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <router-view></router-view>
      </el-col>
    </el-row>
  </div>

</template>
<script setup lang="ts">
import type { Note } from '@/types/note';
import type { PageResult } from '@/types/pageResult';
import { ElMessage } from 'element-plus';
import { onMounted, ref } from 'vue';
import { http } from '../utils/request';

const pageNum = ref(1)
const pageSize = 10
const pageRes = ref<PageResult<Note>>()
const noteList = ref<Note[]>([])


//页面挂载时即执行请求方法拿到数据
onMounted(async () => {
  await getNoteByPage(pageNum.value, pageSize)
  console.log(pageRes)
})


//分页请求方法
async function getNoteByPage(pageNum: number, pageSize: number) {
  const res = await http<PageResult<Note>>({
    url: '/note/page', method: 'get',
    params: {
      pageNum: pageNum,
      pageSize: pageSize
    }

  }

  )
  // console.log(res)
  noteList.value = res.list
  console.log(noteList.value)
  pageRes.value = res

  return res;
}
async function handleDelete(id: number) {
  const res = await http({ url: `/note/${id}`, method: 'delete' })
  if (res) {
    ElMessage.success('已删除')
  }
}
const dialogVisible = ref(false)



</script>
<style scoped>

.toolbar{
  display: flex;
  justify-content: end;
  margin-bottom: 12px;
}
</style>