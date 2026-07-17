<template>
  <div class="page-wrap">
    <h2>AI配置管理</h2>
    
    <el-card style="margin-bottom:20px;">
      <el-form :model="configForm" label-width="100px">
        <el-form-item label="API Key">
          <el-input 
            v-model="configForm.api_key" 
            placeholder="pat_xxx"
            style="width:400px"
            :disabled="loading"
          />
          <span v-if="currentConfig.api_key_masked" class="config-hint">
            当前：{{ currentConfig.api_key_masked }}
          </span>
        </el-form-item>
        <el-form-item label="Bot ID">
          <el-input 
            v-model="configForm.bot_id" 
            placeholder="7663049264947380260"
            style="width:400px"
            :disabled="loading"
          />
          <span v-if="currentConfig.bot_id_set" class="config-hint">
            当前：已配置
          </span>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveConfig" :loading="loading">保存配置</el-button>
          <el-button @click="testConnection" :loading="testing">测试连接</el-button>
          <el-button @click="loadConfig">刷新状态</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    
    <el-card>
      <h3>连接状态</h3>
      <div class="status-info">
        <div class="status-item">
          <span class="status-label">后端服务：</span>
          <el-tag :type="healthStatus ? 'success' : 'danger'">
            {{ healthStatus ? '正常' : '异常' }}
          </el-tag>
        </div>
        <div class="status-item">
          <span class="status-label">API Key：</span>
          <el-tag :type="currentConfig.api_key_set ? 'success' : 'warning'">
            {{ currentConfig.api_key_set ? '已设置' : '未设置' }}
          </el-tag>
        </div>
        <div class="status-item">
          <span class="status-label">Bot ID：</span>
          <el-tag :type="currentConfig.bot_id_set ? 'success' : 'warning'">
            {{ currentConfig.bot_id_set ? '已设置' : '未设置' }}
          </el-tag>
        </div>
        <div class="status-item">
          <span class="status-label">Coze连接：</span>
          <el-tag :type="cozeConnected ? 'success' : 'danger'">
            {{ cozeConnected ? '已连接' : '未连接' }}
          </el-tag>
        </div>
      </div>
      
      <div v-if="testResult" class="test-result">
        <h4>测试结果</h4>
        <pre>{{ testResult }}</pre>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { api } from '@/utils/api'

const loading = ref(false)
const testing = ref(false)
const healthStatus = ref(false)
const cozeConnected = ref(false)
const testResult = ref('')

const currentConfig = reactive({
  api_key_set: false,
  bot_id_set: false,
  api_key_masked: null
})

const configForm = reactive({
  api_key: '',
  bot_id: ''
})

const loadConfig = async () => {
  try {
    const result = await api.getConfig()
    currentConfig.api_key_set = result.api_key_set
    currentConfig.bot_id_set = result.bot_id_set
    currentConfig.api_key_masked = result.api_key_masked
    
    const health = await api.health()
    healthStatus.value = health.status === 'ok'
    cozeConnected.value = health.coze_connected
  } catch (error) {
    ElMessage.error('加载配置失败：' + error.message)
  }
}

const saveConfig = async () => {
  if (!configForm.api_key || !configForm.bot_id) {
    return ElMessage.warning('请填写完整的API Key和Bot ID')
  }
  
  loading.value = true
  try {
    const result = await api.setConfig(configForm)
    if (result.success) {
      ElMessage.success(result.message)
      loadConfig()
    } else {
      ElMessage.error('保存失败')
    }
  } catch (error) {
    ElMessage.error('保存失败：' + error.message)
  } finally {
    loading.value = false
  }
}

const testConnection = async () => {
  testing.value = true
  testResult.value = ''
  try {
    const result = await api.testCoze()
    testResult.value = JSON.stringify(result, null, 2)
    if (result.success) {
      ElMessage.success('测试成功！')
      cozeConnected.value = true
    } else {
      ElMessage.error('测试失败：' + result.error)
    }
  } catch (error) {
    testResult.value = 'Error: ' + error.message
    ElMessage.error('测试失败：' + error.message)
  } finally {
    testing.value = false
  }
}

onMounted(() => {
  loadConfig()
})
</script>

<style scoped>
.page-wrap {padding:16px;}
.status-info {display:flex;flex-wrap:wrap;gap:20px;margin-top:10px;}
.status-item {display:flex;align-items:center;gap:10px;}
.status-label {font-weight:bold;}
.config-hint {color:#999;font-size:14px;margin-left:10px;}
.test-result {margin-top:15px;padding:15px;background:#f5f5f5;border-radius:6px;}
.test-result pre {margin:0;font-size:13px;color:#333;white-space:pre-wrap;}
</style>