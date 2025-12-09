<template>
  <template v-for="m in items" :key="m.path || m.title">
    <el-sub-menu v-if="m.children" :index="m.title" popper-class="top-submenu-popper">
      <template #title>
        <el-icon v-if="m.icon" style="margin-right:6px"><component :is="m.icon" /></el-icon>
        {{ m.title }}
      </template>
      <MenuChildren :items="m.children" />
    </el-sub-menu>
    <el-menu-item v-else :index="m.path!">
      <el-icon v-if="m.icon" style="margin-right:6px"><component :is="m.icon" /></el-icon>
      {{ m.title }}
    </el-menu-item>
  </template>
</template>

<script setup lang="ts">
export type MenuItem = { title: string; path?: string; icon?: any; children?: MenuItem[] }
defineProps<{ items: MenuItem[] }>()
</script>
