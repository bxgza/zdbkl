<script setup>
import { getCategoryFilterAPI, getGoodsAPI } from '@/apis/category'
import { useRoute } from 'vue-router'
import { ref, onMounted, nextTick } from 'vue'
import GoodItem from '@/views/Home/components/GoodItem.vue'


// 路由
const route = useRoute()

// 分类信息
const List = ref({})

// 商品数据
const allGoods = ref([])               // 所有商品数据
const visibleGoods = ref([])           // 当前可见商品
const itemHeight = ref(299.4)          // 单项高度
const totalColumns = 5                 // 每行商品个数
const totalHeight = ref(0)             // 容器总高度
const startIndex = ref(0)
const endIndex = ref(0)

const wrapperRef = ref(null)           // 滚动容器 ref

const reqdata = ref({
  categoryId: route.params.id,
  page: 1,
  pageSize: 100, // 加载更多商品，用虚拟滚动处理性能
  sortField: 'publishTime'
})

// 分类信息
const getCategoryList = async () => {
  const res = await getCategoryFilterAPI(route.params.id)
  List.value = res.result
}

// 获取商品
const getGoods = async () => {
  const res = await getGoodsAPI(reqdata.value)
  allGoods.value = res.result.items

  totalHeight.value = Math.ceil(allGoods.value.length / totalColumns) * itemHeight.value

  updateVisibleGoods()
}

// 更新可见商品
const updateVisibleGoods = () => {
  const container = wrapperRef.value;
  if (!container) return;

  const scrollTop = container.scrollTop;
  const visibleRows = Math.ceil(container.clientHeight / itemHeight.value);
  const startRow = Math.max(0, Math.floor(scrollTop / itemHeight.value) - 1); // 向上多渲染1屏
  const endRow = startRow + visibleRows + 2; // 向下多渲染2屏

  startIndex.value = startRow * totalColumns;
  endIndex.value = Math.min(endRow * totalColumns, allGoods.value.length - 1);

  // 只保留可见区域附近的商品（回收内存）
  visibleGoods.value = allGoods.value.slice(startIndex.value, endIndex.value + 1);
};

// 切换 Tab
const tabChange = () => {
  reqdata.value.page = 1
  getGoods()
}

// 滚动事件
let ticking = false;

const onScroll = () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateVisibleGoods();
      ticking = false;
    });
    ticking = true;
  }
};
// 首次挂载
onMounted(async () => {
  await getCategoryList()
  await getGoods()
  await nextTick()

  const container = wrapperRef.value
  if (container) {
    container.addEventListener('scroll', onScroll)
  }
})
</script>
<template>
  <div class="container">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `/category/${List.parentId}` }">
          {{ List.parentName }}
        </el-breadcrumb-item>
        <el-breadcrumb-item>{{ List.name }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <!-- 分类筛选 -->
    <div class="sub-container">
      <el-tabs v-model="reqdata.sortField" @tab-change="tabChange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>

      <!-- 虚拟滚动容器 -->
      <div class="scroll-body" ref="wrapperRef">
        <!-- 占位撑开总高度 -->
        <div :style="{ height: totalHeight + 'px', position: 'relative' }">
          <!-- 渲染可见商品 -->
          <div
            class="goods-wrapper"
            :style="{ transform: `translateY(${Math.floor(startIndex / totalColumns) * itemHeight}px)` }"
          >
            <div
              v-for="good in visibleGoods"
              :key="good.id"
              class="goods-item"
            >
              <GoodItem :good="good" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
@import '@/styles/var.scss';

.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;
}

.scroll-body {
  height: 600px;
  overflow-y: auto;
  position: relative;
}

.goods-wrapper {
  display: flex;
  flex-wrap: wrap;
  position: absolute;
  left: 0;
  right: 0;
}

.goods-item {
  width: 20%; /* 每行五列 */
  box-sizing: border-box;
  padding: 10px;
  height: 299.4px;
  width: 220px;
}
</style>
