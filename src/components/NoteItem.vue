<template>

  <li>
    <span>{{note.name }}</span>
    <router-link :to="{name:'noteDetail',params:{id:note.id}}">查看详细</router-link>
    <button @click="$emit('delete',note.id)">删除</button>
  </li>


</template>

<script setup lang="ts">
import type { Note } from '@/types/note';


defineProps<{note:Note}>()
defineEmits<{ delete: [id: number], add: [{ name: string, content: string }] }>()


</script>