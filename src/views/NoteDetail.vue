<template>

  <el-dialog v-model="dialogVisible" @close="closeDetail">
    <h3>{{ res?.name }}</h3>
    <p>{{ res?.content }}</p>
    <el-button @click="dialogVisible = false">关闭</el-button>
  </el-dialog>


</template>
<script setup lang="ts">
import router from '@/router';
import type { NoteDetail } from '@/types/noteDetail';
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { http } from '../utils/request';


const route = useRoute()

const res = ref<NoteDetail>()


const dialogVisible = ref(true)

watch(() => route.params.id, (newId) => {
  if (newId) getNoteDetail(Number(newId))
}, { immediate: true })

async function getNoteDetail(params: number) {
  res.value = await http<NoteDetail>({
    url: `/note/${params}`, method: 'get'
  }
  )

  console.log(res)
  return res
}
function closeDetail() {
  router.replace('/index/note')
}
</script>