<template>
  <el-card>
    <div class="title">三级类目 · 示例 A</div>
    <el-alert title="这里是三级菜单示例页面" type="success" show-icon />
    <el-descriptions title="页面信息" :column="2" style="margin-top: 12px">
      <el-descriptions-item label="分类">操作 / 三级类目 / 示例 A</el-descriptions-item>
      <el-descriptions-item label="路由">/app/nested/level3/a</el-descriptions-item>
    </el-descriptions>
  </el-card>
</template>

<script setup lang="ts"></script>

<style scoped>
.title { font-weight: 600; margin-bottom: 12px }
</style>

