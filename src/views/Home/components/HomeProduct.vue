<script setup>
import HomePanel from './HomePanel.vue'
import GoodItem from './GoodItem.vue'
import { getProduct } from '@/apis/home'
import { ref, onMounted } from 'vue'

const goodsList = ref([])
const loading = ref(true)

const GetGoods = async () => {
  loading.value = true
  try {
    const res = await getProduct()
    goodsList.value = res.result
  } finally {
    loading.value = false
  }
}

onMounted(() => GetGoods())
</script>

<template>
  <div class="home-product">
    <template v-if="loading">
      <!-- 骨架屏，模拟3个分类 -->
      <HomePanel v-for="n in 3" :key="n" :title="'加载中…'" subtitle="">
        <template #main>
          <div class="box">
            <div class="cover skeleton-rect"></div>
            <ul class="goods-list">
              <li v-for="i in 6" :key="i" class="skeleton-item"></li>
            </ul>
          </div>
        </template>
      </HomePanel>
    </template>
    <template v-else>
      <HomePanel v-for="cate in goodsList" :key="cate.id" :title="cate.name" subtitle="">
        <template #main>
          <div class="box">
            <RouterLink class="cover" to="/">
              <img v-img-lazy="cate.picture" />
              <strong class="label">
                <span>{{ cate.name }}馆</span>
                <span>{{ cate.saleInfo }}</span>
              </strong>
            </RouterLink>
            <ul class="goods-list">
              <li v-for="good in cate.goods" :key="good.id">
                <GoodItem :good="good" />
              </li>
            </ul>
          </div>
        </template>
      </HomePanel>
    </template>
  </div>
</template>

<style scoped lang="scss">
@import '@/styles/var.scss';

.home-product {
  background: #fff;
  margin-top: 20px;

  .box {
    display: flex;

    .cover {
      width: 240px;
      height: 610px;
      margin-right: 10px;
      position: relative;

      img {
        width: 100%;
        height: 100%;
      }

      .label {
        width: 188px;
        height: 66px;
        display: flex;
        font-size: 18px;
        color: #fff;
        line-height: 66px;
        font-weight: normal;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translate3d(0, -50%, 0);

        span {
          text-align: center;

          &:first-child {
            width: 76px;
            background: rgba(0, 0, 0, 0.9);
          }

          &:last-child {
            flex: 1;
            background: rgba(0, 0, 0, 0.7);
          }
        }
      }
    }

    .goods-list {
      width: 990px;
      display: flex;
      flex-wrap: wrap;

      li {
        width: 240px;
        height: 300px;
        margin-right: 10px;
        margin-bottom: 10px;

        &:nth-last-child(-n + 4) {
          margin-bottom: 0;
        }

        &:nth-child(4n) {
          margin-right: 0;
        }
      }
    }
  }
}

/* 骨架屏样式 */
.skeleton-rect {
  background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 37%, #e0e0e0 63%);
  background-size: 400% 100%;
  animation: shimmer 1.5s infinite linear;
  border-radius: 8px;
  width: 240px;
  height: 610px;
  margin-right: 10px;
}

.skeleton-item {
  background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 37%, #e0e0e0 63%);
  background-size: 400% 100%;
  animation: shimmer 1.5s infinite linear;
  width: 240px;
  height: 300px;
  border-radius: 8px;
  margin-right: 10px;
  margin-bottom: 10px;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
