<template>
  <el-card>
    <div class="title">错误日志</div>
    <el-table :data="rows" border>
      <el-table-column prop="time" label="时间" width="180" />
      <el-table-column prop="level" label="级别" width="100" />
      <el-table-column prop="message" label="信息" />
    </el-table>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
type Row = { time: string; level: string; message: string }
const rows = ref<Row[]>([
  { time: '2025-01-05 13:00:01', level: 'ERROR', message: '示例错误 1' },
  { time: '2025-01-05 13:05:21', level: 'WARN', message: '示例警告 2' },
])
</script>

<style scoped>
.title { font-weight: 600; margin-bottom: 12px }
</style>

