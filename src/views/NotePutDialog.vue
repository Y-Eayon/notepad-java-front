<template>
  <div>
    <el-dialog v-model="dialogVisible" title="编辑笔记" width="800px" center>
      <el-form :model="form">
        <el-form-item label="标题">
          <el-input v-model="form.name" placeholder="请输入标题"></el-input>
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="form.content" type="textarea" :rows="30" placeholder="请输入内容"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" @click="handleSubmit()">确认</el-button>
        <el-button type="danger" @click="dialogVisible = false">取消</el-button>

      </template>
    </el-dialog>
  </div>


</template>

<script setup lang="ts">
import type { Note } from '@/types/note';
import { http } from '@/utils/request';
import { ElMessage } from 'element-plus';
import { reactive, watch } from 'vue';


const dialogVisible = defineModel<boolean>()
const form = reactive({
  name : '',
  content : ''
})
const prop = defineProps<{
  note: Partial<Note>
}>()
const emit = defineEmits<{
  saved:[]
}>()
watch(dialogVisible, () => {
  if (!open) return
  form.name=prop.note.name ??'',
  form.content=prop.note.content ??''
})
async function handleSubmit() {
  await http({
    url:`/note`,method:'put',data:{
      id:prop.note.id,
      name:form.name,
      content:form.content
    }
  })
  ElMessage.success("修改成功")
  dialogVisible.value=false
  emit('saved')
}



</script>