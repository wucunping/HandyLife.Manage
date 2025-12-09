<template>
  <el-card>
    <div class="title">访问日志</div>
    <el-table :data="rows" border>
      <el-table-column prop="time" label="时间" width="180" />
      <el-table-column prop="user" label="用户" width="120" />
      <el-table-column prop="path" label="路径" />
    </el-table>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
type Row = { time: string; user: string; path: string }
const rows = ref<Row[]>([
  { time: '2025-01-05 12:12:10', user: 'admin', path: '/app/home/workbench' },
  { time: '2025-01-05 12:15:02', user: 'editor', path: '/app/config/user/list' },
])
</script>

<style scoped>
.title { font-weight: 600; margin-bottom: 12px }
</style>

