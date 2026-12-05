<template>
  这里是笔记详情
</template>
<script setup lang="ts">
import type { Note } from '@/types/note';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { http } from '../utils/request';


const route = useRoute()

const res = ref('')

const id =Number (route.params.id);

onMounted(async () => {
  await getNoteDetail(id)
})

async function getNoteDetail(params:number) {
  const id = route.params.id,
    res = await http<Note>({
      url: `/note/&{id}`, method: 'get', params
    }
    )

  console.log(res)
  return res
}



</script>