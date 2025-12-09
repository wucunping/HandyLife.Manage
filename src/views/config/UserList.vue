<template>
  <el-card>
    <div class="title">用户列表</div>
    <UserManage />
  </el-card>
</template>

<script setup lang="ts">
import UserManage from './UserManage.vue'
</script>

<style scoped>
.title { font-weight: 600; margin-bottom: 12px }
</style>

