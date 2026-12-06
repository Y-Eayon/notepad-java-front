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
import { ElMessage } from 'element-plus';
import { reactive, watch } from 'vue';


const dialogVisible = defineModel<boolean>()
const form = reactive({
  title: '',
  content: ''
})
//获取父组件的方法
const emit = defineEmits<{
  saved: []
}>()
async function handleSubmit() {
  await http({
    url: '/note', method: 'post', data: {
      name: form.title,
      content: form.content
    }
  })
  dialogVisible.value = false
  ElMessage.success("添加成功")
  //通知父组件调用方法
  emit('saved')
}
//弹窗打开就清空form内容
watch(dialogVisible, () => {
  form.title='',
  form.content=''
})


</script>