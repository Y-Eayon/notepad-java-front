<template>
  <div class="all">
    <div class="toolbar">
      <el-button type="success" size="small" @click="dialogVisible = true">新增</el-button>
      <NoteAddDialog v-model="dialogVisible" @saved="getNoteByPage()"></NoteAddDialog>
    </div>
    <div class="centerbar">
      <el-row>
        <el-col>
          <!-- v-for="note in noteList" -->
          <!--   :key="note.id" -->
          <!-- :to="{ name: '笔记详情', params: { id: note.id } }"  -->
          <el-table :data="noteList">
            <el-table-column prop="id" label="id" width="80px" />
            <el-table-column prop="name" label="标题" />
            <el-table-column label="操作" width="220">
              <template #default="{ row }">
                <el-button size="small" type="warning" @click="openEdit(row)">编辑</el-button>
                <el-button size="small"
                  @click="$router.push({ name: 'noteDetail', params: { id: row.id } })">查看</el-button>
                <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <NotePutDialog v-model="dialogPutVisible" @saved="getNoteByPage()" :note="currentNote"></NotePutDialog>
          <router-view></router-view>
        </el-col>
      </el-row>
      <div class="footer">
        <el-pagination v-model:current-page="pageNum" v-model:page-size="pageSize" :total="pageRes?.total"
          :page-sizes="[10, 20, 50]" layout="total,sizes,prev,pager,next,jumper" @size-change="getNoteByPage"
          @current-change="getNoteByPage">
        </el-pagination>
      </div>
    </div>
  </div>

</template>
<script setup lang="ts">
import type { Note } from '@/types/note';
import type { PageResult } from '@/types/pageResult';
import { ElMessage, ElMessageBox } from 'element-plus';
import { onMounted, ref } from 'vue';
import { http } from '../utils/request';
import NoteAddDialog from './NoteAddDialog.vue';
import NotePutDialog from './NotePutDialog.vue';

const pageNum = ref(1)
const pageSize = ref(10)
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
    url: '/note/page', method: 'get',
    params: {
      pageNum: pageNum.value,
      pageSize: pageSize.value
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

  try {
    await ElMessageBox.confirm(
      '确定要删除这条笔记吗？',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    await http({ url: `/note/${id}`, method: 'delete' })
    ElMessage.success('已删除')
    await getNoteByPage()
  } catch { }
}
const dialogVisible = ref(false)
const dialogPutVisible = ref(false)
const currentNote = ref<Partial<Note>>({})

function openEdit(row:Partial<Note>) {
  currentNote.value={ ...row }
  dialogPutVisible.value = true
}


</script>
<style scoped>
.all {
  height: 100vh;
}

.toolbar {
  display: flex;
  justify-content: end;
  margin-bottom: 12px;
}

.centerbar {
  display: flex;
  flex-direction: column;
  justify-content: center;

}

.footer {
  display: flex;
  justify-content: center;
}
</style>