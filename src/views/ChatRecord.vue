<template>
  <div class="page-wrap">
    <h2>对话记录管理</h2>
    <div class="search-bar">
      <el-input v-model="uid" placeholder="用户ID" clearable style="width:200px"/>
      <el-input v-model="username" placeholder="用户名" clearable style="width:200px"/>
      <el-button type="primary" @click="loadLogs">查询</el-button>
      <el-button @click="loadLogs">刷新</el-button>
    </div>
    <el-table :data="tableData" border stripe style="margin-top:16px;width:100%">
      <el-table-column label="记录ID" prop="id" width="80"/>
      <el-table-column label="用户ID" prop="user_id" width="100"/>
      <el-table-column label="用户名" prop="username" width="120"/>
      <el-table-column label="用户提问" prop="query" min-width="200"/>
      <el-table-column label="AI回复" prop="response" min-width="200"/>
      <el-table-column label="来源" prop="source" width="100">
        <template #default="scope">
          <el-tag :type="getSourceTagType(scope.row.source)">
            {{ getSourceLabel(scope.row.source) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="游戏分类" prop="game_category" width="120"/>
      <el-table-column label="匹配分数" prop="score" width="100"/>
      <el-table-column label="对话时间" prop="created_at" width="180"/>
    </el-table>
    
    <el-pagination
      v-if="total > 0"
      class="pagination"
      layout="total, prev, pager, next"
      :total="total"
      :page-size="pageSize"
      :current-page="currentPage"
      @current-change="handlePageChange"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { api } from '@/utils/api'

const uid = ref('')
const username = ref('')
const tableData = ref([])
const total = ref(0)
const pageSize = ref(20)
const currentPage = ref(1)

const getSourceLabel = (source) => {
  const map = {
    'local': '本地知识库',
    'coze': 'Coze AI',
    'fallback': '兜底回答'
  }
  return map[source] || source
}

const getSourceTagType = (source) => {
  const map = {
    'local': 'success',
    'coze': 'primary',
    'fallback': 'warning'
  }
  return map[source] || 'info'
}

const loadLogs = async () => {
  try {
    const params = {
      user_id: uid.value || undefined,
      limit: pageSize.value,
      offset: (currentPage.value - 1) * pageSize.value
    }
    const result = await api.getChatLogs(params)
    if (result.success) {
      tableData.value = result.data || []
      total.value = tableData.value.length
    } else {
      ElMessage.error('加载失败')
    }
  } catch (error) {
    ElMessage.error('加载失败：' + error.message)
  }
}

const handlePageChange = (page) => {
  currentPage.value = page
  loadLogs()
}

onMounted(() => {
  loadLogs()
})
</script>

<style scoped>
.page-wrap {padding:10px;}
.search-bar {display:flex;gap:10px;align-items:center;}
.pagination {margin-top:20px;text-align:right;}
</style>