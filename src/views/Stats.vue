<template>
  <div class="page-wrap">
    <h2>数据统计</h2>
    
    <div class="stats-cards">
      <el-card class="stat-card">
        <div class="stat-title">本地知识库回答</div>
        <div class="stat-value local">{{ sourceDist.local || 0 }}</div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-title">Coze AI回答</div>
        <div class="stat-value coze">{{ sourceDist.coze || 0 }}</div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-title">兜底回答</div>
        <div class="stat-value fallback">{{ sourceDist.fallback || 0 }}</div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-title">总对话数</div>
        <div class="stat-value total">{{ totalCount }}</div>
      </el-card>
    </div>
    
    <el-card style="margin-top:20px;">
      <h3>每日统计</h3>
      <el-table :data="dailyStats" border stripe style="width:100%">
        <el-table-column label="日期" prop="date" width="120"/>
        <el-table-column label="本地回答" prop="local" width="120"/>
        <el-table-column label="Coze回答" prop="coze" width="120"/>
        <el-table-column label="兜底回答" prop="fallback" width="120"/>
        <el-table-column label="总数" prop="total" width="100"/>
      </el-table>
    </el-card>
    
    <el-card style="margin-top:20px;">
      <h3>热门问题 Top 10</h3>
      <el-table :data="topQueries" border stripe style="width:100%">
        <el-table-column label="排名" prop="rank" width="80">
          <template #default="scope">
            <el-tag v-if="scope.row.rank <= 3" :type="['danger', 'warning', 'success'][scope.row.rank - 1]">
              {{ scope.row.rank }}
            </el-tag>
            <span v-else>{{ scope.row.rank }}</span>
          </template>
        </el-table-column>
        <el-table-column label="问题" prop="query"/>
        <el-table-column label="出现次数" prop="count" width="120"/>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { api } from '@/utils/api'

const dailyStats = ref([])
const topQueries = ref([])
const sourceDist = reactive({
  local: 0,
  coze: 0,
  fallback: 0
})

const totalCount = computed(() => {
  return sourceDist.local + sourceDist.coze + sourceDist.fallback
})

const loadStats = async () => {
  try {
    const result = await api.getStats()
    if (result.success) {
      dailyStats.value = result.data.daily_stats || []
      topQueries.value = (result.data.top_queries || []).map((item, index) => ({
        rank: index + 1,
        ...item
      }))
      sourceDist.local = result.data.source_distribution?.local || 0
      sourceDist.coze = result.data.source_distribution?.coze || 0
      sourceDist.fallback = result.data.source_distribution?.fallback || 0
    }
  } catch (error) {
    ElMessage.error('加载统计数据失败：' + error.message)
  }
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
.page-wrap {padding:16px;}
.stats-cards {display:flex;gap:20px;flex-wrap:wrap;}
.stat-card {width:220px;text-align:center;}
.stat-title {font-size:14px;color:#666;margin-bottom:10px;}
.stat-value {font-size:36px;font-weight:bold;}
.stat-value.local {color:#67c23a;}
.stat-value.coze {color:#409eff;}
.stat-value.fallback {color:#e6a23c;}
.stat-value.total {color:#f56c6c;}
</style>