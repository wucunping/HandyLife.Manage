<template>
  <el-card>
    <div class="title">在线用户</div>
    <el-table :data="rows" border>
      <el-table-column prop="user" label="用户" width="120" />
      <el-table-column prop="ip" label="IP" width="160" />
      <el-table-column prop="path" label="最近访问" />
    </el-table>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
type Row = { user: string; ip: string; path: string }
const rows = ref<Row[]>([
  { user: 'admin', ip: '127.0.0.1', path: '/app/home/analysis' },
  { user: 'editor', ip: '10.0.0.3', path: '/app/ops/log/access' },
])
</script>

<style scoped>
.title { font-weight: 600; margin-bottom: 12px }
</style>

