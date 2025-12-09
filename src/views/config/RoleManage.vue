<template>
  <el-card>
    <div class="title">角色管理</div>
    <el-table :data="rows" border style="width: 100%">
      <el-table-column prop="name" label="角色名" />
      <el-table-column prop="desc" label="描述" />
      <el-table-column label="操作" width="140">
        <template #default>
          <el-link type="primary">编辑</el-link>
          <el-link type="danger" style="margin-left: 12px">删除</el-link>
        </template>
      </el-table-column>
    </el-table>
    <div class="pager">
      <el-pagination
        :total="rows.length"
        :current-page="page"
        :page-size="size"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="size=$event"
        @current-change="page=$event"
      />
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
type Row = { name: string; desc: string }
const rows = ref<Row[]>([
  { name: 'admin', desc: '系统管理员' },
  { name: 'editor', desc: '内容编辑者' },
])
const page = ref(1)
const size = ref(20)
</script>

<style scoped>
.title { font-weight: 600; margin-bottom: 12px }
.pager { margin-top: 12px; margin-bottom: 0; display: flex; justify-content: center }
.pager :deep(.el-pagination) { --el-pagination-font-size: 16px }
.pager :deep(.el-pagination .el-pager li) { border-radius: 6px; min-width: 34px; padding: 0 6px }
.pager :deep(.el-pagination .el-pager li.is-active) { background-color: var(--el-color-primary); color: #fff }
</style>
