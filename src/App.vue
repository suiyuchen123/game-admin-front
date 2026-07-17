<template>
  <el-container v-if="hasToken" style="height: 100vh;">
    <el-aside width="auto">
      <div class="aside-wrap">
        <el-button
            class="menu-toggle-btn"
            @click="menuVisible = !menuVisible"
            type="primary"
        >
          {{ menuVisible ? '收起菜单' : '展开菜单' }}
        </el-button>

        <el-menu
            v-if="menuVisible"
            default-active="user"
            class="el-menu-vertical-demo"
            background="#001529"
            text-color="#fff"
            active-text-color="#FFD700"
            @select="switchPage"
        >
          <el-menu-item index="user">用户管理</el-menu-item>
          <el-menu-item index="game">游戏资料管理</el-menu-item>
          <el-menu-item index="chatList">对话记录管理</el-menu-item>
          <el-menu-divider />
          <el-menu-item index="aiConfig">AI配置管理</el-menu-item>
          <el-menu-item index="knowledge">知识库管理</el-menu-item>
          <el-menu-item index="stats">数据统计</el-menu-item>
        </el-menu>
      </div>
    </el-aside>

    <el-container>
      <el-header style="background:#fff;box-shadow:0 1px 4px #ccc;line-height:60px;padding:0 20px;display:flex;justify-content:space-between;align-items:center;">
        <span>当前页面：{{ pageName }}</span>
        <div>
          <el-button text type="danger" @click="logout">退出登录</el-button>
        </div>
      </el-header>

      <el-main>
        <component :is="currentView"></component>
      </el-main>
    </el-container>
  </el-container>

  <login v-else @login-success="handleLoginSuccess" />
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

import Login from './views/login.vue'
import UserManage from './views/UserManage.vue'
import GameManage from './views/GameManage.vue'
import ChatRecord from './views/ChatRecord.vue'
import AIConfig from './views/AIConfig.vue'
import KnowledgeBase from './views/KnowledgeBase.vue'
import Stats from './views/Stats.vue'

const menuVisible = ref(true)
const pageName = ref('用户管理')
const currentView = ref(UserManage)
const hasToken = ref(!!localStorage.getItem('token'))

const switchPage = (key) => {
  switch (key) {
    case 'user':
      pageName.value = '用户管理'
      currentView.value = UserManage
      break
    case 'game':
      pageName.value = '游戏资料管理'
      currentView.value = GameManage
      break
    case 'chatList':
      pageName.value = '对话记录管理'
      currentView.value = ChatRecord
      break
    case 'aiConfig':
      pageName.value = 'AI配置管理'
      currentView.value = AIConfig
      break
    case 'knowledge':
      pageName.value = '知识库管理'
      currentView.value = KnowledgeBase
      break
    case 'stats':
      pageName.value = '数据统计'
      currentView.value = Stats
      break
  }
}

const handleLoginSuccess = () => {
  hasToken.value = true
  ElMessage.success('登录成功')
}

const logout = () => {
  localStorage.removeItem('token')
  hasToken.value = false
  ElMessage.success('已退出登录')
}
</script>

<style scoped>
.aside-wrap {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.menu-toggle-btn {
  margin: 10px;
}
.el-menu-vertical-demo {
  flex: 1;
  border-right: none;
}
</style>