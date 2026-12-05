<template>

  <div>
    <el-dialog v-model="dialogVisible" title="新增笔记" width="800px" center>
      <el-form :model="form">
        <el-form-item label="标题">
          <el-input v-model="form.title" placeholder="请输入标题"></el-input>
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
import { http } from '@/utils/request';
import { reactive, ref } from 'vue';


const dialogVisible = defineModel<boolean>()
const form = reactive({
  title: '',
  content: ''
})
async function handleSubmit() {
  await http({
    url: '/note', method: 'post', data: {
      name: form.title,
      content: form.content
    }
  })
  dialogVisible.value = false
}


</script>