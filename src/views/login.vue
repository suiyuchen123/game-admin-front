<template>
  <div class="login-container">
    <div class="login-card">
      <h2 class="login-title">后台管理登录</h2>
      <el-input v-model="username" placeholder="请输入账号" class="login-input"></el-input>
      <el-input
          v-model="password"
          type="password"
          show-password
          placeholder="请输入密码"
          class="login-input"
      ></el-input>
      <el-button type="primary" class="login-btn" @click="handleLogin">登录</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue'
import { ElMessage } from 'element-plus'

// 定义父组件接收的登录成功事件
const emit = defineEmits(['login-success'])

// 默认账号密码
const username = ref('admin')
const password = ref('123456')

// 登录点击事件
const handleLogin = () => {
  // 简单账号密码校验
  if (!username.value) {
    ElMessage.warning('请输入账号')
    return
  }
  if (!password.value) {
    ElMessage.warning('请输入密码')
    return
  }
  if (username.value === 'admin' && password.value === '123456') {
    // 存入登录凭证
    localStorage.setItem('token', 'admin-login-token')
    // 通知App.vue切换后台页面
    emit('login-success')
    ElMessage.success('登录成功')
  } else {
    ElMessage.error('账号或密码错误')
  }
}
</script>

<style scoped>
.login-container {
  width: 100vw;
  height: 100vh;
  background-color: #f5f7fa;
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-card {
  width: 420px;
  padding: 40px 30px;
  background: #fff;
  border-radius: 10px;
}
.login-title {
  text-align: center;
  margin-bottom: 30px;
  font-weight: normal;
}
.login-input {
  margin-bottom: 20px;
}
.login-btn {
  width: 100%;
  height: 45px;
  font-size: 16px;
}
</style>