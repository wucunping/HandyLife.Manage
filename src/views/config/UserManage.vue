<template>
  <el-card>
    <div class="toolbar">
      <el-button type="primary">添加</el-button>
      <el-button type="danger" plain>批量删除</el-button>
      <el-input v-model="q" placeholder="请输入用户名" style="width: 240px" />
      <el-button type="primary" @click="search">查询</el-button>
    </div>
    <el-table :data="rows" border style="width: 100%">
      <el-table-column type="selection" width="48" />
      <el-table-column label="序号" width="80" type="index" />
      <el-table-column prop="id" label="id" width="220" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="role" label="角色" />
      <el-table-column prop="updatedAt" label="修改时间" width="180" />
      <el-table-column label="操作" width="140">
        <template #default>
          <el-link type="primary">编辑</el-link>
          <el-link type="danger" style="margin-left: 12px">删除</el-link>
        </template>
      </el-table-column>
    </el-table>
    <div class="footer">
      <span>共 {{ rows.length }} 条</span>
      <el-pagination small layout="prev, pager, next" :total="rows.length" />
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'

type Row = { id: string; username: string; role: string; updatedAt: string }

const q = ref('')
const rows = ref<Row[]>([
  { id: '350000198804297171', username: 'admin', role: 'admin', updatedAt: '2025-01-05 12:32:10' },
  { id: '140000198112048744', username: 'editor', role: 'editor', updatedAt: '2024-11-16 18:59:50' },
  { id: '460000201007291645', username: 'test', role: 'editor', updatedAt: '2014-01-08 03:12:48' },
])

const search = () => {
  if (!q.value) return
  rows.value = rows.value.filter((r) => r.username.includes(q.value))
}
</script>

<style scoped>
.toolbar { display: flex; gap: 8px; align-items: center; margin-bottom: 12px }
.footer { display: flex; justify-content: space-between; align-items: center; padding: 8px 0 }
</style>

