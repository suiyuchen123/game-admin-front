<template>
  <div class="page-wrap">
    <h2>游戏资料管理</h2>
    <div class="search-bar">
      <el-input v-model="name" placeholder="游戏名称" clearable style="width:240px"/>
      <el-button type="primary">搜索</el-button>
      <el-button type="success">添加游戏</el-button>
    </div>
    <el-table :data="gameList" border stripe style="margin-top:16px">
      <el-table-column label="ID" prop="id" width="80"/>
      <el-table-column label="游戏名称" prop="name"/>
      <el-table-column label="类型" prop="type"/>
      <el-table-column label="操作" width="120">
        <template #default>
          <el-button size="small">编辑</el-button>
          <el-button size="small" type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script setup>
import {ref} from 'vue'
const name = ref('')
const gameList = [
  {id:1,name:"跑酷小游戏",type:"休闲"},
  {id:2,name:"模拟经营",type:"养成"}
]
</script>
<style scoped>
.page-wrap {padding:16px;}
.search-bar {display:flex;gap:10px;align-items:center;}
</style>