<template>
  <el-card>
    <div class="title">上传器</div>
    <el-upload drag>
      <el-icon class="el-icon--upload"><Upload /></el-icon>
      <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
    </el-upload>
  </el-card>
</template>

<script setup lang="ts">
import { Upload } from '@element-plus/icons-vue'
</script>

<style scoped>
.title { font-weight: 600; margin-bottom: 12px }
</style>

