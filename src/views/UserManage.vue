<template>
  <div class="user-page">
    <h2>用户管理</h2>
    <div class="search-bar">
      <el-input v-model="searchName" placeholder="用户名搜索" style="width:220px;"></el-input>
      <el-button type="primary" @click="searchUser">搜索</el-button>
      <el-button type="success" @click="openAddDialog">新增用户</el-button>
    </div>

    <!-- 用户表格 -->
    <el-table :data="userList" border style="width:100%;margin-top:15px;">
      <el-table-column label="ID" prop="id"></el-table-column>
      <el-table-column label="用户名" prop="username"></el-table-column>
      <el-table-column label="手机号" prop="phone"></el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <!-- 编辑按钮 绑定正确点击事件 -->
          <el-button type="warning" size="small" @click="openEditDialog(scope.row)">编辑</el-button>
          <el-button type="danger" size="small" @click="delUser(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑用户' : '新增用户'">
      <el-form :model="formData" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="formData.username"></el-input>
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="formData.phone"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 搜索框
const searchName = ref('')

// 表格模拟数据
const userList = ref([
  { id: 1, username: 'player1', phone: '13800000000' },
  { id: 2, username: 'player2', phone: '13900000000' }
])

// 弹窗控制
const dialogVisible = ref(false)
const isEdit = ref(false)
// 表单数据
const formData = reactive({
  id: '',
  username: '',
  phone: ''
})

// 打开新增弹窗
const openAddDialog = () => {
  isEdit.value = false
  formData.id = ''
  formData.username = ''
  formData.phone = ''
  dialogVisible.value = true
}

// 打开编辑弹窗（修复核心：接收当前行数据）
const openEditDialog = (row) => {
  isEdit.value = true
  // 把当前行数据赋值给表单
  formData.id = row.id
  formData.username = row.username
  formData.phone = row.phone
  dialogVisible.value = true
}

// 提交表单（新增/编辑共用）
const submitForm = () => {
  if (isEdit.value) {
    // 编辑逻辑：找到对应行更新
    const target = userList.value.find(item => item.id === formData.id)
    target.username = formData.username
    target.phone = formData.phone
    ElMessage.success('编辑成功')
  } else {
    // 新增逻辑
    const newId = Math.max(...userList.value.map(i => i.id)) + 1
    userList.value.push({
      id: newId,
      username: formData.username,
      phone: formData.phone
    })
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
}

// 删除用户
const delUser = (row) => {
  ElMessageBox.confirm(`确定删除用户【${row.username}】吗？`, '提示', {
    type: 'warning'
  }).then(() => {
    const index = userList.value.findIndex(item => item.id === row.id)
    userList.value.splice(index, 1)
    ElMessage.success('删除成功')
  })
}

// 搜索用户
const searchUser = () => {
  if (!searchName.value) return ElMessage.warning('请输入搜索内容')
  const result = userList.value.filter(item => item.username.includes(searchName.value))
  if (result.length === 0) return ElMessage.info('未匹配到用户')
  userList.value = result
}
</script>

<style scoped>
.user-page {
  padding: 20px;
}
.search-bar {
  display: flex;
  gap: 10px;
  align-items: center;
}
</style>