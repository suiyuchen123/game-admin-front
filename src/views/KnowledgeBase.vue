<template>
  <div class="page-wrap">
    <h2>知识库管理</h2>
    
    <div class="search-bar">
      <el-select v-model="selectedGame" placeholder="选择游戏分类" style="width:160px">
        <el-option label="全部" value="" />
        <el-option v-for="cat in gameCategories" :key="cat" :label="cat" :value="cat" />
      </el-select>
      <el-input v-model="searchKeyword" placeholder="关键词搜索" clearable style="width:200px"/>
      <el-button type="primary" @click="loadKnowledge">搜索</el-button>
      <el-button type="success" @click="openAddDialog">添加知识</el-button>
    </div>
    
    <el-table :data="knowledgeList" border stripe style="margin-top:16px;width:100%">
      <el-table-column label="ID" prop="id" width="80"/>
      <el-table-column label="游戏分类" prop="game" width="120">
        <template #default="scope">
          <el-tag>{{ scope.row.game || '通用' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="关键词" prop="keywords" width="200">
        <template #default="scope">
          <span>{{ Array.isArray(scope.row.keywords) ? scope.row.keywords.join('、') : scope.row.keywords }}</span>
        </template>
      </el-table-column>
      <el-table-column label="回答内容" prop="answer" min-width="300"/>
      <el-table-column label="操作" width="160">
        <template #default="scope">
          <el-button type="warning" size="small" @click="openEditDialog(scope.row)">编辑</el-button>
          <el-button type="danger" size="small" @click="deleteKnowledge(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑知识' : '添加知识'">
      <el-form :model="formData" label-width="100px">
        <el-form-item label="游戏分类">
          <el-select v-model="formData.game" placeholder="选择游戏分类">
            <el-option label="通用" value="common" />
            <el-option v-for="cat in gameCategories" :key="cat" :label="cat" :value="cat" />
          </el-select>
        </el-form-item>
        <el-form-item label="关键词">
          <el-input v-model="formData.keywords" placeholder="多个关键词用逗号分隔"/>
        </el-form-item>
        <el-form-item label="回答内容">
          <el-input 
            v-model="formData.answer" 
            type="textarea" 
            :rows="5" 
            placeholder="输入回答内容"
          />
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
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { api } from '@/utils/api'

const selectedGame = ref('')
const searchKeyword = ref('')
const knowledgeList = ref([])
const gameCategories = ref([])

const dialogVisible = ref(false)
const isEdit = ref(false)
const formData = reactive({
  id: '',
  game: 'common',
  keywords: '',
  answer: ''
})

const loadGameCategories = async () => {
  try {
    const result = await api.getGameCategories()
    if (result.success) {
      gameCategories.value = result.data
    }
  } catch (error) {
    console.error('加载分类失败', error)
  }
}

const loadKnowledge = async () => {
  try {
    const result = await api.getKnowledge(selectedGame.value)
    if (result.success) {
      knowledgeList.value = result.default_data || result.data || []
      if (searchKeyword.value) {
        knowledgeList.value = knowledgeList.value.filter(item => {
          const keywords = Array.isArray(item.keywords) ? item.keywords.join('') : item.keywords
          const answer = item.answer || ''
          return keywords.includes(searchKeyword.value) || answer.includes(searchKeyword.value)
        })
      }
    }
  } catch (error) {
    ElMessage.error('加载失败：' + error.message)
  }
}

const openAddDialog = () => {
  isEdit.value = false
  formData.id = ''
  formData.game = 'common'
  formData.keywords = ''
  formData.answer = ''
  dialogVisible.value = true
}

const openEditDialog = (row) => {
  isEdit.value = true
  formData.id = row.id
  formData.game = row.game || 'common'
  formData.keywords = Array.isArray(row.keywords) ? row.keywords.join(',') : row.keywords
  formData.answer = row.answer
  dialogVisible.value = true
}

const submitForm = async () => {
  if (!formData.keywords || !formData.answer) {
    return ElMessage.warning('请填写关键词和回答内容')
  }
  
  const keywordsArray = formData.keywords.split(',').map(k => k.trim()).filter(k => k)
  
  try {
    if (isEdit.value) {
      await api.updateKnowledge(formData.id, {
        game: formData.game,
        keywords: keywordsArray,
        answer: formData.answer
      })
      ElMessage.success('编辑成功')
    } else {
      await api.addKnowledge({
        game: formData.game,
        keywords: keywordsArray,
        answer: formData.answer
      })
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    loadKnowledge()
  } catch (error) {
    ElMessage.error('操作失败：' + error.message)
  }
}

const deleteKnowledge = (row) => {
  ElMessageBox.confirm(`确定删除这条知识吗？`, '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      await api.deleteKnowledge(row.id)
      ElMessage.success('删除成功')
      loadKnowledge()
    } catch (error) {
      ElMessage.error('删除失败：' + error.message)
    }
  })
}

onMounted(() => {
  loadGameCategories()
  loadKnowledge()
})
</script>

<style scoped>
.page-wrap {padding:16px;}
.search-bar {display:flex;gap:10px;align-items:center;}
</style>